import { useEffect, useRef, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  WorkspaceError,
  type PersonalGoal,
  type PersonalSuggestion,
  type PersonalSuggestionPreferences,
  type ProjectRecord,
  type ProjectDetail,
  type SourceDocument,
} from "@rukh/coworker-client";

import { GoalSuggestions } from "./features/goals/GoalSuggestions";
import { Button } from "@rukh/design-system";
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
  cwSecondaryBtnClass,
  cwTextBtnClass,
  cwTextareaClass,
} from "./uiClasses";
const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "This goal action could not finish.";

function lines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 10);
}

export default function GoalWorkspace({
  client,
  openAgent,
  openAutomations,
}: {
  client: CoworkerClient;
  openAgent: () => void;
  openAutomations: () => void;
}) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [goals, setGoals] = useState<PersonalGoal[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [projectId, setProjectId] = useState("");
  const [projectDetail, setProjectDetail] = useState<ProjectDetail | null>(
    null,
  );
  const [documents, setDocuments] = useState<SourceDocument[]>([]);
  const [authorizedDocumentIds, setAuthorizedDocumentIds] = useState<string[]>(
    [],
  );
  const [documentError, setDocumentError] = useState("");
  const [approvedGoalSnapshot, setApprovedGoalSnapshot] = useState<
    string | null
  >(null);
  const [suggestionPreferences, setSuggestionPreferences] =
    useState<PersonalSuggestionPreferences | null>(null);
  const [suggestions, setSuggestions] = useState<PersonalSuggestion[]>([]);
  const [suggestionRankingMode, setSuggestionRankingMode] = useState<
    "deterministic" | "model"
  >("deterministic");
  const [selected, setSelected] = useState("");
  const [objective, setObjective] = useState("");
  const [criteria, setCriteria] = useState("");
  const [constraints, setConstraints] = useState("");
  const [timezone, setTimezone] = useState(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  );
  const eventTimezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const [deadline, setDeadline] = useState("");
  const [maxRuns, setMaxRuns] = useState(20);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const createKey = useRef("");
  // A retry after an uncertain response must recover the original admission.
  // A later intentional run, or a different goal revision, must have a new key.
  const runRequest = useRef<{ fingerprint: string; key: string } | null>(null);
  const runInFlight = useRef(false);

  const current = goals.find((goal) => goal.id === selected) ?? null;
  const projectDocuments = (
    projectDetail?.id === projectId ? projectDetail.resources : []
  ).filter(
    (resource) =>
      resource.resource_type === "document" &&
      documents.some(
        (doc) => doc.id === resource.resource_id && doc.state === "uploaded",
      ),
  );
  const goalSnapshot = JSON.stringify([
    objective,
    criteria,
    constraints,
    timezone,
    deadline,
    maxRuns,
    projectId,
    authorizedDocumentIds,
  ]);
  const documentsApproved =
    authorizedDocumentIds.length === 0 || approvedGoalSnapshot === goalSnapshot;

  useEffect(() => {
    const controller = new AbortController();
    const preferences = client
      .personalSuggestionPreferences(controller.signal)
      .catch((error) => {
        if (error instanceof WorkspaceError && error.status === 404) {
          return {
            available: false,
            enabled: false,
            delivery_available: false,
            delivery_enabled: false,
            event_delivery_available: false,
            event_delivery_enabled: false,
            event_timezone: "UTC",
            model_relevance_available: false,
            dismissed_count: 0,
          };
        }
        throw error;
      });
    const suggestionList = client
      .personalSuggestions(controller.signal)
      .catch((error) => {
        if (error instanceof WorkspaceError && error.status === 404) {
          return {
            available: false,
            enabled: false,
            suggestions: [] as PersonalSuggestion[],
          };
        }
        throw error;
      });
    Promise.all([client.goals(controller.signal), preferences, suggestionList])
      .then(([goalResult, preferenceResult, suggestionResult]) => {
        setEnabled(goalResult.enabled);
        setGoals(goalResult.goals);
        setSuggestionPreferences(preferenceResult);
        setSuggestions(suggestionResult.suggestions);
        setSuggestionRankingMode("deterministic");
        setSelected((value) =>
          goalResult.goals.some((goal) => goal.id === value)
            ? value
            : (goalResult.goals[0]?.id ?? ""),
        );
      })
      .catch((error) => {
        if (!controller.signal.aborted) setError(errorMessage(error));
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    // Legacy goal-only clients and their tests do not provide project methods.
    // Project document selection is an optional extension, not a goal prerequisite.
    if (
      typeof client.projects !== "function" ||
      typeof client.documents !== "function"
    )
      return;
    const controller = new AbortController();
    Promise.all([
      client.projects(controller.signal),
      client.documents(controller.signal),
    ])
      .then(([projectResult, documentResult]) => {
        if (controller.signal.aborted) return;
        setProjects(projectResult.items);
        setDocuments(documentResult.documents);
      })
      .catch((error) => {
        if (!controller.signal.aborted) setDocumentError(errorMessage(error));
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    if (!projectId) {
      setProjectDetail(null);
      return;
    }
    const controller = new AbortController();
    client
      .project(projectId, controller.signal)
      .then((detail) => {
        if (!controller.signal.aborted) setProjectDetail(detail);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setProjectDetail(null);
          setDocumentError(errorMessage(error));
        }
      });
    return () => controller.abort();
  }, [client, projectId]);

  function replaceGoal(next: PersonalGoal) {
    setGoals((previous) =>
      [next, ...previous.filter((goal) => goal.id !== next.id)].sort((a, b) =>
        b.updated_at.localeCompare(a.updated_at),
      ),
    );
    setSelected(next.id);
  }

  async function create(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    if (!createKey.current) createKey.current = crypto.randomUUID();
    setBusy("create");
    setError("");
    setNotice("");
    try {
      if (
        !documentsApproved ||
        authorizedDocumentIds.some(
          (id) => !projectDocuments.some((doc) => doc.resource_id === id),
        )
      ) {
        throw new Error(
          "Review and approve currently linked project documents before creating this goal.",
        );
      }
      const next = await client.createGoal(
        {
          objective,
          success_criteria: lines(criteria),
          constraints: lines(constraints),
          deadline_at: deadline ? new Date(deadline).toISOString() : null,
          timezone,
          project_id: projectId || null,
          state: "active",
          milestones: [],
          budget: { max_runs: maxRuns, max_planner_tokens: null },
          authorized_resources: authorizedDocumentIds.map((reference) => ({
            kind: "document",
            reference,
          })),
          next_review_at: null,
        },
        createKey.current,
      );
      replaceGoal(next);
      setObjective("");
      setCriteria("");
      setConstraints("");
      setDeadline("");
      setMaxRuns(20);
      setAuthorizedDocumentIds([]);
      setApprovedGoalSnapshot(null);
      setProjectId("");
      createKey.current = "";
      setNotice(
        "Goal created. It will only do work when a bounded run or future automation wakes it.",
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function transition(action: "pause" | "resume" | "cancel") {
    if (!current || busy) return;
    setBusy(action);
    setError("");
    setNotice("");
    try {
      replaceGoal(
        await client.transitionGoal(current.id, current.revision, action),
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function runNow() {
    if (!current || current.state !== "active" || busy || runInFlight.current)
      return;
    const goalId = current.id;
    const goalRevision = current.revision;
    const language = "en";
    const fingerprint = JSON.stringify([goalId, goalRevision, language]);
    if (runRequest.current?.fingerprint !== fingerprint)
      runRequest.current = { fingerprint, key: crypto.randomUUID() };
    const requestKey = runRequest.current.key;
    // Synchronous fence against a second click before React commits busy state.
    runInFlight.current = true;
    setBusy("run");
    setError("");
    setNotice("");
    try {
      const run = await client.runGoal(
        goalId,
        goalRevision,
        language,
        requestKey,
      );
      // Admission is now confirmed. Even if the follow-up goal refresh fails,
      // the next intentional click must not replay this accepted request.
      if (runRequest.current?.key === requestKey) runRequest.current = null;
      replaceGoal(await client.goal(goalId));
      setNotice(
        `Bounded run ${run.id.slice(0, 8)} started from goal revision ${run.persistent_goal_revision}. You can inspect it in Agent.`,
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      runInFlight.current = false;
      setBusy("");
    }
  }

  async function setSuggestionsEnabled(next: boolean) {
    if (busy) return;
    setBusy("suggestion-preferences");
    setError("");
    setNotice("");
    try {
      const deliveryEnabled = next
        ? Boolean(suggestionPreferences?.delivery_enabled)
        : false;
      const saved = await client.savePersonalSuggestionPreferences(
        next,
        deliveryEnabled,
        next && deliveryEnabled
          ? Boolean(suggestionPreferences?.event_delivery_enabled)
          : false,
        suggestionPreferences?.event_timezone ?? eventTimezone,
      );
      setSuggestionPreferences(saved);
      const refreshed = await client.personalSuggestions();
      setSuggestions(refreshed.suggestions);
      setSuggestionRankingMode("deterministic");
      setNotice(
        next
          ? "Goal suggestions are on. They remain review-only until you choose an action."
          : "Goal suggestions are off.",
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function setSuggestionDeliveryEnabled(next: boolean) {
    if (busy || !suggestionPreferences?.enabled) return;
    setBusy("suggestion-delivery");
    setError("");
    setNotice("");
    try {
      const saved = await client.savePersonalSuggestionPreferences(
        true,
        next,
        next ? Boolean(suggestionPreferences.event_delivery_enabled) : false,
        suggestionPreferences.event_timezone || eventTimezone,
      );
      setSuggestionPreferences(saved);
      setNotice(
        next
          ? "Eligible suggestions can now appear in the existing in-app Notifications inbox. Delivery remains review-only."
          : "In-app suggestion delivery is off.",
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function setSuggestionEventDeliveryEnabled(next: boolean) {
    if (
      busy ||
      !suggestionPreferences?.enabled ||
      !suggestionPreferences.delivery_enabled
    )
      return;
    setBusy("suggestion-event-delivery");
    setError("");
    setNotice("");
    try {
      const saved = await client.savePersonalSuggestionPreferences(
        true,
        true,
        next,
        eventTimezone,
      );
      setSuggestionPreferences(saved);
      setNotice(
        next
          ? "Connected-context update notices are on. They remain review-only and do not start work."
          : "Connected-context update notices are off.",
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function rankSuggestions() {
    if (
      busy ||
      !suggestionPreferences?.model_relevance_available ||
      suggestions.length < 2
    )
      return;
    setBusy("suggestion-ranking");
    setError("");
    setNotice("");
    try {
      const ranked = await client.rankPersonalSuggestions();
      setSuggestions(ranked.suggestions);
      setSuggestionRankingMode(ranked.mode);
      setNotice(
        ranked.mode === "model"
          ? "AI reordered only these existing bounded suggestions for review. It did not create work, change delivery, or add authority."
          : "The deterministic suggestion order is already sufficient.",
      );
    } catch (error) {
      setError(errorMessage(error));
      setNotice("The deterministic suggestion order is unchanged.");
    } finally {
      setBusy("");
    }
  }

  async function dismissSuggestion(item: PersonalSuggestion) {
    if (busy) return;
    setBusy("dismiss:" + item.id);
    setError("");
    setNotice("");
    try {
      await client.dismissPersonalSuggestion(item.id);
      setSuggestions((previous) =>
        previous.filter((value) => value.id !== item.id),
      );
      setSuggestionPreferences((previous) =>
        previous
          ? { ...previous, dismissed_count: previous.dismissed_count + 1 }
          : previous,
      );
      setNotice("Suggestion dismissed.");
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  function reviewSuggestion(item: PersonalSuggestion) {
    setSelected(item.goal_id);
    if (item.action === "open_automations") {
      openAutomations();
      return;
    }
    setNotice("Goal selected for review. No work was started.");
  }

  async function reviseObjective() {
    if (!current || busy) return;
    const revised = window
      .prompt(
        "Revise the goal objective. Existing runs keep their accepted revision.",
        current.objective,
      )
      ?.trim();
    if (!revised || revised === current.objective) return;
    setBusy("revise");
    setError("");
    setNotice("");
    try {
      replaceGoal(
        await client.updateGoal(current.id, current.revision, {
          objective: revised,
        }),
      );
      setNotice("Goal revision saved. Historical Agent runs were not changed.");
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  if (enabled === null && !error)
    return (
      <p
        className="cw-loading m-0 text-[13px] text-muted-foreground"
        role="status"
      >
        Loading persistent goals…
      </p>
    );

  return (
    <section
      className="cw-agent cw-goals gap-5 grid"
      aria-label="Persistent goals"
    >
      <div className="cw-action-intro gap-1.5 grid">
        <span className={cwEyebrowClass}>Personal agent · PA-01</span>
        <h2 className="m-0 font-semibold tracking-tight font-display text-[22px] text-foreground">
          Goals persist. Runs stay bounded.
        </h2>
        <p className="m-0 leading-relaxed max-w-[76ch] text-[13px] text-muted-foreground">
          A goal can live for days or weeks. Each execution remains a finite
          Agent run tied to the exact goal revision it accepted.
        </p>
      </div>
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className={cwNoticeClass} role="status">
          {notice}{" "}
          {notice.includes("Bounded run") && (
            <Button
              type="button"
              className={cwTextBtnClass}
              onClick={openAgent}
            >
              Open Agent
            </Button>
          )}
        </p>
      )}
      {enabled === false ? (
        <div className={`${cwAgentRunClass} gap-2 grid`}>
          <strong>Persistent goals are disabled.</strong>
          <p className={cwFineprintClass}>
            The production-safe default is off until migrations, CI and
            controlled staging are verified.
          </p>
        </div>
      ) : (
        <div className={cwLayoutClass}>
          <section className={cwComposeClass}>
            <div className="cw-card-title mb-4 gap-3 flex items-start">
              <span className="cw-step-number size-7 font-bold inline-flex shrink-0 items-center justify-center rounded-lg bg-primary-soft font-mono text-[11px] text-primary">
                01
              </span>
              <div>
                <h2 className="m-0 font-semibold text-[15px] text-foreground">
                  Create a persistent goal
                </h2>
                <p className="m-0 mt-0.5 text-[12px] text-muted-foreground">
                  Describe the outcome, not an endless chat session.
                </p>
              </div>
            </div>
            <form className="gap-4 grid" onSubmit={create}>
              <label className={cwFieldLabelClass}>
                Objective
                <textarea
                  className={cwTextareaClass}
                  rows={4}
                  minLength={3}
                  maxLength={4000}
                  required
                  value={objective}
                  onChange={(event) => {
                    setObjective(event.target.value);
                    createKey.current = "";
                  }}
                  placeholder="Prepare for my final exams over the next three weeks."
                />
              </label>
              <label className={cwFieldLabelClass}>
                Success criteria{" "}
                <small className="font-normal text-muted-foreground">
                  One per line
                </small>
                <textarea
                  className={cwTextareaClass}
                  rows={3}
                  maxLength={5000}
                  value={criteria}
                  onChange={(event) => {
                    setCriteria(event.target.value);
                    createKey.current = "";
                  }}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Constraints{" "}
                <small className="font-normal text-muted-foreground">
                  One per line
                </small>
                <textarea
                  className={cwTextareaClass}
                  rows={3}
                  maxLength={5000}
                  value={constraints}
                  onChange={(event) => {
                    setConstraints(event.target.value);
                    createKey.current = "";
                  }}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Timezone
                <input
                  className={cwInputClass}
                  value={timezone}
                  maxLength={64}
                  required
                  onChange={(event) => {
                    setTimezone(event.target.value);
                    createKey.current = "";
                  }}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Deadline (optional)
                <input
                  className={cwInputClass}
                  type="datetime-local"
                  value={deadline}
                  onChange={(event) => {
                    setDeadline(event.target.value);
                    createKey.current = "";
                  }}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Maximum bounded runs
                <input
                  className={cwInputClass}
                  type="number"
                  min={1}
                  max={1000}
                  value={maxRuns}
                  onChange={(event) => {
                    setMaxRuns(Number(event.target.value));
                    createKey.current = "";
                  }}
                />
              </label>
              <fieldset className={cwFieldsetClass}>
                <legend className="px-1 font-semibold text-foreground">
                  Project documents (optional)
                </legend>
                <p className={cwFineprintClass}>
                  Select documents already linked to an owned project. This
                  grants read context only for these document IDs; scheduling
                  requires separate approval.
                </p>
                <label className={cwFieldLabelClass}>
                  Source project
                  <select
                    className={cwInputClass}
                    value={projectId}
                    onChange={(event) => {
                      setProjectId(event.target.value);
                      setProjectDetail(null);
                      setAuthorizedDocumentIds([]);
                      setApprovedGoalSnapshot(null);
                      createKey.current = "";
                    }}
                  >
                    <option value="">No project documents</option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </label>
                {documentError && (
                  <p className={cwFineprintClass}>
                    Document selection unavailable: {documentError}
                  </p>
                )}
                {projectId && (
                  <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                    {projectDocuments.length === 0 ? (
                      <span>
                        No uploaded documents currently linked to this project.
                      </span>
                    ) : (
                      projectDocuments.map((doc) => (
                        <label
                          className="gap-1.5 flex items-center text-foreground"
                          key={doc.resource_id}
                        >
                          <input
                            type="checkbox"
                            checked={authorizedDocumentIds.includes(
                              doc.resource_id,
                            )}
                            disabled={
                              Boolean(busy) ||
                              (authorizedDocumentIds.length >= 5 &&
                                !authorizedDocumentIds.includes(
                                  doc.resource_id,
                                ))
                            }
                            onChange={(event) => {
                              setAuthorizedDocumentIds((previous) =>
                                event.target.checked
                                  ? [...previous, doc.resource_id].slice(0, 5)
                                  : previous.filter(
                                      (id) => id !== doc.resource_id,
                                    ),
                              );
                              setApprovedGoalSnapshot(null);
                              createKey.current = "";
                            }}
                          />{" "}
                          {doc.title}
                        </label>
                      ))
                    )}
                  </div>
                )}
                {authorizedDocumentIds.length > 0 && (
                  <>
                    <p className={cwFineprintClass}>
                      {authorizedDocumentIds.length} approved source
                      candidate(s) · maximum five.
                    </p>
                    <label className="gap-2 font-normal flex items-center text-foreground">
                      <input
                        type="checkbox"
                        checked={documentsApproved}
                        onChange={(event) =>
                          setApprovedGoalSnapshot(
                            event.target.checked ? goalSnapshot : null,
                          )
                        }
                      />
                      I approve this exact goal and document read scope.
                    </label>
                  </>
                )}
              </fieldset>
              <Button
                className={cwPrimaryBtnClass}
                type="submit"
                disabled={
                  Boolean(busy) || !objective.trim() || !documentsApproved
                }
              >
                {busy === "create" ? "Creating…" : "Create goal"}
                <span aria-hidden="true">↗</span>
              </Button>
              <p className={cwFineprintClass}>
                Creating a goal does not send email, mutate calendars, connect
                accounts or grant provider permissions.
              </p>
            </form>
          </section>
          <div className="cw-output-column min-w-0 gap-4 grid">
            {suggestionPreferences?.available && (
              <GoalSuggestions
                suggestionPreferences={suggestionPreferences}
                busy={busy}
                setSuggestionsEnabled={setSuggestionsEnabled}
                setSuggestionDeliveryEnabled={setSuggestionDeliveryEnabled}
                setSuggestionEventDeliveryEnabled={
                  setSuggestionEventDeliveryEnabled
                }
                eventTimezone={eventTimezone}
                suggestionRankingMode={suggestionRankingMode}
                suggestions={suggestions}
                goals={goals}
                rankSuggestions={rankSuggestions}
                reviewSuggestion={reviewSuggestion}
                dismissSuggestion={dismissSuggestion}
              />
            )}
            {goals.length === 0 ? (
              <section className={cwEmptyClass}>
                <span
                  className="cw-empty-mark mb-2 text-2xl text-primary"
                  aria-hidden="true"
                >
                  ◎
                </span>
                <span className={cwEyebrowClass}>Persistent goals</span>
                <h2 className="m-0 mt-2 font-semibold text-[18px] text-foreground">
                  No active goal yet.
                </h2>
                <p className="m-0 mt-1.5 leading-relaxed max-w-[46ch] text-[13px] text-muted-foreground">
                  Create one to preserve an objective across bounded Agent runs.
                </p>
              </section>
            ) : (
              <>
                <div className="cw-history-title gap-3 flex items-center justify-between">
                  <h2 className="m-0 font-semibold text-[14px] text-foreground">
                    Saved goals
                  </h2>
                </div>
                <div className="cw-history">
                  <ul className={cwHistoryListClass}>
                    {goals.map((goal) => (
                      <li
                        className="border-b border-border last:border-b-0"
                        key={goal.id}
                      >
                        <Button
                          className={cwHistoryItemBtnClass}
                          type="button"
                          aria-pressed={goal.id === selected}
                          onClick={() => setSelected(goal.id)}
                        >
                          <div className="min-w-0 gap-0.5 grid">
                            <strong className="truncate text-[13px] text-foreground">
                              {goal.objective}
                            </strong>
                            <small className="text-[11px] text-muted-foreground">
                              Revision {goal.revision} · {goal.state} ·{" "}
                              {goal.run_links.length} linked run
                              {goal.run_links.length === 1 ? "" : "s"}
                            </small>
                          </div>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
                {current && (
                  <article className={`${cwAgentRunClass} gap-3 grid`}>
                    <span className={cwEyebrowClass}>
                      Revision {current.revision}
                    </span>
                    <h2 className="m-0 font-semibold text-[16px] text-foreground">
                      {current.objective}
                    </h2>
                    <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                      <span>{current.state}</span>
                      <span>{current.timezone}</span>
                      <span>{current.budget.max_runs} max runs</span>
                      {current.deadline_at && (
                        <span>
                          Due {new Date(current.deadline_at).toLocaleString()}
                        </span>
                      )}
                    </div>
                    {current.authorized_resources.some(
                      (resource) => resource.kind === "document",
                    ) && (
                      <p className={cwFineprintClass}>
                        Authorized sources:{" "}
                        {current.authorized_resources
                          .filter((resource) => resource.kind === "document")
                          .map(
                            (resource) =>
                              documents.find(
                                (doc) => doc.id === resource.reference,
                              )?.filename ?? resource.reference,
                          )
                          .join(", ")}
                      </p>
                    )}
                    {current.success_criteria.length > 0 && (
                      <>
                        <strong className="text-[12px] text-foreground">
                          Success criteria
                        </strong>
                        <ul className="m-0 gap-1 pl-5 grid text-[12px] text-muted-foreground">
                          {current.success_criteria.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    )}
                    <div className="cw-proposal-controls">
                      <div className="gap-2.5 flex flex-wrap items-center">
                        <Button
                          type="button"
                          className={cwPrimaryCompactClass}
                          disabled={Boolean(busy) || current.state !== "active"}
                          onClick={runNow}
                        >
                          {busy === "run"
                            ? "Starting…"
                            : "Run bounded work now"}
                        </Button>
                        <Button
                          type="button"
                          className={cwSecondaryBtnClass}
                          disabled={
                            Boolean(busy) ||
                            ["cancelled", "archived"].includes(current.state)
                          }
                          onClick={reviseObjective}
                        >
                          Revise
                        </Button>
                        {current.state === "active" && (
                          <Button
                            type="button"
                            className={cwSecondaryBtnClass}
                            disabled={Boolean(busy)}
                            onClick={() => transition("pause")}
                          >
                            Pause
                          </Button>
                        )}
                        {current.state === "paused" && (
                          <Button
                            type="button"
                            className={cwSecondaryBtnClass}
                            disabled={Boolean(busy)}
                            onClick={() => transition("resume")}
                          >
                            Resume
                          </Button>
                        )}
                        {!["cancelled", "completed", "archived"].includes(
                          current.state,
                        ) && (
                          <Button
                            type="button"
                            className={cwTextBtnClass}
                            disabled={Boolean(busy)}
                            onClick={() => transition("cancel")}
                          >
                            Cancel goal
                          </Button>
                        )}
                      </div>
                    </div>
                    {current.run_links.length > 0 && (
                      <div className="cw-proposals gap-1.5 pt-3 grid border-t border-border">
                        <h3 className="m-0 font-semibold text-[13px] text-foreground">
                          Bounded run history
                        </h3>
                        {current.run_links.map((run) => (
                          <p
                            className="m-0 text-[12px] text-muted-foreground"
                            key={run.run_id}
                          >
                            <code className="rounded px-1.5 py-0.5 bg-muted font-mono text-[11px]">
                              {run.run_id.slice(0, 8)}
                            </code>{" "}
                            · goal revision {run.goal_revision} · {run.state}
                          </p>
                        ))}
                      </div>
                    )}
                  </article>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
