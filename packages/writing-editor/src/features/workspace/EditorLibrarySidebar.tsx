import type { RefObject } from "react";
import type { ConversationRecord } from "@rukh/coworker-client";
import { isTextArtifact } from "@rukh/coworker-client";
import WorkspaceNavigation from "@rukh/coworker-ui/WorkspaceNavigation";
import { AppLink, followAppHref } from "@rukh/coworker-ui/router";
import { Button, RukhCompanionMark, ThemeToggle } from "@rukh/design-system";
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
  mobileLibraryPanelRef,
  mobileLibraryCloseRef,
  mobileLibraryOpen,
  editorOpen,
  libraryView,
  closeNavigation,
  selectLibraryView,
  recentConversations,
  refresh,
  canAccessLibrary,
  hasAuthConfiguration,
  email,
  authLoading,
  coworkerUrl,
  libraryLoading,
  libraryError,
  notice,
  artifacts,
  busy,
  openArtifact,
}: EditorLibrarySidebarProps) {
  return (
    <aside
      ref={mobileLibraryPanelRef}
      id="rukh-editor-library"
      className={
        "rukh-editor-library min-h-0 px-3 pt-6 h-full overflow-auto rounded-none border-0 border-r border-border bg-muted pb-[18px] text-foreground min-[901px]:flex min-[901px]:flex-col" +
        (mobileLibraryOpen ? " rukh-editor-library--open" : "")
      }
      aria-label="Workspace navigation"
      role={mobileLibraryOpen ? "dialog" : undefined}
      aria-modal={mobileLibraryOpen ? true : undefined}
      aria-labelledby="rukh-editor-recent-chats-title"
    >
      <div className="rukh-editor-sidebar-brand gap-2 min-w-0 mb-7 flex items-center justify-between">
        <AppLink
          href="/coworker"
          className="rukh-design-brand mb-0 min-h-8 min-w-0 gap-3 px-2.5 flex items-center text-foreground no-underline"
        >
          <span className="size-8 inline-flex shrink-0 [&_.rukh-companion-mark]:size-full">
            <RukhCompanionMark />
          </span>
          <strong className="font-bold text-[25px] tracking-[-0.6px]">
            rukh
            <sup className="-top-1.5 relative pl-px text-[10px] text-muted-foreground">
              AI
            </sup>
          </strong>
        </AppLink>
        <Button
          className="rukh-library-close w-11 h-11 hidden flex-[0_0_32px] cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card text-[18px] text-foreground max-[900px]:inline-flex"
          ref={mobileLibraryCloseRef}
          type="button"
          aria-label="Close navigation"
          onClick={() => closeNavigation()}
        >
          ×
        </Button>
      </div>
      <AppLink
        href="/coworker"
        className="rukh-design-new rukh-editor-new-chat mx-1.5 font-semibold mb-[13px] grid min-h-[42px] w-[calc(100%-12px)] shrink-0 place-items-center rounded-[10px] border border-border bg-card text-[14px] text-foreground no-underline hover:bg-surface-raised"
      >
        + New chat
      </AppLink>
      <WorkspaceNavigation
        active="writing"
        writingHref="/writing"
        onNavigate={(view) =>
          followAppHref("/coworker?view=" + encodeURIComponent(view))
        }
      />
      {!editorOpen && (
        <nav
          className="rukh-writing-library-nav gap-1 my-4 mb-[14px] grid border-y border-border py-[14px]"
          aria-label="Writing Assistant document sections"
        >
          <span className="rukh-writing-library-nav__label px-3 font-bold pb-[5px] text-[9px] tracking-[0.12em] text-muted-foreground">
            DOCUMENTS
          </span>
          {(
            [
              ["documents", "▤", "Documents"],
              ["history", "◷", "Version history"],
              ["trash", "▱", "Trash"],
            ] as const
          ).map(([view, icon, label]) => {
            const active = libraryView === view;
            return (
              <Button
                key={view}
                type="button"
                className={
                  active
                    ? "is-active px-3 font-semibold flex min-h-[39px] w-full cursor-pointer items-center gap-[11px] rounded-[9px] border border-transparent bg-primary-soft text-left text-[12px] text-primary transition-[background-color,color] duration-150"
                    : "px-3 font-semibold flex min-h-[39px] w-full cursor-pointer items-center gap-[11px] rounded-[9px] border border-transparent bg-transparent text-left text-[12px] text-foreground transition-[background-color,color] duration-150 hover:bg-surface-pale"
                }
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  selectLibraryView(view);
                }}
              >
                <span
                  className={`inline-flex w-[19px] items-center justify-center text-[16px] ${active ? "text-primary" : "text-muted-foreground"}`}
                  aria-hidden="true"
                >
                  {icon}
                </span>
                {label}
              </Button>
            );
          })}
        </nav>
      )}
      <section
        className="rukh-editor-recent-chats mt-[30px] border-t border-border pt-[14px]"
        aria-labelledby="rukh-editor-recent-chats-title"
      >
        <div className="rukh-editor-sidebar-heading gap-2 px-3 pb-2.5 flex items-center justify-between">
          <span
            id="rukh-editor-recent-chats-title"
            className="font-bold text-[10px] tracking-[0.06em] text-muted-foreground"
          >
            RECENT CHATS
          </span>
          <AppLink
            href="/coworker"
            className="w-7 h-7 grid place-items-center rounded-[7px] text-[21px] text-muted-foreground no-underline hover:bg-primary-soft hover:text-primary"
            aria-label="Open all conversations"
          >
            ⌕
          </AppLink>
        </div>
        {!canAccessLibrary && (
          <p className="rukh-editor-sidebar-empty mx-3 my-0.5 text-[11px] leading-[1.6] text-muted-foreground">
            Sign in to see your conversations.
          </p>
        )}
        {canAccessLibrary && recentConversations.length === 0 && (
          <p className="rukh-editor-sidebar-empty mx-3 my-0.5 text-[11px] leading-[1.6] text-muted-foreground">
            Your recent conversations will appear here.
          </p>
        )}
        {recentConversations.length > 0 && (
          <ul className="rukh-editor-chat-list m-0 p-0 grid list-none gap-[3px]">
            {recentConversations.map((item) => (
              <li key={item.id}>
                <AppLink
                  href={"/coworker?conversation=" + encodeURIComponent(item.id)}
                  className="px-3 py-2 block min-h-[34px] overflow-hidden rounded-[8px] text-[12px] text-ellipsis whitespace-nowrap text-foreground no-underline hover:bg-primary-soft hover:text-primary"
                  title={item.title}
                >
                  {item.title}
                </AppLink>
              </li>
            ))}
          </ul>
        )}
      </section>
      <details className="rukh-editor-recent-files mt-5 pt-3 border-t border-border">
        <summary className="px-3 py-2 font-semibold cursor-pointer [list-style-position:inside] text-[11px] text-muted-foreground">
          Recent files
        </summary>
        <div className="rukh-library-heading gap-2.5 mt-2 pb-2 flex items-center justify-between border-b border-border">
          <div>
            <span className="font-bold text-[9px] tracking-[0.13em] text-primary">
              WORKSPACE
            </span>
            <h2
              id="rukh-library-title"
              className="m-0 font-bold mt-[5px] font-display text-[12px] tracking-[-0.04em]"
            >
              Recent files
            </h2>
          </div>
          <div className="rukh-library-actions gap-1.5 inline-flex items-center">
            <Button
              className="rukh-library-refresh h-[29px] w-[29px] cursor-pointer rounded-[8px] border border-border bg-card text-muted-foreground hover:border-border-strong"
              type="button"
              aria-label="Refresh recent files"
              onClick={refresh}
              disabled={!canAccessLibrary || libraryLoading}
            >
              ↻
            </Button>
          </div>
        </div>
        {!hasAuthConfiguration && (
          <div className="rukh-library-empty mt-4 rounded-[10px] bg-muted p-[13px] text-[10px] leading-[1.7] text-muted-foreground">
            <p className="m-0 mb-1">
              Connect your Rukh AI account to browse saved Coworker files.
            </p>
            <AppLink
              className="font-bold text-[10px] text-primary no-underline hover:underline"
              href={coworkerUrl}
            >
              Open AI Coworker
            </AppLink>
          </div>
        )}
        {hasAuthConfiguration && !canAccessLibrary && !authLoading && (
          <div className="rukh-library-empty mt-4 rounded-[10px] bg-muted p-[13px] text-[10px] leading-[1.7] text-muted-foreground">
            <p className="m-0 mb-1">
              Sign in to AI Coworker to see recent files and send drafts.
            </p>
            <AppLink
              className="font-bold text-[10px] text-primary no-underline hover:underline"
              href={coworkerUrl}
            >
              Sign in to AI Coworker
            </AppLink>
          </div>
        )}
        {authLoading && (
          <p className="rukh-library-muted text-[10px] leading-[1.7] text-muted-foreground">
            Restoring your workspace session…
          </p>
        )}
        {libraryError && (
          <p
            className="rukh-library-error p-2.5 rounded-[8px] bg-destructive-soft text-[10px] leading-[1.6] text-destructive"
            role="alert"
          >
            {libraryError}
          </p>
        )}
        {notice && (
          <p
            className="rukh-library-notice p-2.5 rounded-[8px] bg-primary-soft text-[10px] leading-[1.6] text-primary"
            role="status"
          >
            {notice}
          </p>
        )}
        {canAccessLibrary && libraryLoading && (
          <p className="rukh-library-muted text-[10px] leading-[1.7] text-muted-foreground">
            Loading recent files…
          </p>
        )}
        {canAccessLibrary &&
          !libraryLoading &&
          artifacts.length === 0 &&
          !libraryError && (
            <div className="rukh-library-empty mt-4 rounded-[10px] bg-muted p-[13px] text-[10px] leading-[1.7] text-muted-foreground">
              <p className="m-0">
                No generated files yet. Completed Coworker work will appear
                here.
              </p>
            </div>
          )}
        {canAccessLibrary && artifacts.length > 0 && (
          <ul className="rukh-artifact-list p-0 my-[14px] grid list-none gap-[9px]">
            {artifacts.map((item) => (
              <li
                key={item.artifact.id}
                className="gap-2 p-3 grid rounded-[11px] border border-border transition-[border-color,background-color] duration-150 hover:border-border-strong hover:bg-surface-raised"
              >
                <div className="min-w-0">
                  <strong className="font-bold block text-[11px] [overflow-wrap:anywhere]">
                    {item.artifact.filename}
                  </strong>
                  <small className="mt-[5px] line-clamp-2 text-[9px] leading-[1.5] text-muted-foreground">
                    {item.task.instruction} ·{" "}
                    {new Date(
                      item.artifact.created_at ?? item.task.created_at,
                    ).toLocaleDateString()}
                  </small>
                </div>
                <Button
                  type="button"
                  className="font-semibold min-h-[34px] cursor-pointer justify-self-start rounded-[8px] border border-border bg-card px-[11px] text-[10px] text-primary hover:border-primary disabled:cursor-wait disabled:opacity-55"
                  disabled={Boolean(busy)}
                  onClick={() => void openArtifact(item.artifact.id)}
                >
                  {busy === item.artifact.id
                    ? "Opening…"
                    : isTextArtifact(item.artifact)
                      ? "Open"
                      : "Download"}
                </Button>
              </li>
            ))}
          </ul>
        )}
        <p className="rukh-library-footnote pt-3 mt-[18px] border-t border-border text-[10px] leading-[1.7] text-muted-foreground">
          Text and Markdown previews use the owner-authenticated route and are
          checked against their saved SHA-256 digest. Other file types download.
        </p>
      </details>
      <div className="rukh-design-account mx-2 gap-2 max-[900px]:mt-7 mt-auto flex flex-wrap items-center border-t border-border pt-[18px]">
        <div className="min-w-0 gap-2.5 flex max-w-full items-center text-left text-foreground">
          <span className="rukh-design-account-avatar font-bold grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] text-primary">
            {(email?.[0] ?? "R").toUpperCase()}
          </span>
          <span className="min-w-0">
            <strong
              className="block max-w-[145px] truncate text-[13px]"
              title={email ?? "Personal workspace"}
            >
              {email ?? "Personal workspace"}
            </strong>
            <small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">
              Personal workspace
            </small>
          </span>
        </div>
        <ThemeToggle className="ml-auto" />
        <AppLink
          href="/coworker?view=settings"
          aria-label="Settings"
          className="rukh-editor-settings-link w-8 h-8 grid flex-[0_0_32px] place-items-center rounded-[8px] text-muted-foreground no-underline hover:bg-primary-soft hover:text-primary"
        >
          ⚙
        </AppLink>
      </div>
    </aside>
  );
}
