import type { FormEvent, RefObject } from "react";
import type { WorkspaceManifest } from "@rukh/coworker-client";
import NavigationIcon from "../../WorkspaceNavigationIcon";
import VoiceDictation from "../../VoiceDictation";
import { chatSupportsSource } from "./conversationSources";

export function ConversationComposer({
  composerRef, draft, composerDisabled, dictating, toggleContext, selectedSources, chatAvailable, chatMode, setChatMode,
  groundedAvailable, manifest, selected, setDictating, replyingId, working,
  send, onStopReply, onTypedDraftChange, onDictatedDraftChange,
}: {
  composerRef: RefObject<HTMLTextAreaElement>;
  draft: string;
  composerDisabled: boolean;
  dictating: boolean;
  toggleContext(event: { currentTarget: HTMLButtonElement }): void;
  selectedSources: string[];
  chatAvailable: boolean;
  chatMode: boolean;
  setChatMode(value: boolean): void;
  groundedAvailable: boolean;
  manifest: WorkspaceManifest | null;
  selected: string;
  setDictating(value: boolean): void;
  replyingId: string;
  working: boolean;
  send(event: FormEvent<HTMLFormElement>): Promise<void>;
  onStopReply(): void;
  onTypedDraftChange(value: string): void;
  onDictatedDraftChange(value: string): void;
}) {
  return <>
    <form className="rukh-message-composer" aria-label="Message composer" onSubmit={send}>
      <label className="rukh-sr-only" htmlFor="cw-conversation-message">New message</label>
      <textarea ref={composerRef} id="cw-conversation-message" dir="auto" value={draft} minLength={1} maxLength={12000}
        rows={2} disabled={composerDisabled || dictating} required onChange={event => onTypedDraftChange(event.target.value)}
        onKeyDown={event => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
            event.preventDefault();
            if (!composerDisabled && !dictating && draft.trim()) event.currentTarget.form?.requestSubmit();
          }
        }}
        placeholder="Ask Rukh to do something…" />
      <div className="rukh-composer-controls">
        <button type="button" className="rukh-design-attach" aria-label="Attach files" disabled={composerDisabled} onClick={toggleContext}><NavigationIcon name="plus" /><span>Attach files</span></button>
        {selectedSources.length > 0 && <span className="rukh-selected-source-count">{selectedSources.length} attached · Ask Rukh for supported files</span>}
        <details className="rukh-composer-tools"><summary>Tools</summary><div>
          {chatAvailable && <div className="rukh-chat-mode" aria-label="Message mode">
            <button type="button" aria-pressed={chatMode} disabled={composerDisabled} onClick={() => setChatMode(true)}>Chat with Rukh</button>
            <button type="button" aria-pressed={!chatMode} disabled={composerDisabled} onClick={() => setChatMode(false)}>Save only</button>
          </div>}
          <p>Ask Rukh reads selected supported files only. Start task separately for Agent actions.</p>
        </div></details>
        <VoiceDictation key={selected} draft={draft} onDraftChange={onDictatedDraftChange} onListeningChange={setDictating} disabled={composerDisabled} compact />
        {replyingId && <button type="button" className="rukh-stop-stream" onClick={onStopReply}>Stop response</button>}
        <button className="rukh-design-send" type="submit" aria-label={replyingId ? "Replying…" : working ? "Saving…" : chatMode && (!selectedSources.length || groundedAvailable && selectedSources.every(resource_id => chatSupportsSource({ resource_id }, manifest))) ? "Send message" : "Save message"} disabled={composerDisabled || dictating || !draft.trim()}><NavigationIcon name="arrow" /></button>
      </div>
    </form>
    <p className="rukh-composer-hint">{chatMode ? "Enter to send" : "Enter to save"} · Shift + Enter for a new line · {selectedSources.length ? "Selected PDFs and supported files can be cited in chat. Start task separately for actions." : "Start task separately for actions."}</p>
  </>;
}
