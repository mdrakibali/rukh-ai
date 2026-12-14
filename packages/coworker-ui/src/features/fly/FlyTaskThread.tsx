import type { FormEvent, RefObject } from "react";
import type {
  ConversationActivityRecord,
  ConversationMessageRecord,
  ConversationRecord,
  CoworkerClient,
} from "@rukh/coworker-client";
import ConversationRunStatus from "../../ConversationRunStatus";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwPrimaryCompactClass,
  cwTextareaClass,
} from "../../uiClasses";
export function FlyTaskThread({
  client,
  activeConversation,
  activity,
  messages,
  activeName,
  hasSource,
  assistantPrompt,
  agentComposerRef,
  setAssistantPrompt,
  submitAssistant,
  busy,
  conversationError,
}: {
  client: CoworkerClient;
  activeConversation?: ConversationRecord;
  activity: ConversationActivityRecord[];
  messages: ConversationMessageRecord[];
  activeName?: string;
  hasSource: boolean;
  assistantPrompt: string;
  agentComposerRef: RefObject<HTMLTextAreaElement>;
  setAssistantPrompt(prompt: string): void;
  submitAssistant(event: FormEvent<HTMLFormElement>): void;
  busy: string;
  conversationError: string;
}) {
  const activityByMessage = new Map(
    activity.map((item) => [item.message_id, item]),
  );
  return (
    <section
      className="rukh-fly-v2-agent min-w-0 flex min-h-[380px] flex-col border-r border-border bg-card max-[1180px]:border-r-0 max-[1180px]:border-b"
      aria-label="AI coding agent"
    >
      <header className="rukh-fly-v2-agent-header gap-2.5 px-4 py-2.5 flex items-center border-b border-border">
        <span
          className="rukh-fly-v2-agent-mark size-7 inline-flex shrink-0 items-center justify-center rounded-lg bg-primary-soft text-[13px] text-primary"
          aria-hidden="true"
        >
          ✦
        </span>
        <div className="min-w-0 flex-1">
          <strong className="block truncate text-[13px] text-foreground">
            Rukh Agent
          </strong>
          <small className="block truncate text-[11px] text-muted-foreground">
            {activeConversation?.title ?? "Coding task workspace"}
          </small>
        </div>
        <span
          className={`rukh-fly-v2-agent-state px-2 py-0.5 font-semibold rounded-md text-[10px] ${busy === "review" ? "is-working bg-warning-soft text-warning" : "bg-primary-soft text-primary"}`}
        >
          {busy === "review"
            ? "Working"
            : activeConversation
              ? "Task"
              : "Ready"}
        </span>
      </header>

      <div
        className="rukh-fly-v2-thread p-4 flex-1 overflow-y-auto"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <div className="rukh-fly-v2-empty gap-3 rounded-2xl p-5 grid border border-border bg-surface-raised">
            <span className="font-bold text-[10px] tracking-[0.14em] text-primary uppercase">
              RUKH AI / FLY
            </span>
            <h2 className="m-0 font-semibold font-display text-[20px] text-foreground">
              What are we building?
            </h2>
            <p className="m-0 leading-relaxed text-[13px] text-muted-foreground">
              Describe a feature, investigate a bug, or ask Rukh to review your
              code. Your task and Agent progress stay together in this
              workspace.
            </p>
            <div
              className="rukh-fly-v2-quick-prompts gap-2 flex flex-wrap"
              aria-label="Suggested coding tasks"
            >
              <Button
                className="px-2.5 py-1.5 font-medium cursor-pointer rounded-lg border border-border bg-card text-[11px] text-foreground hover:bg-muted"
                type="button"
                onClick={() => {
                  setAssistantPrompt(
                    "Review this file for bugs, security issues and missing tests.",
                  );
                  agentComposerRef.current?.focus();
                }}
              >
                Ask Rukh to review this file
              </Button>
              <Button
                className="px-2.5 py-1.5 font-medium cursor-pointer rounded-lg border border-border bg-card text-[11px] text-foreground hover:bg-muted"
                type="button"
                onClick={() => {
                  setAssistantPrompt(
                    "Explain this code step by step, including its inputs, outputs and edge cases.",
                  );
                  agentComposerRef.current?.focus();
                }}
              >
                Explain this code
              </Button>
              <Button
                className="px-2.5 py-1.5 font-medium cursor-pointer rounded-lg border border-border bg-card text-[11px] text-foreground hover:bg-muted"
                type="button"
                onClick={() => {
                  setAssistantPrompt(
                    "Suggest a maintainable refactor and provide a proposed unified diff.",
                  );
                  agentComposerRef.current?.focus();
                }}
              >
                Plan a refactor
              </Button>
            </div>
            <div className="rukh-fly-v2-context-card gap-1 p-3 grid rounded-xl border border-border bg-card">
              <span className="font-bold text-[9px] tracking-[0.12em] text-primary uppercase">
                ACTIVE SOURCE
              </span>
              <strong className="text-[13px] text-foreground">
                {activeName ?? "No active file"}
              </strong>
              <small className="text-[11px] text-muted-foreground">
                The active source file is saved as a private snapshot and
                attached when you start a task.
              </small>
            </div>
          </div>
        ) : (
          <ol
            className="rukh-fly-v2-message-list m-0 gap-3 p-0 grid list-none"
            aria-label="Fly task conversation"
          >
            {messages.map((item) => {
              const progress = activityByMessage.get(item.id);
              const linkedRun = item.resource_links.find(
                (link) => link.resource_type === "agent_run",
              );
              const runId = linkedRun?.resource_id ?? progress?.run_id;
              return (
                <li className="gap-2.5 grid" key={item.id}>
                  <article className="rukh-fly-v2-user-message gap-1.5 p-3 grid rounded-xl border border-border bg-surface-raised">
                    <header className="gap-2 flex items-center justify-between text-[11px]">
                      <strong>You</strong>
                      <time
                        className="text-muted-foreground"
                        dateTime={item.created_at}
                      >
                        {new Date(item.created_at).toLocaleString()}
                      </time>
                    </header>
                    <p
                      className="m-0 leading-relaxed text-[13px] whitespace-pre-wrap text-foreground"
                      dir="auto"
                    >
                      {item.text}
                    </p>
                    {item.selected_sources.length > 0 && (
                      <small className="rukh-fly-v2-attachment-note text-[11px] text-muted-foreground">
                        {item.selected_sources.length} private source
                        snapshot(s) attached
                      </small>
                    )}
                  </article>
                  {runId ? (
                    <ConversationRunStatus
                      client={client}
                      runId={runId}
                      eager
                    />
                  ) : progress ? (
                    <div
                      className="rukh-fly-v2-run-pending gap-2 px-3 py-2 flex items-center rounded-lg border border-border bg-surface-raised text-[12px]"
                      role="status"
                    >
                      <strong>Agent {progress.state.replace(/_/g, " ")}</strong>
                      <span className="text-muted-foreground">
                        {progress.detail}
                      </span>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        )}
        {conversationError && (
          <p
            className={`${cwErrorClass} rukh-fly-v2-inline-error mt-3`}
            role="alert"
          >
            {conversationError}
          </p>
        )}
      </div>

      <form
        className="rukh-fly-v2-composer gap-2 p-3 grid border-t border-border bg-surface-raised"
        onSubmit={submitAssistant}
      >
        <label
          className="font-semibold text-[11px] text-foreground"
          htmlFor="rukh-fly-agent-prompt"
        >
          Ask Rukh about this code
        </label>
        <textarea
          className={cwTextareaClass}
          ref={agentComposerRef}
          id="rukh-fly-agent-prompt"
          aria-label="Ask Rukh about this code"
          rows={3}
          maxLength={12000}
          value={assistantPrompt}
          onChange={(event) => setAssistantPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing &&
              event.keyCode !== 229
            ) {
              event.preventDefault();
              if (!busy && assistantPrompt.trim())
                event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Describe the feature, bug or code review you need…"
          disabled={Boolean(busy)}
        />
        <div className="rukh-fly-v2-composer-footer gap-2 flex flex-wrap items-center justify-between">
          <small className="text-[11px] text-muted-foreground">
            <span aria-hidden="true">↳</span> {activeName ?? "No active source"}{" "}
            will be attached
          </small>
          <Button
            className={cwPrimaryCompactClass}
            type="submit"
            disabled={Boolean(busy) || !hasSource || !assistantPrompt.trim()}
          >
            {busy === "review" ? "Starting task…" : "Start task"}
          </Button>
        </div>
      </form>
    </section>
  );
}
