import { useState, type FormEvent, type RefObject } from "react";
import type { ConversationRecord, CoworkerView } from "@rukh/coworker-client";
import { RukhCompanionMark, ThemeToggle } from "@rukh/design-system";
import WorkspaceNavigation from "../../WorkspaceNavigation";

export function ConversationHistoryPanel({
  panelRef, closeRef, mobilePanel, closeMobilePanel, visibleConversations, projectId, selected,
  composerDisabled, title, setTitle, startNew, create, selectConversation, onNavigate, disabled, working, error, email, signOut,
}: {
  panelRef: RefObject<HTMLElement>;
  closeRef: RefObject<HTMLButtonElement>;
  mobilePanel: "conversations" | "context" | null;
  closeMobilePanel(): void;
  visibleConversations: ConversationRecord[];
  projectId: string | null;
  selected: string;
  composerDisabled: boolean;
  title: string;
  setTitle(title: string): void;
  startNew(): void;
  create(event: FormEvent<HTMLFormElement>): Promise<void>;
  selectConversation(id: string): void;
  onNavigate(view: CoworkerView): void;
  disabled: boolean;
  working: boolean;
  error: string;
  email?: string;
  signOut?: () => void;
}) {
  const [search, setSearch] = useState("");
  const filteredConversations = visibleConversations.filter(item => item.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
  return <aside ref={panelRef} id="rukh-conversation-list"
      className={"rukh-conversation-list" + (mobilePanel === "conversations" ? " rukh-mobile-panel-open" : "")}
      aria-label="Coworker navigation and conversations"
      role={mobilePanel === "conversations" ? "dialog" : undefined}
      aria-modal={mobilePanel === "conversations" ? true : undefined}
      aria-labelledby="rukh-conversations-heading"
      aria-hidden={mobilePanel === "context" ? true : undefined}>
      <div className="rukh-design-brand"><RukhCompanionMark /><strong>rukh<sup>AI</sup></strong></div>
      <button type="button" className="rukh-design-new" aria-label="New chat" disabled={composerDisabled} onClick={startNew}>+ New chat</button>
      <WorkspaceNavigation active="conversations" writingHref={selected || projectId ? "/writing?" + new URLSearchParams({ ...(selected ? { conversation: selected } : {}), ...(projectId ? { project: projectId } : {}) }) : "/writing"} onNavigate={onNavigate} />
      <div className="rukh-panel-heading"><div><span className="cw-eyebrow">HISTORY</span><h2 id="rukh-conversations-heading">Conversations</h2></div>
        <div className="rukh-panel-heading-actions"><span className="rukh-count">{visibleConversations.length}</span>
          <button className="rukh-mobile-panel-close" ref={mobilePanel === "conversations" ? closeRef : null}
            type="button" aria-label="Close conversations" onClick={closeMobilePanel}>×</button>
        </div>
      </div>

      {mobilePanel === "conversations" && error && <p className="cw-error" role="alert">{error}</p>}
      {disabled ? <p className="rukh-muted">Conversations are not enabled for this workspace. Existing work is unchanged.</p> : <>
        <label className="rukh-sr-only" htmlFor="cw-conversation-search">Search conversations</label>
        <input id="cw-conversation-search" className="rukh-conversation-search" type="search" aria-label="Search conversations"
          placeholder="Search conversations" value={search} onChange={event => setSearch(event.target.value)} />
        <form className="rukh-conversation-create" onSubmit={create}>
          <label className="rukh-sr-only" htmlFor="cw-conversation-title">New conversation title</label>
          <input id="cw-conversation-title" value={title} placeholder="Name a conversation…" minLength={1} maxLength={160}
            disabled={composerDisabled} onChange={event => setTitle(event.target.value)} required />
          <button type="submit" aria-label="Create private conversation" disabled={composerDisabled || !title.trim()}>+</button>
        </form>
        <ul className="rukh-conversation-items">
          {filteredConversations.map(item => <li key={item.id}>
            <button type="button" disabled={working} aria-pressed={selected === item.id} onClick={() => selectConversation(item.id)}>
              <span className="rukh-conversation-item-title">{item.title}</span>
              <small>{new Date(item.updated_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</small>
            </button>
          </li>)}
        </ul>
        {search.trim() && filteredConversations.length === 0 && <p className="rukh-muted" role="status">No conversations match your search.</p>}
        {!search.trim() && visibleConversations.length === 0 && <p className="rukh-muted">{projectId ? "No chats in this project yet." : "Your private conversations will appear here."}</p>}
      </>}
      <p className="rukh-panel-footnote">Messages are private. Agent work starts only when you choose Start task.</p>
      {email && <div className="rukh-design-account"><div><span className="rukh-design-account-avatar">{email[0].toUpperCase()}</span><span><strong title={email}>{email}</strong><small>Personal workspace</small></span></div><ThemeToggle />{signOut && <button type="button" className="cw-text-button" onClick={signOut}>Sign out</button>}</div>}
  </aside>;
}
