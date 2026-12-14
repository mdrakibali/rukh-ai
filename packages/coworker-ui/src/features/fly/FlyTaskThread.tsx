import type { FormEvent, RefObject } from "react";
import type { ConversationActivityRecord, ConversationMessageRecord, ConversationRecord, CoworkerClient } from "@rukh/coworker-client";
import ConversationRunStatus from "../../ConversationRunStatus";
import { cwErrorClass, cwPrimaryCompactClass, cwTextareaClass } from "../../uiClasses";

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
  return <section className="rukh-fly-v2-agent flex min-h-[380px] min-w-0 flex-col border-r border-border bg-card max-[1180px]:border-r-0 max-[1180px]:border-b" aria-label="AI coding agent">
    <header className="rukh-fly-v2-agent-header flex items-center gap-2.5 border-b border-border px-4 py-2.5">
      <span className="rukh-fly-v2-agent-mark inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-[13px] text-primary" aria-hidden="true">✦</span>
      <div className="min-w-0 flex-1"><strong className="block truncate text-[13px] text-foreground">Rukh Agent</strong><small className="block truncate text-[11px] text-muted-foreground">{activeConversation?.title ?? "Coding task workspace"}</small></div>
      <span className={`rukh-fly-v2-agent-state rounded-md px-2 py-0.5 text-[10px] font-semibold ${busy === "review" ? "is-working bg-warning-soft text-warning" : "bg-primary-soft text-primary"}`}>{busy === "review" ? "Working" : activeConversation ? "Task" : "Ready"}</span>
    </header>

    <div className="rukh-fly-v2-thread flex-1 overflow-y-auto p-4" aria-live="polite">
      {messages.length === 0 ? <div className="rukh-fly-v2-empty grid gap-3 rounded-2xl border border-border bg-surface-raised p-5">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">RUKH AI / FLY</span>
        <h2 className="m-0 font-display text-[20px] font-semibold text-foreground">What are we building?</h2>
        <p className="m-0 text-[13px] leading-relaxed text-muted-foreground">Describe a feature, investigate a bug, or ask Rukh to review your code. Your task and Agent progress stay together in this workspace.</p>
        <div className="rukh-fly-v2-quick-prompts flex flex-wrap gap-2" aria-label="Suggested coding tasks">
          <button className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground cursor-pointer hover:bg-muted" type="button" onClick={() => { setAssistantPrompt("Review this file for bugs, security issues and missing tests."); agentComposerRef.current?.focus(); }}>Ask Rukh to review this file</button>
          <button className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground cursor-pointer hover:bg-muted" type="button" onClick={() => { setAssistantPrompt("Explain this code step by step, including its inputs, outputs and edge cases."); agentComposerRef.current?.focus(); }}>Explain this code</button>
          <button className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground cursor-pointer hover:bg-muted" type="button" onClick={() => { setAssistantPrompt("Suggest a maintainable refactor and provide a proposed unified diff."); agentComposerRef.current?.focus(); }}>Plan a refactor</button>
        </div>
        <div className="rukh-fly-v2-context-card grid gap-1 rounded-xl border border-border bg-card p-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-primary">ACTIVE SOURCE</span><strong className="text-[13px] text-foreground">{activeName ?? "No active file"}</strong>
          <small className="text-[11px] text-muted-foreground">The active source file is saved as a private snapshot and attached when you start a task.</small>
        </div>
      </div> : <ol className="rukh-fly-v2-message-list m-0 grid list-none gap-3 p-0" aria-label="Fly task conversation">
        {messages.map(item => {
          const progress = activityByMessage.get(item.id);
          const linkedRun = item.resource_links.find(link => link.resource_type === "agent_run");
          const runId = linkedRun?.resource_id ?? progress?.run_id;
          return <li className="grid gap-2.5" key={item.id}>
            <article className="rukh-fly-v2-user-message grid gap-1.5 rounded-xl border border-border bg-surface-raised p-3">
              <header className="flex items-center justify-between gap-2 text-[11px]"><strong>You</strong><time className="text-muted-foreground" dateTime={item.created_at}>{new Date(item.created_at).toLocaleString()}</time></header>
              <p className="m-0 whitespace-pre-wrap text-[13px] leading-relaxed text-foreground" dir="auto">{item.text}</p>
              {item.selected_sources.length > 0 && <small className="rukh-fly-v2-attachment-note text-[11px] text-muted-foreground">{item.selected_sources.length} private source snapshot(s) attached</small>}
            </article>
            {runId ? <ConversationRunStatus client={client} runId={runId} eager /> :
              progress ? <div className="rukh-fly-v2-run-pending flex items-center gap-2 rounded-lg border border-border bg-surface-raised px-3 py-2 text-[12px]" role="status"><strong>Agent {progress.state.replace(/_/g, " ")}</strong><span className="text-muted-foreground">{progress.detail}</span></div> : null}
          </li>;
        })}
      </ol>}
      {conversationError && <p className={`${cwErrorClass} rukh-fly-v2-inline-error mt-3`} role="alert">{conversationError}</p>}
    </div>

    <form className="rukh-fly-v2-composer grid gap-2 border-t border-border bg-surface-raised p-3" onSubmit={submitAssistant}>
      <label className="text-[11px] font-semibold text-foreground" htmlFor="rukh-fly-agent-prompt">Ask Rukh about this code</label>
      <textarea className={cwTextareaClass} ref={agentComposerRef} id="rukh-fly-agent-prompt" aria-label="Ask Rukh about this code" rows={3} maxLength={12000} value={assistantPrompt} onChange={event => setAssistantPrompt(event.target.value)} onKeyDown={event => {
        if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
          event.preventDefault();
          if (!busy && assistantPrompt.trim()) event.currentTarget.form?.requestSubmit();
        }
      }} placeholder="Describe the feature, bug or code review you need…" disabled={Boolean(busy)} />
      <div className="rukh-fly-v2-composer-footer flex flex-wrap items-center justify-between gap-2">
        <small className="text-[11px] text-muted-foreground"><span aria-hidden="true">↳</span> {activeName ?? "No active source"} will be attached</small>
        <button className={cwPrimaryCompactClass} type="submit" disabled={Boolean(busy) || !hasSource || !assistantPrompt.trim()}>{busy === "review" ? "Starting task…" : "Start task"}</button>
      </div>
    </form>
  </section>;
}
