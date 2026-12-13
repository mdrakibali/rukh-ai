import type { FormEvent, RefObject } from "react";
import type { ConversationActivityRecord, ConversationMessageRecord, ConversationRecord, CoworkerClient } from "@rukh/coworker-client";
import ConversationRunStatus from "../../ConversationRunStatus";

export function FlyTaskThread({
  client, activeConversation, activity, messages, activeName, hasSource,
  assistantPrompt, agentComposerRef, setAssistantPrompt, submitAssistant, busy, conversationError,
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
  const activityByMessage = new Map(activity.map(item => [item.message_id, item]));
  return <section className="rukh-fly-v2-agent" aria-label="AI coding agent">
        <header className="rukh-fly-v2-agent-header">
          <span className="rukh-fly-v2-agent-mark" aria-hidden="true">✦</span>
          <div><strong>Rukh Agent</strong><small>{activeConversation?.title ?? "Coding task workspace"}</small></div>
          <span className={"rukh-fly-v2-agent-state" + (busy === "review" ? " is-working" : "")}>{busy === "review" ? "Working" : activeConversation ? "Task" : "Ready"}</span>
        </header>

        <div className="rukh-fly-v2-thread" aria-live="polite">
          {messages.length === 0 ? <div className="rukh-fly-v2-empty">
            <span>RUKH AI / FLY</span>
            <h2>What are we building?</h2>
            <p>Describe a feature, investigate a bug, or ask Rukh to review your code. Your task and Agent progress stay together in this workspace.</p>
            <div className="rukh-fly-v2-quick-prompts" aria-label="Suggested coding tasks">
              <button type="button" onClick={() => { setAssistantPrompt("Review this file for bugs, security issues and missing tests."); agentComposerRef.current?.focus(); }}>Ask Rukh to review this file</button>
              <button type="button" onClick={() => { setAssistantPrompt("Explain this code step by step, including its inputs, outputs and edge cases."); agentComposerRef.current?.focus(); }}>Explain this code</button>
              <button type="button" onClick={() => { setAssistantPrompt("Suggest a maintainable refactor and provide a proposed unified diff."); agentComposerRef.current?.focus(); }}>Plan a refactor</button>
            </div>
            <div className="rukh-fly-v2-context-card">
              <span>ACTIVE SOURCE</span><strong>{activeName ?? "No active file"}</strong>
              <small>The active source file is saved as a private snapshot and attached when you start a task.</small>
            </div>
          </div> : <ol className="rukh-fly-v2-message-list" aria-label="Fly task conversation">
            {messages.map(item => {
              const progress = activityByMessage.get(item.id);
              const linkedRun = item.resource_links.find(link => link.resource_type === "agent_run");
              const runId = linkedRun?.resource_id ?? progress?.run_id;
              return <li key={item.id}>
                <article className="rukh-fly-v2-user-message">
                  <header><strong>You</strong><time dateTime={item.created_at}>{new Date(item.created_at).toLocaleString()}</time></header>
                  <p dir="auto">{item.text}</p>
                  {item.selected_sources.length > 0 && <small className="rukh-fly-v2-attachment-note">{item.selected_sources.length} private source snapshot(s) attached</small>}
                </article>
                {runId ? <ConversationRunStatus client={client} runId={runId} eager /> :
                  progress ? <div className="rukh-fly-v2-run-pending" role="status"><strong>Agent {progress.state.replace(/_/g, " ")}</strong><span>{progress.detail}</span></div> : null}
              </li>;
            })}
          </ol>}
          {conversationError && <p className="rukh-fly-v2-inline-error" role="alert">{conversationError}</p>}
        </div>

        <form className="rukh-fly-v2-composer" onSubmit={submitAssistant}>
          <label htmlFor="rukh-fly-agent-prompt">Ask Rukh about this code</label>
          <textarea ref={agentComposerRef} id="rukh-fly-agent-prompt" aria-label="Ask Rukh about this code" rows={3} maxLength={12000} value={assistantPrompt} onChange={event => setAssistantPrompt(event.target.value)} onKeyDown={event => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
              event.preventDefault();
              if (!busy && assistantPrompt.trim()) event.currentTarget.form?.requestSubmit();
            }
          }} placeholder="Describe the feature, bug or code review you need…" disabled={Boolean(busy)} />
          <div className="rukh-fly-v2-composer-footer">
            <small><span aria-hidden="true">↳</span> {activeName ?? "No active source"} will be attached</small>
            <button type="submit" disabled={Boolean(busy) || !hasSource || !assistantPrompt.trim()}>{busy === "review" ? "Starting task…" : "Start task"}</button>
          </div>
        </form>
      </section>
}
