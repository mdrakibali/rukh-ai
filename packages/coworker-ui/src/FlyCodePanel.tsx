import { useCallback, useEffect, useRef, useState } from "react";
import type {
  CoworkerClient,
  FlyCodeStatus,
  FlyPatchProposal,
  FlyRepositoryTest,
  FlyTestOptions,
  FlyWorkspaceManifest,
} from "@rukh/coworker-client";
import {
  admittedProfile,
  flyTestState,
  functionalPreview,
  validStdioPlan,
  verifiedFunctionalResult,
} from "./features/fly/flyTestEvidence";
import { flyCodeBtnClass } from "./uiClasses";
import { Button } from "@rukh/design-system";
export { flyTestState } from "./features/fly/flyTestEvidence";

export type FlyCodePanelProps = {
  client: CoworkerClient;
  projectId: string;
  localChanges: boolean;
  parentBusy: boolean;
  editorManifestSha256: string | null;
  syncWorkspace: (
    current: FlyWorkspaceManifest,
  ) => Promise<FlyWorkspaceManifest>;
  onWorkspaceApplied: (workspace: FlyWorkspaceManifest) => void | Promise<void>;
  onWorkspaceLoaded: (workspace: FlyWorkspaceManifest) => void | Promise<void>;
  onBusyChange: (busy: boolean) => void;
};

const message = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "Fly could not complete this request.";
const activeTest = (test: FlyRepositoryTest) =>
  test.state === "prepared" || test.state === "running";
const unexpired = (value: string) =>
  Number.isFinite(Date.parse(value)) && Date.parse(value) > Date.now();
function reconcileTests(
  current: FlyRepositoryTest[],
  incoming: FlyRepositoryTest[],
) {
  const previous = new Map(current.map((item) => [item.id, item]));
  return incoming.map((item) => {
    const old = previous.get(item.id);
    return old && !activeTest(old) && activeTest(item) ? old : item;
  });
}

export default function FlyCodePanel({
  client,
  projectId,
  localChanges,
  parentBusy,
  editorManifestSha256,
  syncWorkspace,
  onWorkspaceApplied,
  onWorkspaceLoaded,
  onBusyChange,
}: FlyCodePanelProps) {
  const [status, setStatus] = useState<FlyCodeStatus | null>(null);
  const [workspace, setWorkspace] = useState<FlyWorkspaceManifest | null>(null);
  const [proposals, setProposals] = useState<FlyPatchProposal[]>([]);
  const [selected, setSelected] = useState<FlyPatchProposal | null>(null);
  const [tests, setTests] = useState<FlyRepositoryTest[]>([]);
  const [testProfile, setTestProfile] =
    useState<FlyTestOptions["profile"]>("python_unittest");
  const [caseManifestPath, setCaseManifestPath] = useState("");
  const [instruction, setInstruction] = useState("");
  const [reviewed, setReviewed] = useState(false);
  const [replaceLocal, setReplaceLocal] = useState(false);
  const [panelBusy, setBusy] = useState("");
  const busy = parentBusy || Boolean(panelBusy);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const scope = useRef(0);
  const readSequence = useRef(0);
  const operation = useRef(false);
  const generationAttempts = useRef(new Map<string, string>());
  const testAttempts = useRef(new Map<string, string>());
  const repairAttempts = useRef(new Map<string, string>());
  const busyCallback = useRef(onBusyChange);
  busyCallback.current = onBusyChange;
  const latest = useRef({
    client,
    projectId,
    localChanges,
    editorManifestSha256,
    workspace,
    testProfile,
    caseManifestPath,
    parentBusy,
    status,
    tests,
    instruction,
  });
  latest.current = {
    client,
    projectId,
    localChanges,
    editorManifestSha256,
    workspace,
    testProfile,
    caseManifestPath,
    parentBusy,
    status,
    tests,
    instruction,
  };
  const renderScope = scope.current;

  const refresh = useCallback(
    async (signal?: AbortSignal) => {
      const epoch = scope.current;
      const sequence = ++readSequence.current;
      const flags = await client.flyCodeStatus(signal);
      if (
        signal?.aborted ||
        epoch !== scope.current ||
        sequence !== readSequence.current
      )
        return;
      setStatus(flags);
      if (!projectId) return;
      const [saved, patches, runs] = await Promise.all([
        client.flyWorkspace(projectId, signal),
        client.flyPatchProposals(projectId, signal),
        client.flyRepositoryTests(projectId, signal),
      ]);
      if (
        signal?.aborted ||
        epoch !== scope.current ||
        sequence !== readSequence.current
      )
        return;
      setWorkspace(saved);
      setProposals(patches);
      setTests((current) => reconcileTests(current, runs.items));
      setSelected((current) => {
        const latest =
          current && patches.find((item) => item.id === current.id);
        if (!current || !latest) return null;
        return {
          ...current,
          ...latest,
          changes:
            latest.review_sha256 === current.review_sha256 &&
            latest.base_manifest_sha256 === current.base_manifest_sha256
              ? current.changes
              : undefined,
        };
      });
      setReviewed(false);
    },
    [client, projectId],
  );

  useEffect(() => {
    scope.current += 1;
    const controller = new AbortController();
    setStatus(null);
    setWorkspace(null);
    setProposals([]);
    setSelected(null);
    setTests([]);
    setReviewed(false);
    setReplaceLocal(false);
    setError("");
    setNotice("");
    setInstruction("");
    setBusy("");
    operation.current = false;
    setTestProfile("python_unittest");
    setCaseManifestPath("");
    generationAttempts.current.clear();
    testAttempts.current.clear();
    repairAttempts.current.clear();
    void refresh(controller.signal).catch((failure) => {
      if (!controller.signal.aborted) setError(message(failure));
    });
    return () => {
      scope.current += 1;
      readSequence.current += 1;
      controller.abort();
      busyCallback.current(false);
    };
  }, [refresh]);

  const pending = tests.some(activeTest);
  useEffect(() => {
    if (!projectId || !pending) return;
    const controller = new AbortController();
    const epoch = scope.current;
    let reading = false;
    const timer = globalThis.setInterval(() => {
      if (reading || operation.current) return;
      reading = true;
      const sequence = ++readSequence.current;
      void client
        .flyRepositoryTests(projectId, controller.signal)
        .then((value) => {
          if (
            !controller.signal.aborted &&
            epoch === scope.current &&
            sequence === readSequence.current
          ) {
            setTests((current) => reconcileTests(current, value.items));
          }
        })
        .catch((failure) => {
          if (!controller.signal.aborted) setError(message(failure));
        })
        .finally(() => {
          reading = false;
        });
    }, 1500);
    return () => {
      controller.abort();
      globalThis.clearInterval(timer);
    };
  }, [client, projectId, pending]);

  async function perform(
    label: string,
    action: (current: () => boolean) => Promise<void>,
  ) {
    if (
      parentBusy ||
      latest.current.parentBusy ||
      operation.current ||
      renderScope !== scope.current ||
      latest.current.client !== client ||
      latest.current.projectId !== projectId
    )
      return;
    operation.current = true;
    const epoch = scope.current;
    readSequence.current += 1;
    setBusy(label);
    setError("");
    setNotice("");
    busyCallback.current(true);
    const current = () =>
      scope.current === epoch &&
      latest.current.client === client &&
      latest.current.projectId === projectId;
    try {
      await action(current);
    } catch (failure) {
      if (current()) setError(message(failure));
    } finally {
      if (current()) {
        operation.current = false;
        setBusy("");
        busyCallback.current(false);
      }
    }
  }

  function rememberProposal(proposal: FlyPatchProposal) {
    setSelected(proposal);
    setReviewed(false);
    setProposals((current) => [
      proposal,
      ...current.filter((item) => item.id !== proposal.id),
    ]);
  }

  function generate() {
    if (
      !workspace ||
      !status?.generation_enabled ||
      localChanges ||
      editorManifestSha256 !== workspace.sha256 ||
      instruction.trim().length < 5
    )
      return;
    const sameSnapshot = () => {
      const live = latest.current;
      return (
        live.client === client &&
        live.projectId === projectId &&
        !live.localChanges &&
        !live.parentBusy &&
        live.status?.generation_enabled &&
        live.instruction.trim() === instruction.trim() &&
        live.editorManifestSha256 === workspace.sha256 &&
        live.workspace?.project_id === projectId &&
        live.workspace.revision === workspace.revision &&
        live.workspace.sha256 === workspace.sha256
      );
    };
    if (renderScope !== scope.current || operation.current || !sameSnapshot())
      return;
    const fingerprint = JSON.stringify([
      projectId,
      workspace.revision,
      workspace.sha256,
      instruction.trim(),
    ]);
    if (!generationAttempts.current.has(fingerprint))
      generationAttempts.current.set(
        fingerprint,
        "fly-patch-" + crypto.randomUUID(),
      );
    const key = generationAttempts.current.get(fingerprint)!;
    return perform("generate", async (current) => {
      if (!current() || !sameSnapshot()) return;
      try {
        const proposal = await client.generateFlyPatch(
          projectId,
          workspace.revision,
          instruction.trim(),
          key,
        );
        if (current() && sameSnapshot()) {
          rememberProposal(proposal);
          setNotice("Proposal ready. Review every file before approving.");
        }
      } catch (failure) {
        if (current() && sameSnapshot()) throw failure;
      }
    });
  }

  const matching =
    selected &&
    workspace &&
    selected.base_revision === workspace.revision &&
    selected.base_manifest_sha256 === workspace.sha256;
  const exactDiffs = Boolean(
    selected?.changes?.length &&
    selected.changes.length === selected.file_summaries.length &&
    selected.file_summaries.every(
      (file) =>
        selected.changes!.filter(
          (change) =>
            change.path === file.path &&
            change.operation === file.operation &&
            change.before_sha256 === file.before_sha256 &&
            change.after_sha256 === file.after_sha256,
        ).length === 1,
    ),
  );
  const reviewable = Boolean(
    status?.generation_enabled &&
    selected?.state === "unreviewed" &&
    matching &&
    exactDiffs &&
    unexpired(selected.expires_at),
  );
  const approved = Boolean(
    reviewable &&
    selected?.review?.decision === "approve" &&
    !selected.review.revoked_at &&
    selected.review.review_sha256 === selected.review_sha256 &&
    unexpired(selected.review.expires_at),
  );
  const mutable = Boolean(
    projectId && workspace && status?.generation_enabled && !busy,
  );
  const sameEditorSnapshot = Boolean(
    workspace?.revision &&
    workspace.project_id === projectId &&
    editorManifestSha256 === workspace.sha256 &&
    !localChanges,
  );
  const testEnabled = Boolean(
    status?.repository_execution_enabled &&
    status.supported_test_profiles?.includes(testProfile),
  );
  const casePreview = functionalPreview(workspace, caseManifestPath);
  const caseSelectionReady =
    testProfile === "python_unittest" || Boolean(casePreview);

  function review(decision: "approve" | "reject") {
    if (
      !selected ||
      !reviewable ||
      !sameEditorSnapshot ||
      (decision === "approve" && !reviewed)
    )
      return;
    return perform("review", async (current) => {
      const updated = await client.reviewFlyPatch(
        projectId,
        selected.id,
        selected.review_sha256,
        decision,
      );
      if (current()) {
        rememberProposal({ ...selected, ...updated });
        setNotice(
          decision === "approve"
            ? "Approved. Apply separately to update your private workspace."
            : "Proposal rejected.",
        );
      }
    });
  }

  function apply() {
    if (!selected || !approved || !sameEditorSnapshot) return;
    return perform("apply", async (current) => {
      const saved = await client.applyFlyPatch(
        projectId,
        selected.id,
        selected.review_sha256,
      );
      if (!current()) return;
      if (
        saved.application &&
        (saved.application.proposal_id !== selected.id ||
          saved.application.review_sha256 !== selected.review_sha256)
      ) {
        throw new Error(
          "The application receipt does not match the reviewed proposal. Local files were kept.",
        );
      }
      await onWorkspaceApplied(saved);
      if (!current()) return;
      setWorkspace(saved);
      const appliedRevision =
        saved.application?.applied_revision ?? saved.revision;
      rememberProposal({
        ...selected,
        state: "applied",
        applied_revision: appliedRevision,
        applied_manifest_sha256:
          saved.application?.applied_manifest_sha256 ?? saved.sha256,
      });
      setNotice(
        "Applied at private Fly revision " +
          appliedRevision +
          "." +
          (saved.revision !== appliedRevision
            ? " Loaded current revision " + saved.revision + "."
            : "") +
          " GitHub source is unchanged.",
      );
    });
  }

  function runTests() {
    if (
      !workspace ||
      !testEnabled ||
      !caseSelectionReady ||
      !sameEditorSnapshot ||
      pending ||
      parentBusy ||
      latest.current.parentBusy ||
      operation.current ||
      renderScope !== scope.current ||
      latest.current.client !== client ||
      latest.current.projectId !== projectId
    )
      return;
    const sameSnapshot = () => {
      const live = latest.current;
      const liveFile = live.workspace?.files.find(
        (item) => item.path === caseManifestPath,
      );
      return (
        !live.localChanges &&
        live.testProfile === testProfile &&
        live.editorManifestSha256 === workspace.sha256 &&
        live.workspace?.project_id === projectId &&
        live.workspace.revision === workspace.revision &&
        live.workspace.sha256 === workspace.sha256 &&
        (testProfile === "python_unittest" ||
          (live.caseManifestPath === caseManifestPath &&
            Boolean(casePreview) &&
            liveFile?.version_id === casePreview?.file.version_id &&
            liveFile?.sha256 === casePreview?.file.sha256))
      );
    };
    if (
      !sameSnapshot() ||
      latest.current.tests.some(activeTest) ||
      !latest.current.status?.repository_execution_enabled ||
      !latest.current.status.supported_test_profiles?.includes(testProfile)
    )
      return;
    const patch = proposals.find(
      (item) =>
        item.state === "applied" &&
        item.applied_revision === workspace.revision &&
        item.applied_manifest_sha256 === workspace.sha256,
    );
    const options: FlyTestOptions =
      testProfile === "python_stdio_v1"
        ? { profile: testProfile, case_manifest_path: caseManifestPath }
        : { profile: testProfile };
    const fingerprint = JSON.stringify([
      projectId,
      workspace.revision,
      workspace.sha256,
      patch?.id ?? null,
      options.profile,
      options.case_manifest_path ?? null,
      testProfile === "python_stdio_v1" ? casePreview?.file.version_id : null,
      testProfile === "python_stdio_v1" ? casePreview?.file.sha256 : null,
    ]);
    if (!testAttempts.current.has(fingerprint))
      testAttempts.current.set(fingerprint, "fly-test-" + crypto.randomUUID());
    const key = testAttempts.current.get(fingerprint)!;
    return perform("tests", async (current) => {
      if (!current() || !sameSnapshot()) return;
      let response: Awaited<ReturnType<typeof client.runFlyRepositoryTests>>;
      try {
        response = await client.runFlyRepositoryTests(
          projectId,
          workspace.revision,
          key,
          patch?.id,
          options,
        );
      } catch (failure) {
        if (current() && sameSnapshot()) throw failure;
        return;
      }
      if (!current() || !sameSnapshot()) return;
      const receipt = response.execution;
      const plan = receipt.stdio_plan;
      if (
        receipt.kind !== "repository_test" ||
        receipt.fly_project_id !== projectId ||
        receipt.fly_workspace_revision !== workspace.revision ||
        receipt.fly_manifest_sha256 !== workspace.sha256 ||
        (patch && receipt.fly_patch_proposal_id !== patch.id) ||
        typeof response.session_id !== "string" ||
        !response.session_id ||
        admittedProfile(receipt) !== testProfile ||
        (testProfile === "python_stdio_v1" &&
          (!validStdioPlan(plan) ||
            !casePreview ||
            plan.case_manifest_path !== caseManifestPath ||
            plan.case_manifest_sha256 !== casePreview.file.sha256 ||
            plan.case_manifest_version_id !== casePreview.file.version_id ||
            plan.entrypoint !== casePreview.entrypoint ||
            plan.declared_cases !== casePreview.count ||
            plan.case_ids.some(
              (id, index) => id !== casePreview.caseIds[index],
            )))
      ) {
        throw new Error(
          "The test admission does not match the selected profile, case file and saved workspace. Refresh status before continuing.",
        );
      }
      setTests((items) => [
        receipt,
        ...items.filter((item) => item.id !== receipt.id),
      ]);
      testAttempts.current.delete(fingerprint);
      setNotice("Repository tests queued for the exact saved workspace.");
    });
  }

  function repair(test: FlyRepositoryTest) {
    if (
      !status?.automated_repair_enabled ||
      !sameEditorSnapshot ||
      test.state !== "failed" ||
      !workspace ||
      test.fly_workspace_revision !== workspace.revision ||
      test.fly_manifest_sha256 !== workspace.sha256
    )
      return;
    const sameSnapshot = () => {
      const live = latest.current;
      return (
        live.client === client &&
        live.projectId === projectId &&
        !live.localChanges &&
        !live.parentBusy &&
        live.status?.automated_repair_enabled &&
        live.editorManifestSha256 === workspace.sha256 &&
        live.workspace?.project_id === projectId &&
        live.workspace.revision === workspace.revision &&
        live.workspace.sha256 === workspace.sha256 &&
        live.tests.some(
          (item) =>
            item.id === test.id &&
            item.state === "failed" &&
            item.fly_project_id === projectId &&
            item.fly_workspace_revision === workspace.revision &&
            item.fly_manifest_sha256 === workspace.sha256,
        )
      );
    };
    if (renderScope !== scope.current || operation.current || !sameSnapshot())
      return;
    if (!repairAttempts.current.has(test.id))
      repairAttempts.current.set(test.id, "fly-repair-" + crypto.randomUUID());
    const key = repairAttempts.current.get(test.id)!;
    return perform("repair", async (current) => {
      if (!current() || !sameSnapshot()) return;
      try {
        const proposal = await client.generateFlyRepair(
          projectId,
          test.id,
          key,
        );
        if (current() && sameSnapshot()) {
          rememberProposal(proposal);
          setNotice(
            "Repair proposal ready. It requires a fresh review and separate application.",
          );
        }
      } catch (failure) {
        if (current() && sameSnapshot()) throw failure;
      }
    });
  }

  return (
    <section
      className="rukh-fly-code-panel gap-3.5 p-4 leading-relaxed grid text-[12px] text-code-text"
      aria-label="Fly repository workflow"
    >
      <header className="gap-2 flex flex-wrap items-center justify-between">
        <div>
          <h3 className="m-0 font-semibold text-[13px] text-code-text">
            Repository changes &amp; tests
          </h3>
          <p className="m-0 text-[11px] text-code-muted">
            Review a proposed change, apply it privately, then test the saved
            snapshot.
          </p>
        </div>
        <Button
          className={flyCodeBtnClass}
          type="button"
          disabled={Boolean(busy)}
          onClick={() =>
            perform("refresh", async (current) => {
              await refresh();
              if (current())
                setNotice("Status refreshed. Local files were kept.");
            })
          }
        >
          Refresh status
        </Button>
      </header>
      {error && (
        <p
          className="m-0 px-3 py-2 rounded-lg border border-destructive-border bg-destructive-soft text-[11px] text-destructive"
          role="alert"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          className="m-0 px-3 py-2 rounded-lg bg-code-panel text-[11px] text-code-accent"
          role="status"
        >
          {notice}
        </p>
      )}
      {!projectId ? (
        <p className="m-0 text-code-muted">
          Choose a project with a connected repository to use this workflow.
        </p>
      ) : (
        <>
          {!status?.generation_enabled && (
            <p className="m-0 text-code-muted">
              Repository changes are unavailable in this environment.
            </p>
          )}
          {localChanges && (
            <p className="m-0 text-code-muted" role="status">
              Your local changes are kept. Sync them before generating,
              applying, or testing a proposal.
            </p>
          )}
          {workspace?.revision && !localChanges && !sameEditorSnapshot && (
            <p className="m-0 text-code-muted" role="status">
              The saved workspace differs from the editor. Load the saved
              workspace or sync your intended files first.
            </p>
          )}
          {localChanges && (
            <label className="gap-2 flex items-center text-[11px] text-code-text">
              <input
                type="checkbox"
                aria-label="Replace local files with saved workspace"
                checked={replaceLocal}
                disabled={Boolean(busy)}
                onChange={(event) => setReplaceLocal(event.target.checked)}
              />{" "}
              Replace local editor files when I choose Load saved workspace.
            </label>
          )}
          <div className="rukh-fly-code-actions gap-2 flex flex-wrap">
            <Button
              className={flyCodeBtnClass}
              type="button"
              disabled={!mutable}
              onClick={() =>
                perform("sync", async (current) => {
                  if (!workspace) return;
                  const saved = await syncWorkspace(workspace);
                  if (current()) {
                    setWorkspace(saved);
                    setReviewed(false);
                    setNotice("Saved the exact workspace snapshot.");
                  }
                })
              }
            >
              Sync workspace
            </Button>
            <Button
              className={flyCodeBtnClass}
              type="button"
              disabled={
                Boolean(busy) ||
                !workspace?.revision ||
                (localChanges && !replaceLocal)
              }
              onClick={() =>
                perform("load", async (current) => {
                  const saved = await client.flyWorkspace(projectId);
                  if (current()) {
                    await onWorkspaceLoaded(saved);
                    if (current()) {
                      setWorkspace(saved);
                      setReplaceLocal(false);
                      setNotice("Loaded the saved workspace.");
                    }
                  }
                })
              }
            >
              Load saved workspace
            </Button>
          </div>
          {workspace?.revision ? (
            <details className="rukh-fly-code-digests gap-1 p-2.5 grid rounded-lg border border-code-border bg-code-panel text-[11px] text-code-muted">
              <summary className="font-medium cursor-pointer text-code-text">
                Saved revision {workspace.revision} · {workspace.files.length}{" "}
                files
              </summary>
              <p className="m-0 mt-1.5">
                {workspace.repository} · {workspace.branch}
              </p>
              <p className="m-0">
                GitHub commit{" "}
                <code className="font-mono text-code-text">
                  {workspace.commit_sha}
                </code>
              </p>
              <p className="m-0">
                Workspace SHA-256{" "}
                <code className="font-mono text-code-text">
                  {workspace.sha256}
                </code>
              </p>
            </details>
          ) : (
            <p className="m-0 text-code-muted">
              Import repository files and sync a workspace snapshot to begin.
            </p>
          )}
          <label className="rukh-fly-code-instruction gap-1.5 font-semibold grid text-[11px] text-code-text">
            Describe repository changes
            <textarea
              className="min-w-0 p-2.5 font-normal w-full rounded-lg border border-code-border bg-code-panel text-[12px] text-code-text placeholder:text-code-muted"
              aria-label="Describe repository changes"
              dir="auto"
              rows={3}
              maxLength={12000}
              value={instruction}
              disabled={Boolean(busy)}
              onChange={(event) => setInstruction(event.target.value)}
            />
          </label>
          <Button
            className={flyCodeBtnClass}
            type="button"
            disabled={
              !mutable || !sameEditorSnapshot || instruction.trim().length < 5
            }
            onClick={generate}
          >
            Generate proposal
          </Button>
          {proposals.length > 0 && (
            <ul
              className="rukh-fly-code-proposals m-0 gap-2 p-0 grid list-none"
              aria-label="Repository proposals"
            >
              {proposals.map((item) => (
                <li
                  className="gap-2 px-3 py-2 flex flex-wrap items-center justify-between rounded-lg border border-code-border bg-code-panel text-[11px]"
                  key={item.id}
                >
                  <span dir="auto">
                    {item.summary || "Proposal"} · {item.state}
                    {item.repair_attempt
                      ? ` · Repair ${item.repair_attempt}`
                      : ""}
                  </span>
                  <Button
                    className={flyCodeBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() =>
                      perform("proposal", async (current) => {
                        const detail = await client.flyPatchProposal(
                          projectId,
                          item.id,
                        );
                        if (current()) rememberProposal(detail);
                      })
                    }
                  >
                    Review proposal
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {selected && (
            <section
              className="rukh-fly-code-review gap-2.5 p-3.5 grid rounded-xl border border-code-border bg-code-panel"
              aria-label="Exact patch review"
            >
              <h4
                className="m-0 font-semibold text-[13px] text-code-text"
                dir="auto"
              >
                {selected.summary}
              </h4>
              <p className="m-0 text-[11px] text-code-muted">
                Review SHA-256{" "}
                <code className="font-mono text-code-text">
                  {selected.review_sha256}
                </code>
              </p>
              <p className="m-0 text-[11px] text-code-muted">
                Base workspace{" "}
                <code className="font-mono text-code-text">
                  {selected.base_manifest_sha256}
                </code>{" "}
                · revision {selected.base_revision}
              </p>
              {selected.state === "applied" && (
                <p className="m-0 text-[11px] text-code-accent">
                  Applied revision {selected.applied_revision} ·{" "}
                  <code className="font-mono">
                    {selected.applied_manifest_sha256}
                  </code>
                </p>
              )}
              {selected.changes?.map((change) => (
                <article
                  className="gap-1.5 p-2.5 grid rounded-lg border border-code-border bg-code-bg"
                  key={change.path}
                >
                  <h5 className="m-0 font-mono text-[11px] text-code-text">
                    {change.operation} · {change.path}
                  </h5>
                  <p className="m-0 text-[11px] text-code-muted" dir="auto">
                    {change.rationale}
                  </p>
                  <pre
                    className="m-0 leading-relaxed overflow-x-auto font-mono text-[11px] text-code-text"
                    aria-label={`Exact diff for ${change.path}`}
                  >
                    {change.diff}
                  </pre>
                </article>
              ))}
              {selected.state === "unreviewed" && !matching && (
                <p className="m-0 text-warning" role="alert">
                  This proposal is stale. Refresh status and generate a proposal
                  for the current workspace.
                </p>
              )}
              {selected.state === "unreviewed" && !selected.changes?.length && (
                <p className="m-0 text-code-muted">
                  The exact patch is unavailable. It cannot be approved.
                </p>
              )}
              <label className="gap-2 flex items-center text-[11px] text-code-text">
                <input
                  type="checkbox"
                  aria-label="I reviewed every file diff"
                  checked={reviewed}
                  disabled={!reviewable || Boolean(busy) || !sameEditorSnapshot}
                  onChange={(event) => setReviewed(event.target.checked)}
                />{" "}
                I reviewed every file diff and this exact digest.
              </label>
              <div className="rukh-fly-code-actions gap-2 flex flex-wrap">
                <Button
                  className={flyCodeBtnClass}
                  type="button"
                  disabled={
                    !reviewable ||
                    !reviewed ||
                    approved ||
                    Boolean(busy) ||
                    !sameEditorSnapshot
                  }
                  onClick={() => review("approve")}
                >
                  Approve exact diff
                </Button>
                <Button
                  className={flyCodeBtnClass}
                  type="button"
                  disabled={
                    !reviewable ||
                    approved ||
                    Boolean(busy) ||
                    !sameEditorSnapshot
                  }
                  onClick={() => review("reject")}
                >
                  Reject proposal
                </Button>
                <Button
                  className={flyCodeBtnClass}
                  type="button"
                  disabled={!approved || Boolean(busy) || !sameEditorSnapshot}
                  onClick={apply}
                >
                  Apply to Fly workspace
                </Button>
              </div>
              <p className="m-0 text-[11px] text-code-muted">
                Apply updates this private Fly workspace. It does not push
                changes to GitHub.
              </p>
            </section>
          )}
          <section
            className="rukh-fly-code-tests gap-2.5 pt-3 grid border-t border-code-border"
            aria-label="Repository tests"
          >
            <h4 className="m-0 font-semibold text-[13px] text-code-text">
              Python tests
            </h4>
            <label className="gap-1 font-semibold grid text-[11px] text-code-text">
              Test profile{" "}
              <select
                className="px-2.5 py-1.5 font-normal rounded-lg border border-code-border bg-code-panel text-[11px] text-code-text"
                aria-label="Repository test profile"
                value={testProfile}
                disabled={Boolean(busy) || pending}
                onChange={(event) => {
                  if (
                    event.target.value === "python_unittest" ||
                    event.target.value === "python_stdio_v1"
                  )
                    setTestProfile(event.target.value);
                }}
              >
                <option value="python_unittest">
                  Repository unittest diagnostics
                </option>
                {status?.supported_test_profiles?.includes(
                  "python_stdio_v1",
                ) && (
                  <option value="python_stdio_v1">
                    Python stdin/stdout cases
                  </option>
                )}
              </select>
            </label>
            {testProfile === "python_unittest" ? (
              <>
                <p className="m-0 text-[11px] text-code-muted">
                  Runs the saved Python test files with the standard library.
                  Project dependencies are not installed.
                </p>
                <p className="m-0 text-[11px] text-code-muted">
                  Results are unverified reports from the repository's test
                  process.
                </p>
              </>
            ) : (
              <>
                <p className="m-0 text-[11px] text-code-muted">
                  Choose reviewed inputs and exact expected outputs. Each case
                  runs the saved Python program separately.
                </p>
                <label className="gap-1 font-semibold grid text-[11px] text-code-text">
                  Case file{" "}
                  <select
                    className="px-2.5 py-1.5 font-normal rounded-lg border border-code-border bg-code-panel text-[11px] text-code-text"
                    aria-label="Functional case file"
                    value={caseManifestPath}
                    disabled={Boolean(busy) || pending}
                    onChange={(event) =>
                      setCaseManifestPath(event.target.value)
                    }
                  >
                    <option value="">Choose a JSON case file</option>
                    {workspace?.files
                      .filter((file) => file.path.endsWith(".json"))
                      .map((file) => (
                        <option key={file.path} value={file.path}>
                          {file.path}
                        </option>
                      ))}
                  </select>
                </label>
                {casePreview ? (
                  <>
                    <p className="m-0 text-[11px] text-code-text">
                      {casePreview.count} declared cases · Python program{" "}
                      {casePreview.entrypoint}
                    </p>
                    <details
                      className="p-2.5 rounded-lg border border-code-border bg-code-panel"
                      open
                    >
                      <summary className="font-medium cursor-pointer text-[11px] text-code-text">
                        Review inputs and expected outputs
                      </summary>
                      <pre
                        className="m-0 mt-2 overflow-x-auto font-mono text-[11px] text-code-text"
                        aria-label="Reviewed case file"
                        dir="auto"
                      >
                        {casePreview.file.content}
                      </pre>
                    </details>
                    <p className="m-0 text-[11px] text-code-muted">
                      Case-file SHA-256{" "}
                      <code className="font-mono text-code-text">
                        {casePreview.file.sha256}
                      </code>
                    </p>
                  </>
                ) : (
                  <p className="m-0 text-[11px] text-code-muted">
                    Select a valid case file with 1–8 cases and a Python program
                    in this workspace.
                  </p>
                )}
              </>
            )}
            {!testEnabled && (
              <p className="m-0 text-[11px] text-code-muted">
                Repository tests are unavailable in this environment.
              </p>
            )}
            <Button
              className={flyCodeBtnClass}
              type="button"
              disabled={
                !testEnabled ||
                !caseSelectionReady ||
                !sameEditorSnapshot ||
                Boolean(busy) ||
                pending
              }
              onClick={runTests}
            >
              {testProfile === "python_stdio_v1"
                ? "Run reviewed cases"
                : "Run repository tests"}
            </Button>
            {tests.map((item) => (
              <article
                key={item.id}
                className="rukh-fly-code-test-result gap-1.5 p-3 grid rounded-xl border border-code-border bg-code-panel text-[11px]"
              >
                <header className="gap-2 flex items-center justify-between">
                  <strong>{flyTestState(item)}</strong>
                  <span className="text-code-muted">
                    {admittedProfile(item) ?? "Unavailable profile"}
                  </span>
                </header>
                <p className="m-0 text-code-muted">
                  Tested revision {item.fly_workspace_revision} ·{" "}
                  <code className="font-mono text-code-text">
                    {item.fly_manifest_sha256}
                  </code>
                </p>
                {item.result.repository_test && (
                  <p className="m-0 text-code-text">
                    {verifiedFunctionalResult(item)
                      ? "Verified cases: "
                      : "Reported counts: "}
                    {item.result.repository_test.tests_run} tests ·{" "}
                    {item.result.repository_test.failures} failures ·{" "}
                    {item.result.repository_test.errors} errors ·{" "}
                    {item.result.repository_test.skipped} skipped
                  </p>
                )}
                {item.result.repository_test?.case_manifest_sha256 && (
                  <p className="m-0 text-code-muted">
                    Case-file SHA-256{" "}
                    <code className="font-mono text-code-text">
                      {item.result.repository_test.case_manifest_sha256}
                    </code>
                  </p>
                )}
                {item.finished_at && (
                  <p className="m-0 text-code-muted">
                    Finished {item.finished_at}
                  </p>
                )}
                {item.result.exit_code !== undefined && (
                  <p className="m-0 text-code-muted">
                    Exit status: {item.result.exit_code}
                  </p>
                )}
                {item.error_code && (
                  <p className="m-0 text-destructive" role="status">
                    {item.error_code}
                  </p>
                )}
                {activeTest(item) && (
                  <Button
                    className={flyCodeBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() =>
                      perform("cancel", async (current) => {
                        const cancelled = await client.cancelFlyRepositoryTest(
                          projectId,
                          item.id,
                        );
                        if (current())
                          setTests((items) =>
                            items.map((value) =>
                              value.id === item.id ? cancelled : value,
                            ),
                          );
                      })
                    }
                  >
                    Cancel tests
                  </Button>
                )}
                {item.state === "failed" && (
                  <Button
                    className={flyCodeBtnClass}
                    type="button"
                    disabled={
                      !status?.automated_repair_enabled ||
                      Boolean(busy) ||
                      !sameEditorSnapshot ||
                      item.fly_workspace_revision !== workspace?.revision ||
                      item.fly_manifest_sha256 !== workspace.sha256
                    }
                    onClick={() => repair(item)}
                  >
                    Generate repair proposal
                  </Button>
                )}
                {(item.result.stdout || item.result.stderr) && (
                  <details>
                    <summary className="font-medium cursor-pointer text-code-text">
                      Test diagnostics · untrusted output
                    </summary>
                    <pre className="m-0 mt-1.5 overflow-x-auto font-mono text-[11px] text-code-text">
                      {[item.result.stdout, item.result.stderr]
                        .filter(Boolean)
                        .join("\n")}
                    </pre>
                  </details>
                )}
                {(item.result.stdout_sha256 || item.result.stderr_sha256) && (
                  <details className="rukh-fly-code-digests gap-1 grid">
                    <summary className="font-medium cursor-pointer text-code-text">
                      Diagnostic hashes
                    </summary>
                    <p className="m-0 text-code-muted">
                      stdout{" "}
                      <code className="font-mono text-code-text">
                        {item.result.stdout_sha256}
                      </code>
                    </p>
                    <p className="m-0 text-code-muted">
                      stderr{" "}
                      <code className="font-mono text-code-text">
                        {item.result.stderr_sha256}
                      </code>
                    </p>
                  </details>
                )}
              </article>
            ))}
          </section>
        </>
      )}
    </section>
  );
}
