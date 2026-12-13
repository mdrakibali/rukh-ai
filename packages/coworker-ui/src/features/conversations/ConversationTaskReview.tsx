import type { ConversationMessageRecord, MemoryFact, MemoryPin, TaskBrief, WorkspaceManifest } from "@rukh/coworker-client";
import { sourceLabel } from "./conversationSources";

export function ConversationTaskMemoryPreview({ selectedMemoryPins, memoryFacts, maxSelectedMemoryFacts, memorySelectionValid }: {
  selectedMemoryPins: MemoryPin[];
  memoryFacts: MemoryFact[];
  maxSelectedMemoryFacts: number;
  memorySelectionValid: boolean;
}) {
  return <section className="rukh-task-memory-preview" aria-label="Task preview">
    <strong>Task preview · selected memories</strong>
    {selectedMemoryPins.length === 0 ? <p className="rukh-muted">No saved memory selected. This task will not use other saved facts.</p> :
      <ul aria-label="Selected task memories">
        {selectedMemoryPins.map(pin => {
          const fact = memoryFacts.find(value => value.id === pin.fact_id && value.version === pin.expected_version && value.active);
          return <li key={pin.fact_id}>
            {fact ? <><strong>{fact.namespace} / {fact.key} · version {pin.expected_version}</strong>
              <p dir="auto">{fact.value}</p></> : <strong>Memory unavailable or version changed · reselect version {pin.expected_version}</strong>}
            <small className="rukh-memory-fact-id">Fact ID: <code>{pin.fact_id}</code></small>
          </li>;
        })}
      </ul>}
    {!memorySelectionValid && <p role="alert">Selected memories changed or exceed the current limit. Review and reselect them before starting.</p>}
    <small>{selectedMemoryPins.length} of {maxSelectedMemoryFacts} selected. Only selected fact IDs and versions are admitted; saved facts can be edited or deleted below.</small>
  </section>;
}

export function ConversationTaskBrief({
  item, briefQuestion, briefDraft, memoryEnabled, reviewedDigest, memorySelectionValid, messages, manifest,
  working, editBrief, onSubmit,
}: {
  item: ConversationMessageRecord;
  briefQuestion: string;
  briefDraft: TaskBrief | null;
  memoryEnabled: boolean | null;
  reviewedDigest: string | null;
  memorySelectionValid: boolean;
  messages: ConversationMessageRecord[];
  manifest: WorkspaceManifest | null;
  working: boolean;
  editBrief(patch: Partial<TaskBrief>): void;
  onSubmit(): void;
}) {
  return <section className="rukh-task-brief-review" aria-label="Review task brief">
    <h3>Review task before starting</h3>
    {briefQuestion && <p role="status">{briefQuestion} Reply in the conversation to clarify.</p>}
    {memoryEnabled === null && <p className="rukh-muted" role="status">Saved memory is not available yet. This task will use no saved memory.</p>}
    {briefDraft && <form className="rukh-steer-form" onSubmit={event => {
      event.preventDefault();
      onSubmit();
    }}>
      <label>Task objective
        <textarea value={briefDraft.objective} maxLength={4000} rows={3} disabled={working}
          onChange={event => editBrief({ objective: event.target.value })} />
      </label>
      <label>Constraints (one per line)
        <textarea aria-label="Task constraints" value={briefDraft.constraints.join("\n")} rows={3} disabled={working}
          onChange={event => editBrief({ constraints: event.target.value.split("\n").map(v => v.trim()).filter(Boolean) })} />
      </label>
      <label>Deliverables (one per line)
        <textarea aria-label="Task deliverables" value={briefDraft.deliverables.join("\n")} rows={3} disabled={working}
          onChange={event => editBrief({ deliverables: event.target.value.split("\n").map(v => v.trim()).filter(Boolean) })} />
      </label>
      <label>Output language
        <input aria-label="Task output language" value={briefDraft.output_language} maxLength={35}
          disabled={working} onChange={event => editBrief({ output_language: event.target.value })} />
      </label>
      {Array.from(new Map(messages.flatMap(message => message.selected_sources)
        .filter(source => typeof source.resource_id === "string")
        .map(source => [String(source.resource_id), source])).values()).map(source => {
        const sourceId = String(source.resource_id);
        return <label key={sourceId}>
          <input type="checkbox" checked={briefDraft.source_ids.includes(sourceId)} disabled={working ||
              (!briefDraft.source_ids.includes(sourceId) && briefDraft.source_ids.length >= 5)}
            onChange={event => editBrief({ source_ids: event.target.checked
              ? [...briefDraft.source_ids, sourceId] : briefDraft.source_ids.filter(id => id !== sourceId) })} />
          {sourceLabel(source, manifest)}
        </label>;
      })}
      {briefDraft.relevant_message_ids != null && <>
        <small>Referenced conversation messages ({briefDraft.relevant_message_ids.length} of 12). The originating message is always bound to this review.</small>
        {messages.filter(message => message.sequence <= item.sequence)
          .filter((message, index, all) => index >= all.length - 12 || briefDraft.relevant_message_ids?.includes(message.id))
          .map(message => {
            const ids = briefDraft.relevant_message_ids ?? [];
            const checked = ids.includes(message.id);
            return <label key={message.id}>
              <input type="checkbox" aria-label={`Use message ${message.sequence} in task brief`}
                checked={checked} disabled={working || (!checked && ids.length >= 12)}
                onChange={event => editBrief({ relevant_message_ids: event.target.checked
                  ? [...ids, message.id] : ids.filter(id => id !== message.id) })} />
              <span dir="auto">Message {message.sequence}: {message.text.slice(0, 120)}</span>
            </label>;
          })}
      </>}
      {reviewedDigest && <p role="status">Validated preview: {reviewedDigest.slice(0, 12)}…</p>}
      <small>Edits invalidate the preview. Sources are untrusted data; this does not approve external actions.</small>
      <button type="submit" disabled={working || !memorySelectionValid || !briefDraft.objective.trim() || briefDraft.deliverables.length === 0}>
        {reviewedDigest ? "Confirm and start reviewed task" : "Validate task preview"}
      </button>
    </form>}
  </section>;
}
