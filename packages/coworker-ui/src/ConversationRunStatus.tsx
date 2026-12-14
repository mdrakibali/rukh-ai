import { useEffect, useRef, useState } from "react";
import {
  isTextArtifact,
  type AgentRun,
  type Artifact,
  type CoworkerClient,
} from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwMutedClass,
  cwSecondaryBtnClass,
  cwStatusClass,
  cwTextBtnClass,
} from "./uiClasses";
const states: Record<string, string> = {
  queued: "Queued",
  planning: "Planning",
  running: "Working",
  awaiting_approval: "Approval needed",
  needs_input: "Your input is needed",
  blocked: "Blocked",
  completed: "Completed",
  failed: "Could not finish",
  cancelled: "Cancelled",
  partially_completed: "Partially completed",
  waiting_for_user: "Your input is needed",
  waiting_for_approval: "Approval needed",
};
const stopped = new Set([
  "completed",
  "failed",
  "cancelled",
  "needs_input",
  "blocked",
]);
const resourceId =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validOutputFile(artifact: Artifact): boolean {
  return Boolean(
    artifact &&
    typeof artifact.id === "string" &&
    resourceId.test(artifact.id) &&
    typeof artifact.filename === "string" &&
    artifact.filename.trim() &&
    typeof artifact.content_type === "string" &&
    artifact.content_type.trim() &&
    Number.isSafeInteger(artifact.byte_size) &&
    artifact.byte_size > 0 &&
    typeof artifact.sha256 === "string" &&
    /^[a-f0-9]{64}$/i.test(artifact.sha256),
  );
}

/** Resolve only persisted task receipts; model summaries never supply file links. */
function RunOutputFiles({
  client,
  run,
}: {
  client: CoworkerClient;
  run: AgentRun;
}) {
  const taskIds = [
    ...new Set(
      (run.cancel_requested || run.state === "cancelled"
        ? []
        : (run.tool_results ?? [])
      )
        .filter(
          (result) =>
            result.status === "completed" &&
            result.resource_type === "task" &&
            typeof result.resource_id === "string" &&
            resourceId.test(result.resource_id),
        )
        .map((result) => result.resource_id as string),
    ),
  ];
  const selection = JSON.stringify([run.id, taskIds]);
  const [revision, setRevision] = useState(0);
  const scope = `${selection}:${revision}`;
  const generation = useRef(0);
  const [snapshot, setSnapshot] = useState<{
    scope: string;
    client: CoworkerClient;
    signal: AbortSignal;
    files: Artifact[];
    loading: boolean;
    unavailable: boolean;
  } | null>(null);
  const [download, setDownload] = useState<{
    signal: AbortSignal;
    id: string;
    error: string;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const request = ++generation.current;
    setSnapshot({
      scope,
      client,
      signal: controller.signal,
      files: [],
      loading: taskIds.length > 0,
      unavailable: false,
    });
    if (taskIds.length > 0)
      void (async () => {
        const results = await Promise.allSettled(
          taskIds.map(async (id) => {
            const task = await client.task(id, controller.signal);
            if (
              task.id !== id ||
              !["completed", "needs_input"].includes(task.state) ||
              !Array.isArray(task.artifacts) ||
              !task.artifacts.every(validOutputFile) ||
              new Set(task.artifacts.map((artifact) => artifact.id)).size !==
                task.artifacts.length
            ) {
              throw new Error("Task files could not be verified.");
            }
            return task.artifacts;
          }),
        );
        if (controller.signal.aborted || generation.current !== request) return;
        const files = [
          ...new Map(
            results
              .flatMap((result) =>
                result.status === "fulfilled" ? result.value : [],
              )
              .map((artifact) => [artifact.id, artifact]),
          ).values(),
        ];
        setSnapshot({
          scope,
          client,
          signal: controller.signal,
          files,
          loading: false,
          unavailable: results.some((result) => result.status === "rejected"),
        });
      })();
    return () => {
      controller.abort();
      generation.current++;
    };
    // selection contains the exact ordered task IDs; unchanged polls need no duplicate file reads.
  }, [client, scope]);

  if (taskIds.length === 0) return null;
  const current =
    snapshot?.scope === scope && snapshot.client === client ? snapshot : null;
  const downloadState = download?.signal === current?.signal ? download : null;
  async function downloadFile(artifact: Artifact) {
    const signal = current?.signal;
    if (!signal || signal.aborted) return;
    setDownload({ signal, id: artifact.id, error: "" });
    try {
      await client.download(artifact, signal);
      if (!signal.aborted) setDownload(null);
    } catch (cause) {
      if (!signal.aborted)
        setDownload({
          signal,
          id: "",
          error:
            cause instanceof Error
              ? cause.message
              : "This file could not be downloaded. Try again.",
        });
    }
  }
  return (
    <section aria-label="Verified output files">
      <h4 className="my-2 font-semibold text-[13px]">Files</h4>
      {(!current || current.loading) && (
        <p className={cwMutedClass} role="status">
          Checking private files…
        </p>
      )}
      {current && current.files.length > 0 && (
        <div className="cw-downloads my-4 gap-2 flex flex-wrap">
          {current.files.map((artifact) => (
            <div
              className="cw-download-item min-w-0 gap-2 flex flex-wrap items-center"
              key={artifact.id}
              data-artifact-id={artifact.id}
            >
              <Button
                type="button"
                className={cwSecondaryBtnClass}
                aria-label={`Download ${artifact.filename}`}
                disabled={Boolean(downloadState?.id)}
                onClick={() => downloadFile(artifact)}
              >
                <span aria-hidden="true">↓ </span>
                {downloadState?.id === artifact.id
                  ? "Preparing…"
                  : artifact.filename}
              </Button>
              {isTextArtifact(artifact) && (
                <a
                  className={`${cwSecondaryBtnClass} cw-open-editor-link`}
                  href={`/writing?artifact_id=${encodeURIComponent(artifact.id)}`}
                >
                  Open in Writing Assistant
                </a>
              )}
            </div>
          ))}
        </div>
      )}
      {current &&
        !current.loading &&
        !current.unavailable &&
        current.files.length === 0 && (
          <p className={cwMutedClass}>This task has no files available.</p>
        )}
      {current?.unavailable && (
        <>
          <p className={cwErrorClass} role="alert">
            Files are unavailable. Reload to check their current access.
          </p>
          <Button
            type="button"
            className={cwTextBtnClass}
            aria-label="Retry output files"
            onClick={() => setRevision((value) => value + 1)}
          >
            Retry
          </Button>
        </>
      )}
      {downloadState?.error && (
        <p className={cwErrorClass} role="alert">
          {downloadState.error}
        </p>
      )}
    </section>
  );
}

/** Read-only projection of an owned run. Loading or retrying never starts work. */
export default function ConversationRunStatus({
  client,
  runId,
  eager = true,
}: {
  client: CoworkerClient;
  runId: string;
  eager?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const shouldLoad = eager || expanded;
  const [snapshot, setSnapshot] = useState<{
    id: string;
    client: CoworkerClient;
    run: AgentRun | null;
    error: string;
  }>({ id: runId, client, run: null, error: "" });
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (!shouldLoad) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    setSnapshot({ id: runId, client, run: null, error: "" });
    async function load() {
      try {
        const run = await client.agentRun(runId, controller.signal);
        if (controller.signal.aborted) return;
        if (run.id !== runId)
          throw new Error(
            "Agent response does not match this conversation's run.",
          );
        setSnapshot({ id: runId, client, run, error: "" });
        if (!stopped.has(run.state))
          timer = setTimeout(() => {
            void load();
          }, 5000);
      } catch (cause) {
        if (!controller.signal.aborted)
          setSnapshot({
            id: runId,
            client,
            run: null,
            error:
              cause instanceof Error
                ? cause.message
                : "Agent progress could not be loaded.",
          });
      }
    }
    void load();
    return () => {
      controller.abort();
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [client, runId, revision, shouldLoad]);
  if (!shouldLoad)
    return (
      <Button
        type="button"
        className={cwTextBtnClass}
        aria-label="Show coworker progress"
        onClick={() => setExpanded(true)}
      >
        Show coworker progress
      </Button>
    );
  const run =
    snapshot.id === runId && snapshot.client === client ? snapshot.run : null;
  const error =
    snapshot.id === runId && snapshot.client === client ? snapshot.error : "";
  const state = run?.final_state ?? run?.state;
  return (
    <section
      className="mt-4 pt-4 max-[720px]:pt-3 border-t border-border text-foreground"
      aria-label="Coworker progress"
    >
      <div className="mb-2.5 gap-2 flex flex-wrap items-center text-[12px]">
        <span
          className="font-bold inline-grid size-[26px] place-items-center rounded-lg bg-primary-soft text-[13px] text-primary"
          aria-hidden="true"
        >
          R
        </span>
        <strong>Rukh AI</strong>
        {state && (
          <span
            className={`${cwStatusClass(run?.state)} ml-auto`}
            role="status"
          >
            {states[state] ?? state.replace(/_/g, " ")}
          </span>
        )}
      </div>
      {error ? (
        <>
          <p className={cwErrorClass} role="alert">
            {error}
          </p>
          <Button
            type="button"
            className={cwTextBtnClass}
            aria-label="Retry Agent progress"
            onClick={() => setRevision((value) => value + 1)}
          >
            Retry
          </Button>
        </>
      ) : run ? (
        <>
          <p
            className="m-0 text-[13px] leading-[1.8] break-words whitespace-pre-wrap"
            dir="auto"
          >
            {run.message}
          </p>
          <RunOutputFiles client={client} run={run} />
          {run.steering_instructions?.length > 0 && (
            <details className="mt-3 text-[12px]">
              <summary className="min-h-8 py-1.5 cursor-pointer text-muted-foreground">
                User instructions · {run.steering_instructions.length}
              </summary>
              <ol className="my-2 pl-5">
                {run.steering_instructions.map((item) => (
                  <li className="my-1.5 break-words" key={item.revision}>
                    <span dir="auto">{item.instruction}</span>
                    <small className="mt-1 block text-muted-foreground">
                      Revision {item.revision}
                    </small>
                  </li>
                ))}
              </ol>
            </details>
          )}
          {run.plan?.length > 0 && (
            <details className="mt-3 text-[12px]">
              <summary className="min-h-8 py-1.5 cursor-pointer text-muted-foreground">
                Plan · {run.plan.length} steps
              </summary>
              <ol className="my-2 pl-5">
                {run.plan.map((step) => (
                  <li className="my-1.5 break-words" key={step.step_id}>
                    <span>{step.tool ?? "Plan step"}</span>
                    <small className="mt-1 block text-muted-foreground">
                      {step.state.replace(/_/g, " ")}
                    </small>
                  </li>
                ))}
              </ol>
            </details>
          )}
          {run.tool_results?.length > 0 && (
            <details className="mt-3 text-[12px]">
              <summary className="min-h-8 py-1.5 cursor-pointer text-muted-foreground">
                Tool results · {run.tool_results.length}
              </summary>
              {run.tool_results.map((result) => (
                <article className="mt-3" key={result.invocation_id}>
                  <strong>{result.tool}</strong>
                  <small className="mt-1 block text-muted-foreground">
                    {result.status}
                  </small>
                  <pre
                    className="mt-1.5 p-3 max-h-[260px] max-w-full overflow-auto rounded-lg border border-border bg-card font-mono text-[11px] break-words whitespace-pre-wrap text-foreground"
                    dir="auto"
                  >
                    {JSON.stringify(result.summary, null, 2)}
                  </pre>
                </article>
              ))}
            </details>
          )}
        </>
      ) : (
        <p className={cwMutedClass} role="status">
          Loading Agent progress…
        </p>
      )}
    </section>
  );
}
