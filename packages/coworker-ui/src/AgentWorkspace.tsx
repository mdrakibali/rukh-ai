import { useEffect, useRef, useState, type FormEvent } from "react";
import CodeProposalReview from "./CodeProposalReview";
import { AgentReadGrants } from "./features/agent/AgentReadGrants";
import {
  AgentActionProposals,
  proposalCapability,
} from "./features/agent/AgentActionProposals";
import {
  cwAgentRunClass,
  cwComposeClass,
  cwEmptyClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFieldLabelClass,
  cwFieldsetClass,
  cwFineprintClass,
  cwHistoryItemBtnClass,
  cwHistoryListClass,
  cwInputClass,
  cwLayoutClass,
  cwNoticeClass,
  cwPrimaryBtnClass,
  cwPrimaryCompactClass,
  cwStatusClass,
  cwTextBtnClass,
  cwTextareaClass,
} from "./uiClasses";
import type { CoworkerClient } from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  WorkspaceError,
  type AgentActionProposal,
  type AgentRun,
  type AgentFinalState,
  type ConnectedAccount,
  type ExternalAction,
  type SourceDocument,
  type MemoryFact,
  type MemoryProposal,
  type AgentContext,
  type ConnectorReadGrant,
} from "@rukh/coworker-client";
const stateLabel: Record<AgentRun["state"], string> = {
  queued: "Queued",
  planning: "Planning",
  running: "Running",
  awaiting_approval: "Waiting for approval",
  needs_input: "Needs input",
  blocked: "Blocked",
  completed: "Completed",
  failed: "Could not finish",
  cancelled: "Cancelled",
};
const finalStateLabel: Record<AgentFinalState, string> = {
  completed: "Completed",
  partially_completed: "Partially completed",
  waiting_for_user: "Waiting for you",
  waiting_for_approval: "Waiting for approval",
  blocked: "Blocked",
  cancelled: "Cancelled",
  failed: "Failed",
};

const runStateLabel = (value: AgentRun) =>
  value.final_state
    ? finalStateLabel[value.final_state]
    : stateLabel[value.state];

const errorMessage = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "This Agent request could not finish.";

export default function AgentWorkspace({
  client,
  documents,
  reviewAction,
  openActions,
  focusRunId = null,
}: {
  client: CoworkerClient;
  documents: SourceDocument[];
  reviewAction: (action: ExternalAction) => void;
  openActions: () => void;
  focusRunId?: string | null;
}) {
  const [enabled, setEnabled] = useState(false);
  const [runs, setRuns] = useState<AgentRun[]>([]);
  const [run, setRun] = useState<AgentRun | null>(null);
  const [connections, setConnections] = useState<ConnectedAccount[]>([]);
  const [memoryFacts, setMemoryFacts] = useState<MemoryFact[]>([]);
  const [memoryProposals, setMemoryProposals] = useState<MemoryProposal[]>([]);
  const [selectedMemoryNamespaces, setSelectedMemoryNamespaces] = useState<
    string[]
  >([]);
  const [readGrants, setReadGrants] = useState<ConnectorReadGrant[]>([]);
  const [selectedReadGrants, setSelectedReadGrants] = useState<string[]>([]);
  const [context, setContext] = useState<AgentContext | null>(null);
  const [goal, setGoal] = useState("");
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [language, setLanguage] = useState("en");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const submission = useRef<{ fingerprint: string; key: string }>();
  // A lost grant-admission response must reuse both the request key AND the
  // absolute expiry: the backend idempotency binding includes the payload.
  const pendingReadAuthorizations = useRef(
    new Map<string, { key: string; expiresAt: string }>(),
  );
  const readAuthorizationInFlight = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    Promise.all([
      client.agentTools(controller.signal),
      client.agentRuns(controller.signal),
      client.connections(controller.signal),
      client.memory(controller.signal),
      client.memoryProposals(controller.signal),
      client.connectorReadGrants(controller.signal).catch((failure) => {
        if (failure instanceof WorkspaceError && failure.status === 404) {
          return { enabled: false, grants: [] as ConnectorReadGrant[] };
        }
        throw failure;
      }),
      focusRunId
        ? client.agentRun(focusRunId, controller.signal)
        : Promise.resolve(null),
    ])
      .then(([tools, history, accounts, memory, proposals, reads, focused]) => {
        if (controller.signal.aborted) return;
        setEnabled(tools.enabled);
        setRuns(
          focused
            ? [
                focused,
                ...history.runs.filter((item) => item.id !== focused.id),
              ]
            : history.runs,
        );
        setConnections(accounts.connections.filter((item) => item.active));
        setMemoryFacts(memory.facts.filter((item) => item.active));
        setMemoryProposals(proposals.proposals);
        setReadGrants(reads.grants.filter((item) => item.state === "active"));
        setRun((current) => current ?? focused ?? history.runs[0] ?? null);
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError(errorMessage(failure));
      });
    return () => controller.abort();
  }, [client, reload, focusRunId]);

  useEffect(() => {
    if (!run) {
      setContext(null);
      return;
    }
    const controller = new AbortController();
    Promise.all([
      client.agentContext(run.id, controller.signal),
      client.memoryProposals(controller.signal),
    ])
      .then(([nextContext, proposals]) => {
        if (controller.signal.aborted) return;
        setContext(nextContext);
        setMemoryProposals(proposals.proposals);
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError(errorMessage(failure));
      });
    return () => controller.abort();
  }, [client, run?.id]);

  useEffect(() => {
    if (!run || ["completed", "failed", "cancelled"].includes(run.state))
      return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      try {
        const next = await client.agentRun(run.id, controller.signal);
        if (controller.signal.aborted) return;
        setRun(next);
        setRuns((previous) => [
          next,
          ...previous.filter((item) => item.id !== next.id),
        ]);
      } catch (failure) {
        if (!controller.signal.aborted) setError(errorMessage(failure));
      }
      if (
        !controller.signal.aborted &&
        ![
          "completed",
          "failed",
          "cancelled",
          "needs_input",
          "blocked",
        ].includes(run.state)
      ) {
        timer = setTimeout(poll, 2200);
      }
    };
    timer = setTimeout(poll, 700);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [client, run?.id, run?.state]);

  async function perform(name: string, operation: () => Promise<void>) {
    if (busy) return;
    setBusy(name);
    setError("");
    try {
      await operation();
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy || !enabled || goal.trim().length < 3) return;
    const input = {
      goal,
      document_ids: selectedDocs,
      action_ids: [],
      memory_namespaces: selectedMemoryNamespaces,
      connector_read_grant_ids: selectedReadGrants,
      output_language: language,
    };
    const fingerprint = JSON.stringify(input);
    if (submission.current?.fingerprint !== fingerprint) {
      submission.current = { fingerprint, key: crypto.randomUUID() };
    }
    const requestKey = submission.current.key;
    await perform("create", async () => {
      const next = await client.createAgentRun(input, requestKey);
      // An uncertain/lost response must replay the original key, but once the
      // server confirms admission, a deliberate identical goal is a new run.
      if (submission.current?.key === requestKey)
        submission.current = undefined;
      setRun(next);
      setRuns((previous) => [
        next,
        ...previous.filter((item) => item.id !== next.id),
      ]);
    });
  }

  async function authorizeRead(connection: ConnectedAccount) {
    // React's busy state is not a synchronous lock against same-tick clicks.
    if (busy || readAuthorizationInFlight.current) return;
    readAuthorizationInFlight.current = true;
    try {
      await perform("read-authorize:" + connection.id, async () => {
        let admission = pendingReadAuthorizations.current.get(connection.id);
        if (!admission) {
          admission = {
            key: crypto.randomUUID(),
            expiresAt: new Date(
              Date.now() + 7 * 24 * 60 * 60 * 1000,
            ).toISOString(),
          };
          pendingReadAuthorizations.current.set(connection.id, admission);
        }
        const grant = await client.createConnectorReadGrant(
          connection.id,
          admission.expiresAt,
          admission.key,
        );
        // Admission is confirmed. A failed downstream sync is NOT an
        // uncertain grant creation; expose this grant and let Sync retry it.
        if (pendingReadAuthorizations.current.get(connection.id) === admission)
          pendingReadAuthorizations.current.delete(connection.id);
        setReadGrants((previous) => [
          grant,
          ...previous.filter((item) => item.id !== grant.id),
        ]);
        setSelectedReadGrants((previous) =>
          previous.includes(grant.id) ? previous : [...previous, grant.id],
        );
        await client.syncConnectorReadGrant(grant.id, true);
      });
    } finally {
      readAuthorizationInFlight.current = false;
    }
  }

  async function syncRead(grant: ConnectorReadGrant) {
    await perform("read-sync:" + grant.id, async () => {
      await client.syncConnectorReadGrant(grant.id);
    });
  }

  async function enableReadUpdates(grant: ConnectorReadGrant) {
    await perform("read-subscribe:" + grant.id, async () => {
      await client.subscribeConnectorReadGrant(grant.id);
    });
  }

  async function revokeRead(grant: ConnectorReadGrant) {
    if (
      !window.confirm(
        "Stop this connected source from being used by future Agent runs?",
      )
    )
      return;
    await perform("read-revoke:" + grant.id, async () => {
      await client.revokeConnectorReadGrant(grant.id);
      setReadGrants((previous) =>
        previous.filter((item) => item.id !== grant.id),
      );
      setSelectedReadGrants((previous) =>
        previous.filter((id) => id !== grant.id),
      );
    });
  }

  async function refreshRun() {
    if (!run) return;
    await perform("refresh", async () => {
      const [next, nextContext, proposals] = await Promise.all([
        client.agentRun(run.id),
        client.agentContext(run.id),
        client.memoryProposals(),
      ]);
      setRun(next);
      setContext(nextContext);
      setMemoryProposals(proposals.proposals);
      setRuns((previous) => [
        next,
        ...previous.filter((item) => item.id !== next.id),
      ]);
    });
  }

  function matchingConnections(proposal: AgentActionProposal) {
    const capability = proposalCapability(proposal);
    return connections.filter(
      (item) => item.capability === capability && item.active,
    );
  }

  async function promote(proposal: AgentActionProposal, connectionId: string) {
    await perform("promote:" + proposal.id, async () => {
      const action = await client.promoteActionProposal(
        run!.id,
        proposal.id,
        proposal.proposal_hash,
        connectionId,
      );
      const next = await client.agentRun(run!.id);
      setRun(next);
      setRuns((previous) => [
        next,
        ...previous.filter((item) => item.id !== next.id),
      ]);
      reviewAction(action);
    });
  }

  async function dismiss(proposal: AgentActionProposal) {
    await perform("dismiss:" + proposal.id, async () => {
      await client.dismissActionProposal(
        run!.id,
        proposal.id,
        proposal.proposal_hash,
      );
      await refreshRun();
    });
  }

  return (
    <section className="cw-agent gap-5 grid" aria-label="Agent workspace">
      <div className="cw-action-intro gap-1.5 grid">
        <span className={cwEyebrowClass}>Bounded Agent</span>
        <h2 className="m-0 font-semibold tracking-tight font-display text-[22px] text-foreground">
          Plan the work. Keep the authority.
        </h2>
        <p className="m-0 leading-relaxed max-w-[76ch] text-[13px] text-muted-foreground">
          The Agent can plan tasks and suggest inert email, calendar, or
          explicitly gated LinkedIn post actions. You choose the account,
          promote the exact proposal, and approve the final preview separately.
        </p>
      </div>
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
        </p>
      )}
      {!enabled && (
        <p className={cwNoticeClass}>
          Agent runs are not enabled in this workspace yet.
        </p>
      )}
      <div className={cwLayoutClass}>
        <section className={cwComposeClass} aria-label="Create an Agent run">
          <div className="cw-card-title mb-4 gap-3 flex items-start">
            <span className="cw-step-number size-7 font-bold inline-flex shrink-0 items-center justify-center rounded-lg bg-primary-soft font-mono text-[11px] text-primary">
              01
            </span>
            <div>
              <h2 className="m-0 font-semibold text-[15px] text-foreground">
                Give the Agent a goal
              </h2>
              <p className="m-0 mt-0.5 text-[12px] text-muted-foreground">
                Describe the outcome. It stays inside the registered tool set.
              </p>
            </div>
          </div>
          <form className="gap-4 grid" onSubmit={submit}>
            <label className={cwFieldLabelClass}>
              Goal
              <textarea
                className={cwTextareaClass}
                dir="auto"
                rows={7}
                minLength={3}
                maxLength={4000}
                required
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
                placeholder="For example, draft a project update and suggest an email to recipient@example.org with the exact subject and message…"
              />
            </label>
            {documents.length > 0 && (
              <fieldset className={cwFieldsetClass}>
                <legend className="px-1 font-semibold text-foreground">
                  Owned source files (optional)
                </legend>
                {documents.slice(0, 20).map((document) => (
                  <label
                    className="gap-2 font-normal flex items-center text-foreground"
                    key={document.id}
                  >
                    <input
                      type="checkbox"
                      checked={selectedDocs.includes(document.id)}
                      disabled={
                        !selectedDocs.includes(document.id) &&
                        selectedDocs.length >= 5
                      }
                      onChange={(event) =>
                        setSelectedDocs((previous) =>
                          event.target.checked
                            ? [...previous, document.id]
                            : previous.filter((id) => id !== document.id),
                        )
                      }
                    />
                    <span>{document.filename}</span>
                  </label>
                ))}
              </fieldset>
            )}
            {memoryFacts.length > 0 && (
              <fieldset className={cwFieldsetClass}>
                <legend className="px-1 font-semibold text-foreground">
                  Explicit memory namespaces (optional)
                </legend>
                {Array.from(
                  new Set(memoryFacts.map((item) => item.namespace)),
                ).map((namespace) => (
                  <label
                    className="gap-2 font-normal flex items-center text-foreground"
                    key={namespace}
                  >
                    <input
                      type="checkbox"
                      checked={selectedMemoryNamespaces.includes(namespace)}
                      onChange={(event) =>
                        setSelectedMemoryNamespaces((previous) =>
                          event.target.checked
                            ? [...previous, namespace]
                            : previous.filter((item) => item !== namespace),
                        )
                      }
                    />
                    <span>{namespace}</span>
                  </label>
                ))}
              </fieldset>
            )}
            <AgentReadGrants
              connections={connections}
              readGrants={readGrants}
              selectedReadGrants={selectedReadGrants}
              selectGrant={(id, checked) =>
                setSelectedReadGrants((previous) =>
                  checked
                    ? [...previous, id]
                    : previous.filter((value) => value !== id),
                )
              }
              busy={busy}
              authorizeRead={authorizeRead}
              syncRead={syncRead}
              enableReadUpdates={enableReadUpdates}
              revokeRead={revokeRead}
            />
            <label className={cwFieldLabelClass}>
              Output language
              <input
                className={cwInputClass}
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                pattern="(auto|[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*)"
                maxLength={35}
                required
              />
            </label>
            <Button
              type="submit"
              className={cwPrimaryBtnClass}
              disabled={!enabled || Boolean(busy) || goal.trim().length < 3}
            >
              {busy === "create"
                ? "Starting Agent…"
                : "Start bounded Agent run"}
              <span aria-hidden="true">↗</span>
            </Button>
            <p className={cwFineprintClass}>
              Starting a run does not approve or execute an external action.
            </p>
          </form>
        </section>
        <div className="cw-output-column min-w-0 gap-4 grid">
          {run ? (
            <section
              className={`${cwAgentRunClass} gap-3.5 grid`}
              aria-label="Agent run details"
            >
              <div className="cw-history-title gap-3 flex items-start justify-between">
                <div>
                  <span className={cwEyebrowClass}>02 · Run</span>
                  <h2
                    className="m-0 mt-1 font-semibold text-[16px] text-foreground"
                    dir="auto"
                  >
                    {run.goal}
                  </h2>
                </div>
                <Button
                  className={cwTextBtnClass}
                  disabled={Boolean(busy)}
                  onClick={() => void refreshRun()}
                >
                  Refresh
                </Button>
              </div>
              <p
                className="m-0 gap-2 flex flex-wrap items-center text-[13px] text-foreground"
                role="status"
              >
                <span className={cwStatusClass(run.state)}>
                  {runStateLabel(run)}
                </span>{" "}
                {run.message}
              </p>
              <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                <span>Runtime: v{run.runtime_version || "legacy"}</span>
                <span>Planner: {run.planner_mode ?? "pending"}</span>
                <span>Calls: {run.planner_calls}</span>
                <span>Reserved tokens: {run.planner_tokens}</span>
                <span>Actual tokens: {run.planner_actual_tokens}</span>
                {run.planner_cost_microusd > 0 && (
                  <span>
                    Planner cost:{" "}
                    {(run.planner_cost_microusd / 1_000_000).toFixed(4)} USD
                  </span>
                )}
              </div>
              {context?.enabled && (
                <details className="cw-agent-decisions p-3 rounded-[10px] border border-border bg-surface-raised text-[12px]">
                  <summary className="font-semibold cursor-pointer text-foreground">
                    Authorized context ({context.items.length})
                  </summary>
                  {context.items.length > 0 ? (
                    <ul className="m-0 mt-2.5 gap-2 p-0 grid list-none">
                      {context.items.map((item) => (
                        <li className="gap-0.5 grid" key={item.source_id}>
                          <strong>{item.label}</strong>
                          <small className="text-muted-foreground">
                            {" "}
                            {item.source_id} ·{" "}
                            {item.provenance.version_id
                              ? `version ${item.provenance.version_id.slice(0, 8)}…`
                              : `${item.provenance.provider ?? "connected"} · synchronized snapshot`}
                          </small>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="m-0 mt-2 text-muted-foreground">
                      No active document context was retrieved.
                    </p>
                  )}
                  {context.invalidated.length > 0 && (
                    <p className="m-0 mt-2 text-muted-foreground">
                      {context.invalidated.length} attached source
                      {context.invalidated.length === 1 ? "" : "s"} invalidated
                      by deletion or source state.
                    </p>
                  )}
                </details>
              )}
              {memoryProposals.filter(
                (item) => item.run_id === run.id && item.state === "proposed",
              ).length > 0 && (
                <section
                  className="cw-proposals gap-3 grid"
                  aria-label="Memory proposals"
                >
                  <div>
                    <span className={cwEyebrowClass}>Memory review</span>
                    <h3 className="m-0 mt-1 font-semibold text-[14px] text-foreground">
                      Nothing is remembered until you accept it.
                    </h3>
                    <p className="m-0 mt-1 text-[12px] text-muted-foreground">
                      These proposals are inert context suggestions. They do not
                      grant permission or approve actions.
                    </p>
                  </div>
                  {memoryProposals
                    .filter(
                      (item) =>
                        item.run_id === run.id && item.state === "proposed",
                    )
                    .map((proposal) => (
                      <article
                        className="cw-proposal-card gap-2.5 p-4 grid rounded-xl border border-border bg-surface-raised"
                        key={proposal.id}
                      >
                        <div className="cw-proposal-heading gap-3 flex items-start justify-between">
                          <div>
                            <strong className="block text-[13px] text-foreground">
                              {proposal.namespace}.{proposal.key}
                            </strong>
                            <small className="text-[11px] text-muted-foreground">
                              Proposed memory ·{" "}
                              {proposal.source_refs
                                .map((item) => item.source_id)
                                .join(", ")}
                            </small>
                          </div>
                        </div>
                        <p
                          className="m-0 leading-relaxed text-[13px] text-foreground"
                          dir="auto"
                        >
                          {proposal.value}
                        </p>
                        <div className="cw-proposal-controls gap-2.5 flex flex-wrap items-center">
                          <Button
                            className={cwPrimaryCompactClass}
                            type="button"
                            disabled={Boolean(busy)}
                            onClick={() =>
                              void perform(
                                "memory-accept:" + proposal.id,
                                async () => {
                                  const result =
                                    await client.acceptMemoryProposal(
                                      proposal.id,
                                    );
                                  setMemoryProposals((previous) =>
                                    previous.map((item) =>
                                      item.id === proposal.id
                                        ? result.proposal
                                        : item,
                                    ),
                                  );
                                  if (result.fact)
                                    setMemoryFacts((previous) => [
                                      result.fact!,
                                      ...previous.filter(
                                        (item) => item.id !== result.fact!.id,
                                      ),
                                    ]);
                                },
                              )
                            }
                          >
                            Accept memory
                          </Button>
                          <Button
                            className={cwTextBtnClass}
                            type="button"
                            disabled={Boolean(busy)}
                            onClick={() =>
                              void perform(
                                "memory-reject:" + proposal.id,
                                async () => {
                                  const rejected =
                                    await client.rejectMemoryProposal(
                                      proposal.id,
                                    );
                                  setMemoryProposals((previous) =>
                                    previous.map((item) =>
                                      item.id === proposal.id ? rejected : item,
                                    ),
                                  );
                                },
                              )
                            }
                          >
                            Reject
                          </Button>
                        </div>
                      </article>
                    ))}
                </section>
              )}
              {run.decisions.length > 0 && (
                <details className="cw-agent-decisions p-3 rounded-[10px] border border-border bg-surface-raised text-[12px]">
                  <summary className="font-semibold cursor-pointer text-foreground">
                    Planner decisions ({run.decisions.length})
                  </summary>
                  <ol className="m-0 mt-2.5 gap-2 pl-5 grid">
                    {run.decisions.map((item) => (
                      <li key={item.sequence}>
                        <strong>{item.decision}</strong>
                        <small className="text-muted-foreground">
                          {" "}
                          call {item.planner_call} · {item.observation_count}{" "}
                          verified observation
                          {item.observation_count === 1 ? "" : "s"} · prompt{" "}
                          {item.prompt_sha256.slice(0, 10)}…
                        </small>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
              {run.steps.length > 0 && (
                <ol className="cw-agent-steps m-0 gap-2 p-0 grid list-none">
                  {run.steps.map((step) => (
                    <li
                      className="gap-2.5 px-3 py-2 flex items-start rounded-lg border border-border bg-surface-raised text-[12px]"
                      key={step.id}
                    >
                      <span className="size-5 font-bold inline-flex shrink-0 items-center justify-center rounded-md bg-primary-soft font-mono text-[10px] text-primary">
                        {step.ordinal}
                      </span>
                      <div className="gap-0.5 grid">
                        <strong>{step.tool ?? "Planning"}</strong>
                        <small className="text-muted-foreground">
                          {step.state}
                          {step.depends_on.length
                            ? ` · after ${step.depends_on.join(", ")}`
                            : ""}
                        </small>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              <CodeProposalReview key={run.id} client={client} runId={run.id} />
              {run.action_proposals.length > 0 && (
                <AgentActionProposals
                  proposals={run.action_proposals}
                  matchingConnections={matchingConnections}
                  promote={promote}
                  dismiss={dismiss}
                  openActions={openActions}
                  busy={busy}
                  openPromotedAction={(proposal) =>
                    void perform("open:" + proposal.id, async () =>
                      reviewAction(
                        await client.action(proposal.promoted_action_id!),
                      ),
                    )
                  }
                />
              )}
              {!["completed", "failed", "cancelled"].includes(run.state) && (
                <Button
                  className={`${cwTextBtnClass} cw-cancel text-destructive`}
                  disabled={Boolean(busy)}
                  onClick={() =>
                    void perform("cancel", async () => {
                      const next = await client.cancelAgentRun(run.id);
                      setRun(next);
                    })
                  }
                >
                  Cancel Agent run
                </Button>
              )}
            </section>
          ) : (
            <section className={cwEmptyClass}>
              <span
                className="cw-empty-mark mb-2 text-2xl text-primary"
                aria-hidden="true"
              >
                ✦
              </span>
              <span className={cwEyebrowClass}>Bounded by design</span>
              <h2 className="m-0 mt-2 font-semibold text-[18px] text-foreground">
                Give the Agent a goal.
              </h2>
              <p className="m-0 mt-1.5 leading-relaxed max-w-[46ch] text-[13px] text-muted-foreground">
                It can plan registered tools and suggest inert actions, while
                provider identity, promotion, approval, and execution stay under
                your control.
              </p>
            </section>
          )}
          {runs.length > 0 && (
            <section className="cw-history gap-2.5 grid">
              <div className="cw-history-title gap-3 flex items-center justify-between">
                <h2 className="m-0 font-semibold text-[14px] text-foreground">
                  Recent Agent runs
                </h2>
                <Button
                  className={cwTextBtnClass}
                  onClick={() => setReload((value) => value + 1)}
                >
                  Refresh
                </Button>
              </div>
              <ul className={cwHistoryListClass}>
                {runs.map((item) => (
                  <li
                    className="border-b border-border last:border-b-0"
                    key={item.id}
                  >
                    <Button
                      className={cwHistoryItemBtnClass}
                      aria-pressed={run?.id === item.id}
                      onClick={() => setRun(item)}
                    >
                      <div className="min-w-0 gap-0.5 grid">
                        <strong
                          className="truncate text-[13px] text-foreground"
                          dir="auto"
                        >
                          {item.goal}
                        </strong>
                        <small className="text-[11px] text-muted-foreground">
                          {item.planner_mode ?? "pending"} ·{" "}
                          {new Date(item.created_at).toLocaleString()}
                        </small>
                      </div>
                      <span className={cwStatusClass(item.state)}>
                        {runStateLabel(item)}
                      </span>
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
