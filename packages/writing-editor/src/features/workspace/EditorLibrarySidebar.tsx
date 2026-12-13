import type { RefObject } from "react";
import type { ConversationRecord } from "@rukh/coworker-client";
import { isTextArtifact } from "@rukh/coworker-client";
import WorkspaceNavigation from "@rukh/coworker-ui/WorkspaceNavigation";
import { RukhCompanionMark, ThemeToggle } from "@rukh/design-system";
import type { ArtifactItem, LibraryView } from "./libraryItems";

interface EditorLibrarySidebarProps {
  mobileLibraryPanelRef: RefObject<HTMLElement>;
  mobileLibraryCloseRef: RefObject<HTMLButtonElement>;
  mobileLibraryOpen: boolean;
  editorOpen: boolean;
  libraryView: LibraryView;
  closeNavigation: () => void;
  selectLibraryView: (view: LibraryView) => void;
  recentConversations: ConversationRecord[];
  refresh: () => void;
  canAccessLibrary: boolean;
  hasAuthConfiguration: boolean;
  email?: string;
  authLoading: boolean;
  coworkerUrl: string;
  libraryLoading: boolean;
  libraryError: string;
  notice: string;
  artifacts: ArtifactItem[];
  busy: string;
  openArtifact: (id: string) => Promise<boolean>;
}

export function EditorLibrarySidebar({
  mobileLibraryPanelRef, mobileLibraryCloseRef, mobileLibraryOpen, editorOpen, libraryView, closeNavigation,
  selectLibraryView, recentConversations, refresh, canAccessLibrary, hasAuthConfiguration, email, authLoading,
  coworkerUrl, libraryLoading, libraryError, notice, artifacts, busy, openArtifact,
}: EditorLibrarySidebarProps) {
  return (
    <aside
      ref={mobileLibraryPanelRef}
      id="rukh-editor-library"
      className={"rukh-editor-library" + (mobileLibraryOpen ? " rukh-editor-library--open" : "")}
      aria-label="Workspace navigation"
      role={mobileLibraryOpen ? "dialog" : undefined}
      aria-modal={mobileLibraryOpen ? true : undefined}
      aria-labelledby="rukh-editor-recent-chats-title"
    >
      <div className="rukh-editor-sidebar-brand">
        <a href="/coworker" className="rukh-design-brand"><RukhCompanionMark /><strong>rukh<sup>AI</sup></strong></a>
        <button className="rukh-library-close" ref={mobileLibraryCloseRef} type="button" aria-label="Close navigation" onClick={() => closeNavigation()}>×</button>
      </div>
      <a href="/coworker" className="rukh-design-new rukh-editor-new-chat">+ New chat</a>
      <WorkspaceNavigation active="writing" writingHref="/writing" onNavigate={view => window.location.assign("/coworker?view=" + encodeURIComponent(view))} />
      {!editorOpen && <nav className="rukh-writing-library-nav" aria-label="Writing Assistant document sections">
        <span className="rukh-writing-library-nav__label">DOCUMENTS</span>
        <button type="button" className={libraryView === "documents" ? "is-active" : ""} aria-current={libraryView === "documents" ? "page" : undefined}
          onClick={() => { selectLibraryView("documents"); }}><span aria-hidden="true">▤</span>Documents</button>
        <button type="button" className={libraryView === "history" ? "is-active" : ""} aria-current={libraryView === "history" ? "page" : undefined}
          onClick={() => { selectLibraryView("history"); }}><span aria-hidden="true">◷</span>Version history</button>
        <button type="button" className={libraryView === "trash" ? "is-active" : ""} aria-current={libraryView === "trash" ? "page" : undefined}
          onClick={() => { selectLibraryView("trash"); }}><span aria-hidden="true">▱</span>Trash</button>
      </nav>}
      <section className="rukh-editor-recent-chats" aria-labelledby="rukh-editor-recent-chats-title">
        <div className="rukh-editor-sidebar-heading">
          <span id="rukh-editor-recent-chats-title">RECENT CHATS</span>
          <a href="/coworker" aria-label="Open all conversations">⌕</a>
        </div>
        {!canAccessLibrary && <p className="rukh-editor-sidebar-empty">Sign in to see your conversations.</p>}
        {canAccessLibrary && recentConversations.length === 0 && <p className="rukh-editor-sidebar-empty">Your recent conversations will appear here.</p>}
        {recentConversations.length > 0 && <ul className="rukh-editor-chat-list">
          {recentConversations.map(item => <li key={item.id}>
            <a href={"/coworker?conversation=" + encodeURIComponent(item.id)} title={item.title}>{item.title}</a>
          </li>)}
        </ul>}
      </section>
      <details className="rukh-editor-recent-files">
        <summary>Recent files</summary>
        <div className="rukh-library-heading">
          <div><span>WORKSPACE</span><h2 id="rukh-library-title">Recent files</h2></div>
          <div className="rukh-library-actions">
            <button className="rukh-library-refresh" type="button" aria-label="Refresh recent files" onClick={refresh} disabled={!canAccessLibrary || libraryLoading}>↻</button>
          </div>
        </div>
        {!hasAuthConfiguration && <div className="rukh-library-empty"><p>Connect your Rukh AI account to browse saved Coworker files.</p><a href={coworkerUrl}>Open AI Coworker</a></div>}
        {hasAuthConfiguration && !canAccessLibrary && !authLoading && <div className="rukh-library-empty"><p>Sign in to AI Coworker to see recent files and send drafts.</p><a href={coworkerUrl}>Sign in to AI Coworker</a></div>}
        {authLoading && <p className="rukh-library-muted">Restoring your workspace session…</p>}
        {libraryError && <p className="rukh-library-error" role="alert">{libraryError}</p>}
        {notice && <p className="rukh-library-notice" role="status">{notice}</p>}
        {canAccessLibrary && libraryLoading && <p className="rukh-library-muted">Loading recent files…</p>}
        {canAccessLibrary && !libraryLoading && artifacts.length === 0 && !libraryError && <div className="rukh-library-empty"><p>No generated files yet. Completed Coworker work will appear here.</p></div>}
        {canAccessLibrary && artifacts.length > 0 && <ul className="rukh-artifact-list">
          {artifacts.map(item => <li key={item.artifact.id}>
            <div><strong>{item.artifact.filename}</strong><small>{item.task.instruction} · {new Date(item.artifact.created_at ?? item.task.created_at).toLocaleDateString()}</small></div>
            <button type="button" disabled={Boolean(busy)} onClick={() => void openArtifact(item.artifact.id)}>
              {busy === item.artifact.id ? "Opening…" : isTextArtifact(item.artifact) ? "Open" : "Download"}
            </button>
          </li>)}
        </ul>}
        <p className="rukh-library-footnote">Text and Markdown previews use the owner-authenticated route and are checked against their saved SHA-256 digest. Other file types download.</p>
      </details>
      <div className="rukh-design-account">
        <div><span className="rukh-design-account-avatar">{(email?.[0] ?? "R").toUpperCase()}</span><span><strong title={email ?? "Personal workspace"}>{email ?? "Personal workspace"}</strong><small>Personal workspace</small></span></div>
        <ThemeToggle />
        <a href="/coworker?view=settings" aria-label="Settings" className="rukh-editor-settings-link">⚙</a>
      </div>
    </aside>
  );
}
