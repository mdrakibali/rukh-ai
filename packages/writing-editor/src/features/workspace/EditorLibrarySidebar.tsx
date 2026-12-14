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
      className={
        "rukh-editor-library h-full min-h-0 overflow-auto px-3 pt-6 pb-[18px] border-0 border-r border-border rounded-none bg-muted text-foreground min-[901px]:flex min-[901px]:flex-col" +
        (mobileLibraryOpen ? " rukh-editor-library--open" : "")
      }
      aria-label="Workspace navigation"
      role={mobileLibraryOpen ? "dialog" : undefined}
      aria-modal={mobileLibraryOpen ? true : undefined}
      aria-labelledby="rukh-editor-recent-chats-title"
    >
      <div className="rukh-editor-sidebar-brand flex items-center justify-between gap-2 min-w-0 mb-7">
        <a href="/coworker" className="rukh-design-brand mb-0 flex min-h-8 min-w-0 items-center gap-3 px-2.5 text-foreground no-underline"><span className="inline-flex size-8 shrink-0 [&_.rukh-companion-mark]:size-full"><RukhCompanionMark /></span><strong className="text-[25px] font-bold tracking-[-0.6px]">rukh<sup className="relative -top-1.5 pl-px text-[10px] text-muted-foreground">AI</sup></strong></a>
        <button
          className="rukh-library-close hidden max-[900px]:inline-flex flex-[0_0_32px] w-11 h-11 items-center justify-center border border-border rounded-[10px] bg-card text-foreground text-[18px] cursor-pointer"
          ref={mobileLibraryCloseRef}
          type="button"
          aria-label="Close navigation"
          onClick={() => closeNavigation()}
        >
          ×
        </button>
      </div>
      <a href="/coworker" className="rukh-design-new rukh-editor-new-chat mx-1.5 mb-[13px] grid min-h-[42px] w-[calc(100%-12px)] shrink-0 place-items-center rounded-[10px] border border-border bg-card text-[14px] font-semibold text-foreground no-underline hover:bg-surface-raised">+ New chat</a>
      <WorkspaceNavigation active="writing" writingHref="/writing" onNavigate={view => window.location.assign("/coworker?view=" + encodeURIComponent(view))} />
      {!editorOpen && (
        <nav className="rukh-writing-library-nav grid gap-1 my-4 mb-[14px] py-[14px] border-y border-border" aria-label="Writing Assistant document sections">
          <span className="rukh-writing-library-nav__label px-3 pb-[5px] text-muted-foreground text-[9px] font-bold tracking-[0.12em]">DOCUMENTS</span>
          {(
            [
              ["documents", "▤", "Documents"],
              ["history", "◷", "Version history"],
              ["trash", "▱", "Trash"],
            ] as const
          ).map(([view, icon, label]) => {
            const active = libraryView === view;
            return (
              <button
                key={view}
                type="button"
                className={
                  active
                    ? "is-active flex items-center gap-[11px] w-full min-h-[39px] px-3 border border-transparent rounded-[9px] bg-primary-soft text-primary text-[12px] font-semibold text-left cursor-pointer transition-[background-color,color] duration-150"
                    : "flex items-center gap-[11px] w-full min-h-[39px] px-3 border border-transparent rounded-[9px] bg-transparent text-foreground text-[12px] font-semibold text-left cursor-pointer transition-[background-color,color] duration-150 hover:bg-surface-pale"
                }
                aria-current={active ? "page" : undefined}
                onClick={() => { selectLibraryView(view); }}
              >
                <span className={`inline-flex items-center justify-center w-[19px] text-[16px] ${active ? "text-primary" : "text-muted-foreground"}`} aria-hidden="true">
                  {icon}
                </span>
                {label}
              </button>
            );
          })}
        </nav>
      )}
      <section className="rukh-editor-recent-chats mt-[30px] pt-[14px] border-t border-border" aria-labelledby="rukh-editor-recent-chats-title">
        <div className="rukh-editor-sidebar-heading flex items-center justify-between gap-2 px-3 pb-2.5">
          <span id="rukh-editor-recent-chats-title" className="text-muted-foreground text-[10px] font-bold tracking-[0.06em]">RECENT CHATS</span>
          <a
            href="/coworker"
            className="grid place-items-center w-7 h-7 rounded-[7px] text-muted-foreground no-underline text-[21px] hover:bg-primary-soft hover:text-primary"
            aria-label="Open all conversations"
          >
            ⌕
          </a>
        </div>
        {!canAccessLibrary && <p className="rukh-editor-sidebar-empty mx-3 my-0.5 text-muted-foreground text-[11px] leading-[1.6]">Sign in to see your conversations.</p>}
        {canAccessLibrary && recentConversations.length === 0 && <p className="rukh-editor-sidebar-empty mx-3 my-0.5 text-muted-foreground text-[11px] leading-[1.6]">Your recent conversations will appear here.</p>}
        {recentConversations.length > 0 && (
          <ul className="rukh-editor-chat-list grid gap-[3px] m-0 p-0 list-none">
            {recentConversations.map(item => (
              <li key={item.id}>
                <a
                  href={"/coworker?conversation=" + encodeURIComponent(item.id)}
                  className="block overflow-hidden min-h-[34px] px-3 py-2 rounded-[8px] text-foreground text-[12px] no-underline text-ellipsis whitespace-nowrap hover:bg-primary-soft hover:text-primary"
                  title={item.title}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      <details className="rukh-editor-recent-files mt-5 border-t border-border pt-3">
        <summary className="px-3 py-2 text-muted-foreground text-[11px] font-semibold cursor-pointer [list-style-position:inside]">Recent files</summary>
        <div className="rukh-library-heading flex items-center justify-between gap-2.5 mt-2 pb-2 border-b border-border">
          <div>
            <span className="text-primary text-[9px] font-bold tracking-[0.13em]">WORKSPACE</span>
            <h2 id="rukh-library-title" className="m-0 mt-[5px] font-display text-[12px] font-bold tracking-[-0.04em]">Recent files</h2>
          </div>
          <div className="rukh-library-actions inline-flex items-center gap-1.5">
            <button
              className="rukh-library-refresh w-[29px] h-[29px] border border-border rounded-[8px] bg-card text-muted-foreground cursor-pointer hover:border-border-strong"
              type="button"
              aria-label="Refresh recent files"
              onClick={refresh}
              disabled={!canAccessLibrary || libraryLoading}
            >
              ↻
            </button>
          </div>
        </div>
        {!hasAuthConfiguration && (
          <div className="rukh-library-empty mt-4 p-[13px] rounded-[10px] bg-muted text-muted-foreground text-[10px] leading-[1.7]">
            <p className="m-0 mb-1">Connect your Rukh AI account to browse saved Coworker files.</p>
            <a className="text-primary text-[10px] font-bold no-underline hover:underline" href={coworkerUrl}>Open AI Coworker</a>
          </div>
        )}
        {hasAuthConfiguration && !canAccessLibrary && !authLoading && (
          <div className="rukh-library-empty mt-4 p-[13px] rounded-[10px] bg-muted text-muted-foreground text-[10px] leading-[1.7]">
            <p className="m-0 mb-1">Sign in to AI Coworker to see recent files and send drafts.</p>
            <a className="text-primary text-[10px] font-bold no-underline hover:underline" href={coworkerUrl}>Sign in to AI Coworker</a>
          </div>
        )}
        {authLoading && <p className="rukh-library-muted text-muted-foreground text-[10px] leading-[1.7]">Restoring your workspace session…</p>}
        {libraryError && <p className="rukh-library-error p-2.5 rounded-[8px] bg-destructive-soft text-destructive text-[10px] leading-[1.6]" role="alert">{libraryError}</p>}
        {notice && <p className="rukh-library-notice p-2.5 rounded-[8px] bg-primary-soft text-primary text-[10px] leading-[1.6]" role="status">{notice}</p>}
        {canAccessLibrary && libraryLoading && <p className="rukh-library-muted text-muted-foreground text-[10px] leading-[1.7]">Loading recent files…</p>}
        {canAccessLibrary && !libraryLoading && artifacts.length === 0 && !libraryError && (
          <div className="rukh-library-empty mt-4 p-[13px] rounded-[10px] bg-muted text-muted-foreground text-[10px] leading-[1.7]">
            <p className="m-0">No generated files yet. Completed Coworker work will appear here.</p>
          </div>
        )}
        {canAccessLibrary && artifacts.length > 0 && (
          <ul className="rukh-artifact-list grid gap-[9px] list-none my-[14px] p-0">
            {artifacts.map(item => (
              <li
                key={item.artifact.id}
                className="grid gap-2 p-3 border border-border rounded-[11px] transition-[border-color,background-color] duration-150 hover:border-border-strong hover:bg-surface-raised"
              >
                <div className="min-w-0">
                  <strong className="block [overflow-wrap:anywhere] text-[11px] font-bold">{item.artifact.filename}</strong>
                  <small className="line-clamp-2 mt-[5px] text-muted-foreground text-[9px] leading-[1.5]">
                    {item.task.instruction} · {new Date(item.artifact.created_at ?? item.task.created_at).toLocaleDateString()}
                  </small>
                </div>
                <button
                  type="button"
                  className="justify-self-start min-h-[34px] px-[11px] border border-border rounded-[8px] bg-card text-primary text-[10px] font-semibold cursor-pointer hover:border-primary disabled:opacity-55 disabled:cursor-wait"
                  disabled={Boolean(busy)}
                  onClick={() => void openArtifact(item.artifact.id)}
                >
                  {busy === item.artifact.id ? "Opening…" : isTextArtifact(item.artifact) ? "Open" : "Download"}
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="rukh-library-footnote mt-[18px] pt-3 border-t border-border text-muted-foreground text-[10px] leading-[1.7]">
          Text and Markdown previews use the owner-authenticated route and are checked against their saved SHA-256 digest. Other file types download.
        </p>
      </details>
      <div className="rukh-design-account mx-2 mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-[18px] max-[900px]:mt-7">
        <div className="flex min-w-0 max-w-full items-center gap-2.5 text-left text-foreground">
          <span className="rukh-design-account-avatar grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] font-bold text-primary">{(email?.[0] ?? "R").toUpperCase()}</span>
          <span className="min-w-0">
            <strong className="block max-w-[145px] truncate text-[13px]" title={email ?? "Personal workspace"}>{email ?? "Personal workspace"}</strong>
            <small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">Personal workspace</small>
          </span>
        </div>
        <ThemeToggle className="ml-auto" />
        <a
          href="/coworker?view=settings"
          aria-label="Settings"
          className="rukh-editor-settings-link grid place-items-center w-8 h-8 flex-[0_0_32px] rounded-[8px] text-muted-foreground no-underline hover:bg-primary-soft hover:text-primary"
        >
          ⚙
        </a>
      </div>
    </aside>
  );
}
