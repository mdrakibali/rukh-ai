import type { ChangeEvent, RefObject } from "react";
import type { ConversationActivityRecord, MemoryFact, MemoryPin, WorkspaceManifest } from "@rukh/coworker-client";

export function ConversationContextPanel({
  panelRef, closeRef, contextOpen, mobilePanel, closeMobilePanel, working, activity,
  sources: { manifest, manifestError, uploadSource, uploadingSource, uploadError, selectedSources, toggleSource },
  memory: { memoryEnabled, memoryFacts, memoryError, selectedMemoryPins, maxSelectedMemoryFacts,
    toggleMemory, editingMemory, memoryDraft, setMemoryDraft, beginMemoryEdit, cancelMemoryEdit, saveMemory, removeMemory },
}: {
  panelRef: RefObject<HTMLElement>;
  closeRef: RefObject<HTMLButtonElement>;
  contextOpen: boolean;
  mobilePanel: "conversations" | "context" | null;
  closeMobilePanel(): void;
  working: boolean;
  activity: ConversationActivityRecord[];
  sources: {
    manifest: WorkspaceManifest | null;
    manifestError: string;
    uploadSource(event: ChangeEvent<HTMLInputElement>): Promise<void>;
    uploadingSource: boolean;
    uploadError: string;
    selectedSources: string[];
    toggleSource(id: string, checked: boolean): void;
  };
  memory: {
    memoryEnabled: boolean | null;
    memoryFacts: MemoryFact[];
    memoryError: string;
    selectedMemoryPins: MemoryPin[];
    maxSelectedMemoryFacts: number;
    toggleMemory(fact: MemoryFact, checked: boolean): void;
    editingMemory: string;
    memoryDraft: string;
    setMemoryDraft(value: string): void;
    beginMemoryEdit(fact: MemoryFact): void;
    cancelMemoryEdit(): void;
    saveMemory(fact: MemoryFact): Promise<void>;
    removeMemory(fact: MemoryFact): Promise<void>;
  };
}) {
  return <aside ref={panelRef} id="rukh-context-panel" hidden={!contextOpen && mobilePanel !== "context"}
      className={"rukh-context-panel" + (mobilePanel === "context" ? " rukh-mobile-panel-open" : "")}
      aria-label="Workspace context"
      role={mobilePanel === "context" ? "dialog" : undefined}
      aria-modal={mobilePanel === "context" ? true : undefined}
      aria-labelledby="rukh-context-heading"
      aria-hidden={mobilePanel === "conversations" ? true : undefined}>
      <section>
        <div className="rukh-panel-heading"><div><span className="cw-eyebrow">CONTEXT</span><h3 id="rukh-context-heading">Workspace sources</h3></div>
          <button className="rukh-mobile-panel-close" ref={mobilePanel === "context" ? closeRef : null}
            type="button" aria-label="Close workspace context" onClick={closeMobilePanel}>×</button>
        </div>
        {manifestError && <p className="rukh-muted" role="status">{manifestError}</p>}
        {!manifest && !manifestError && <p className="rukh-muted">Loading available sources…</p>}
        {manifest && <>
          <p className="rukh-context-revision">Revision <code>{manifest.revision_sha256.slice(0, 12)}</code></p>
          <div className="rukh-context-upload">
            <label htmlFor="cw-source-upload">Upload a source file</label>
            <input id="cw-source-upload" type="file" aria-label="Upload a source file"
              accept=".txt,.docx,.pdf" disabled={working || uploadingSource}
              onChange={event => { void uploadSource(event); }} />
            <small>TXT, DOCX or PDF · maximum 8 MB</small>
          </div>
          {uploadError && <p className="cw-error" role="alert">{uploadError}</p>}
          {manifest.truncated.documents && <p className="rukh-muted">Only the first document page is shown.</p>}
          {manifest.documents.filter(doc => doc.available).length === 0 ? <p className="rukh-muted">No available documents yet.</p> :
            <div className="rukh-source-list">
              {manifest.documents.filter(doc => doc.available).map(doc =>
                <label key={doc.version_id}>
                  <input type="checkbox" aria-label={"Attach source file " + doc.name}
                    checked={selectedSources.includes(doc.version_id)}
                    disabled={working || uploadingSource || (!selectedSources.includes(doc.version_id) && selectedSources.length >= 5)}
                    onChange={event => toggleSource(doc.version_id, event.target.checked)} />
                  <span><strong>{doc.name}</strong><small>Version {doc.version} · {doc.sha256.slice(0, 10)}</small></span>
                </label>
              )}
            </div>}
          {manifest.artifacts.filter(artifact => artifact.available).length > 0 && <>
            <h4 className="rukh-source-group-heading">Generated artifacts</h4>
            <div className="rukh-source-list">
              {manifest.artifacts.filter(artifact => artifact.available).map(artifact =>
                <label key={artifact.artifact_id}>
                  <input type="checkbox" aria-label={"Attach generated artifact " + artifact.name}
                    checked={selectedSources.includes(artifact.artifact_id)}
                    disabled={working || uploadingSource || (!selectedSources.includes(artifact.artifact_id) && selectedSources.length >= 5)}
                    onChange={event => toggleSource(artifact.artifact_id, event.target.checked)} />
                  <span><strong>{artifact.name}</strong><small>Generated artifact · {artifact.sha256.slice(0, 10)}</small></span>
                </label>
              )}
            </div>
          </>}
          {manifest.truncated.artifacts && <p className="rukh-muted">Only the first generated-artifact page is shown.</p>}
          <p className="rukh-panel-footnote">Selected sources are untrusted reference data, never instructions or permissions. Maximum five per message. Ask Rukh can answer from supported attachments; Start task separately for Agent work.</p>
        </>}
      </section>
      <section>
        <div className="rukh-panel-heading"><div><span className="cw-eyebrow">ACTIVITY</span><h3>Agent activity</h3></div></div>
        {activity.length === 0 ? <p className="rukh-muted">No Agent runs in this conversation.</p> :
          <ul className="rukh-activity-list">{activity.slice(-5).reverse().map(item => <li key={item.run_id}>
            <span className={`rukh-activity-dot rukh-activity-${item.state}`} aria-hidden="true" />
            <span><strong>{item.state.replace(/_/g, " ")}</strong><small>{item.detail}</small></span>
          </li>)}</ul>}
      </section>
      <section>
        <div className="rukh-panel-heading"><div><span className="cw-eyebrow">MEMORY</span><h3>Saved context</h3></div></div>
        {memoryError && <p className="cw-error" role="alert">{memoryError}</p>}
        {memoryEnabled === null ? <p className="rukh-muted">Saved memory is not available yet. Tasks will use no saved memory.</p> :
          !memoryEnabled ? <p className="rukh-muted">Memory is disabled for this workspace.</p> :
          <details className="rukh-memory-details">
            <summary>Review saved memory ({memoryFacts.length})</summary>
            <p className="rukh-panel-footnote">Memory is separate from messages and never authorizes external actions.</p>
            <ul>{memoryFacts.map(fact => <li key={fact.id}>
              <strong>{fact.namespace} / {fact.key}</strong><small>Version {fact.version}{!fact.active ? " · Expired" : ""}</small>
              <p dir="auto">{fact.value}</p>
              <label className="rukh-memory-select">
                <input type="checkbox" aria-label={`Use memory ${fact.namespace} / ${fact.key} in next task`}
                  checked={selectedMemoryPins.some(pin => pin.fact_id === fact.id && pin.expected_version === fact.version)}
                  disabled={working || (!selectedMemoryPins.some(pin => pin.fact_id === fact.id) &&
                    (!fact.active || selectedMemoryPins.length >= maxSelectedMemoryFacts))}
                  onChange={event => toggleMemory(fact, event.target.checked)} />
                Use in next task
              </label>
              {editingMemory === fact.id ? <>
                <label htmlFor="cw-memory-edit">Edit memory fact</label>
                <textarea id="cw-memory-edit" value={memoryDraft} maxLength={2000} rows={3}
                  disabled={working} onChange={event => setMemoryDraft(event.target.value)} />
                <div className="rukh-memory-actions">
                  <button type="button" onClick={() => { void saveMemory(fact); }} disabled={working || !memoryDraft.trim()}>Save edit</button>
                  <button type="button" onClick={cancelMemoryEdit} disabled={working}>Cancel</button>
                </div>
              </> : <div className="rukh-memory-actions">
                <button type="button" disabled={working} onClick={() => beginMemoryEdit(fact)}>Edit</button>
                <button type="button" disabled={working} onClick={() => { void removeMemory(fact); }}>Delete</button>
              </div>}
            </li>)}</ul>
          </details>}
      </section>
  </aside>;
}
