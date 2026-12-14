import type { ChangeEvent, RefObject } from "react";
import type {
  ConversationActivityRecord,
  MemoryFact,
  MemoryPin,
  WorkspaceManifest,
} from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwEyebrowClass,
  cwMutedClass,
  cwTextareaClass,
} from "../../uiClasses";
export function ConversationContextPanel({
  panelRef,
  closeRef,
  contextOpen,
  mobilePanel,
  closeMobilePanel,
  working,
  activity,
  sources: {
    manifest,
    manifestError,
    uploadSource,
    uploadingSource,
    uploadError,
    selectedSources,
    toggleSource,
  },
  memory: {
    memoryEnabled,
    memoryFacts,
    memoryError,
    selectedMemoryPins,
    maxSelectedMemoryFacts,
    toggleMemory,
    editingMemory,
    memoryDraft,
    setMemoryDraft,
    beginMemoryEdit,
    cancelMemoryEdit,
    saveMemory,
    removeMemory,
  },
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
  return (
    <aside
      ref={panelRef}
      id="rukh-context-panel"
      hidden={!contextOpen && mobilePanel !== "context"}
      className={
        "rukh-context-panel min-h-0 gap-3 px-4 max-[900px]:inset-y-0 max-[900px]:right-0 grid h-full w-auto content-start overflow-y-auto border-0 border-l border-border bg-muted py-[18px] motion-reduce:transition-none max-[900px]:fixed max-[900px]:z-[80] max-[900px]:h-dvh max-[900px]:w-[min(340px,90vw)] max-[900px]:rounded-l-[18px] max-[900px]:shadow-md max-[900px]:transition-all max-[900px]:duration-200 [&[hidden]]:hidden " +
        (mobilePanel === "context"
          ? "rukh-mobile-panel-open max-[900px]:translate-x-0 max-[900px]:visible"
          : "max-[900px]:invisible max-[900px]:translate-x-[105%]")
      }
      aria-label="Workspace context"
      role={mobilePanel === "context" ? "dialog" : undefined}
      aria-modal={mobilePanel === "context" ? true : undefined}
      aria-labelledby="rukh-context-heading"
      aria-hidden={mobilePanel === "conversations" ? true : undefined}
    >
      <section className="min-w-0 p-3.5 rounded-[15px] border border-border bg-card">
        <div className="mb-3.5 gap-2 flex items-center justify-between">
          <div>
            <span className={cwEyebrowClass}>CONTEXT</span>
            <h3
              id="rukh-context-heading"
              className="mt-1 mb-0 text-[14px] tracking-[-0.02em] text-foreground"
            >
              Workspace sources
            </h3>
          </div>
          <Button
            className="hidden min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card text-[18px] leading-none text-foreground max-[900px]:inline-flex"
            ref={mobilePanel === "context" ? closeRef : null}
            type="button"
            aria-label="Close workspace context"
            onClick={closeMobilePanel}
          >
            ×
          </Button>
        </div>
        {manifestError && (
          <p className={cwMutedClass} role="status">
            {manifestError}
          </p>
        )}
        {!manifest && !manifestError && (
          <p className={cwMutedClass}>Loading available sources…</p>
        )}
        {manifest && (
          <>
            <p className="mb-3 mt-0 text-[10px] text-muted-foreground">
              Revision <code>{manifest.revision_sha256.slice(0, 12)}</code>
            </p>
            <div className="rukh-context-upload my-3 p-3 max-[720px]:p-2.5 grid gap-[7px] rounded-xl border border-dashed border-border bg-surface-raised">
              <label
                className="font-semibold text-[12px] text-foreground"
                htmlFor="cw-source-upload"
              >
                Upload a source file
              </label>
              <input
                id="cw-source-upload"
                className="min-h-[44px] w-full text-[11px] text-foreground"
                type="file"
                aria-label="Upload a source file"
                accept=".txt,.docx,.pdf"
                disabled={working || uploadingSource}
                onChange={(event) => {
                  void uploadSource(event);
                }}
              />
              <small className="text-[10px] leading-[1.5] text-muted-foreground">
                TXT, DOCX or PDF · maximum 8 MB
              </small>
            </div>
            {uploadError && (
              <p className={cwErrorClass} role="alert">
                {uploadError}
              </p>
            )}
            {manifest.truncated.documents && (
              <p className={cwMutedClass}>
                Only the first document page is shown.
              </p>
            )}
            {manifest.documents.filter((doc) => doc.available).length === 0 ? (
              <p className={cwMutedClass}>No available documents yet.</p>
            ) : (
              <div className="gap-2.5 grid">
                {manifest.documents
                  .filter((doc) => doc.available)
                  .map((doc) => (
                    <label
                      className="gap-2 flex cursor-pointer items-start"
                      key={doc.version_id}
                    >
                      <input
                        className="mt-0.5 size-3.5 accent-primary"
                        type="checkbox"
                        aria-label={"Attach source file " + doc.name}
                        checked={selectedSources.includes(doc.version_id)}
                        disabled={
                          working ||
                          uploadingSource ||
                          (!selectedSources.includes(doc.version_id) &&
                            selectedSources.length >= 5)
                        }
                        onChange={(event) =>
                          toggleSource(doc.version_id, event.target.checked)
                        }
                      />
                      <span>
                        <strong className="block text-[11px] break-words text-foreground">
                          {doc.name}
                        </strong>
                        <small className="mt-1 block text-[10px] text-muted-foreground">
                          Version {doc.version} · {doc.sha256.slice(0, 10)}
                        </small>
                      </span>
                    </label>
                  ))}
              </div>
            )}
            {manifest.artifacts.filter((artifact) => artifact.available)
              .length > 0 && (
              <>
                <h4 className="mb-2 mt-3.5 text-[12px] text-foreground">
                  Generated artifacts
                </h4>
                <div className="gap-2.5 grid">
                  {manifest.artifacts
                    .filter((artifact) => artifact.available)
                    .map((artifact) => (
                      <label
                        className="gap-2 flex cursor-pointer items-start"
                        key={artifact.artifact_id}
                      >
                        <input
                          className="mt-0.5 size-3.5 accent-primary"
                          type="checkbox"
                          aria-label={
                            "Attach generated artifact " + artifact.name
                          }
                          checked={selectedSources.includes(
                            artifact.artifact_id,
                          )}
                          disabled={
                            working ||
                            uploadingSource ||
                            (!selectedSources.includes(artifact.artifact_id) &&
                              selectedSources.length >= 5)
                          }
                          onChange={(event) =>
                            toggleSource(
                              artifact.artifact_id,
                              event.target.checked,
                            )
                          }
                        />
                        <span>
                          <strong className="block text-[11px] break-words text-foreground">
                            {artifact.name}
                          </strong>
                          <small className="mt-1 block text-[10px] text-muted-foreground">
                            Generated artifact · {artifact.sha256.slice(0, 10)}
                          </small>
                        </span>
                      </label>
                    ))}
                </div>
              </>
            )}
            {manifest.truncated.artifacts && (
              <p className={cwMutedClass}>
                Only the first generated-artifact page is shown.
              </p>
            )}
            <p className="mt-3.5 mb-0 text-[10px] leading-[1.65] text-muted-foreground">
              Selected sources are untrusted reference data, never instructions
              or permissions. Maximum five per message. Ask Rukh can answer from
              supported attachments; Start task separately for Agent work.
            </p>
          </>
        )}
      </section>
      <section className="min-w-0 p-3.5 rounded-[15px] border border-border bg-card">
        <div className="mb-3.5 gap-2 flex items-center justify-between">
          <div>
            <span className={cwEyebrowClass}>ACTIVITY</span>
            <h3 className="mt-1 mb-0 text-[14px] tracking-[-0.02em] text-foreground">
              Agent activity
            </h3>
          </div>
        </div>
        {activity.length === 0 ? (
          <p className={cwMutedClass}>No Agent runs in this conversation.</p>
        ) : (
          <ul className="m-0 gap-2.5 p-0 grid list-none">
            {activity
              .slice(-5)
              .reverse()
              .map((item) => (
                <li className="gap-2 flex items-start" key={item.run_id}>
                  <span
                    className={`mt-1 size-[7px] shrink-0 rounded-full ${["running", "planning", "queued"].includes(item.state) ? "bg-warning" : item.state === "completed" ? "bg-success" : ["failed", "blocked"].includes(item.state) ? "bg-destructive" : "bg-subtle"}`}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block text-[10px] capitalize">
                      {item.state.replace(/_/g, " ")}
                    </strong>
                    <small className="mt-[3px] block text-[9px] leading-[1.5] text-muted-foreground">
                      {item.detail}
                    </small>
                  </span>
                </li>
              ))}
          </ul>
        )}
      </section>
      <section className="min-w-0 p-3.5 rounded-[15px] border border-border bg-card">
        <div className="mb-3.5 gap-2 flex items-center justify-between">
          <div>
            <span className={cwEyebrowClass}>MEMORY</span>
            <h3 className="mt-1 mb-0 text-[14px] tracking-[-0.02em] text-foreground">
              Saved context
            </h3>
          </div>
        </div>
        {memoryError && (
          <p className={cwErrorClass} role="alert">
            {memoryError}
          </p>
        )}
        {memoryEnabled === null ? (
          <p className={cwMutedClass}>
            Saved memory is not available yet. Tasks will use no saved memory.
          </p>
        ) : !memoryEnabled ? (
          <p className={cwMutedClass}>Memory is disabled for this workspace.</p>
        ) : (
          <details>
            <summary className="font-semibold cursor-pointer text-[11px] text-foreground">
              Review saved memory ({memoryFacts.length})
            </summary>
            <p className="mt-2.5 mb-0 text-[10px] leading-[1.65] text-muted-foreground">
              Memory is separate from messages and never authorizes external
              actions.
            </p>
            <ul className="m-0 mt-3 gap-2.5 p-0 grid list-none">
              {memoryFacts.map((fact) => (
                <li className="pt-2.5 border-t border-border" key={fact.id}>
                  <strong className="block text-[10px]">
                    {fact.namespace} / {fact.key}
                  </strong>
                  <small className="mt-1 block text-[9px] text-muted-foreground">
                    Version {fact.version}
                    {!fact.active ? " · Expired" : ""}
                  </small>
                  <p
                    className="my-1.5 text-[11px] leading-[1.6] break-words text-foreground"
                    dir="auto"
                  >
                    {fact.value}
                  </p>
                  <label className="gap-2 flex items-center text-[11px] text-foreground">
                    <input
                      type="checkbox"
                      aria-label={`Use memory ${fact.namespace} / ${fact.key} in next task`}
                      checked={selectedMemoryPins.some(
                        (pin) =>
                          pin.fact_id === fact.id &&
                          pin.expected_version === fact.version,
                      )}
                      disabled={
                        working ||
                        (!selectedMemoryPins.some(
                          (pin) => pin.fact_id === fact.id,
                        ) &&
                          (!fact.active ||
                            selectedMemoryPins.length >=
                              maxSelectedMemoryFacts))
                      }
                      onChange={(event) =>
                        toggleMemory(fact, event.target.checked)
                      }
                    />
                    Use in next task
                  </label>
                  {editingMemory === fact.id ? (
                    <>
                      <label
                        className="mt-2 font-semibold block text-[11px]"
                        htmlFor="cw-memory-edit"
                      >
                        Edit memory fact
                      </label>
                      <textarea
                        id="cw-memory-edit"
                        className={`${cwTextareaClass} mt-1 min-h-[60px] text-[12px]`}
                        value={memoryDraft}
                        maxLength={2000}
                        rows={3}
                        disabled={working}
                        onChange={(event) => setMemoryDraft(event.target.value)}
                      />
                      <div className="mt-2 gap-1.5 flex flex-wrap">
                        <Button
                          type="button"
                          className="cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary"
                          onClick={() => {
                            void saveMemory(fact);
                          }}
                          disabled={working || !memoryDraft.trim()}
                        >
                          Save edit
                        </Button>
                        <Button
                          type="button"
                          className="cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary"
                          onClick={cancelMemoryEdit}
                          disabled={working}
                        >
                          Cancel
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="mt-2 gap-1.5 flex flex-wrap">
                      <Button
                        type="button"
                        className="cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary"
                        disabled={working}
                        onClick={() => beginMemoryEdit(fact)}
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        className="cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary"
                        disabled={working}
                        onClick={() => {
                          void removeMemory(fact);
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
    </aside>
  );
}
