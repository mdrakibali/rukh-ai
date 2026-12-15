import type { ConversationRecord } from "@rukh/coworker-client";
import WorkspaceNavigation from "@rukh/coworker-ui/WorkspaceNavigation";
import { AppLink, followAppHref } from "@rukh/coworker-ui/router";
import { Button, RukhCompanionMark } from "@rukh/design-system";
import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@rukh/design-system/ui";
import { EditorLibraryFiles } from "./EditorLibraryFiles";
import type { ArtifactItem, LibraryView } from "./libraryItems";
interface EditorLibrarySidebarProps {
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
  function renderLibrary() {
    return (
      <>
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
          onNavigate={(view) => {
            closeNavigation();
            followAppHref("/coworker?view=" + encodeURIComponent(view));
          }}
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
        <EditorLibraryFiles
          recentConversations={recentConversations}
          refresh={refresh}
          canAccessLibrary={canAccessLibrary}
          hasAuthConfiguration={hasAuthConfiguration}
          email={email}
          authLoading={authLoading}
          coworkerUrl={coworkerUrl}
          libraryLoading={libraryLoading}
          libraryError={libraryError}
          notice={notice}
          artifacts={artifacts}
          busy={busy}
          openArtifact={openArtifact}
        />
      </>
    );
  }
  return (
    <>
      <aside
        id={mobileLibraryOpen ? undefined : "rukh-editor-library"}
        className="rukh-editor-library min-h-0 px-3 pt-6 h-full overflow-auto rounded-none border-0 border-r border-border bg-muted pb-[18px] text-foreground max-[900px]:hidden min-[901px]:flex min-[901px]:flex-col"
        aria-label="Workspace navigation"
        aria-labelledby="rukh-editor-recent-chats-title"
      >
        {mobileLibraryOpen ? null : renderLibrary()}
      </aside>
      <SheetContent
        id={mobileLibraryOpen ? "rukh-editor-library" : undefined}
        side="left"
        aria-label="Workspace navigation"
        className="px-3 pt-6 sm:max-w-none h-dvh w-[min(320px,88vw)] max-w-none overflow-y-auto border-border bg-muted text-foreground"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Workspace navigation</SheetTitle>
          <SheetDescription>Writing Assistant navigation</SheetDescription>
        </SheetHeader>
        {mobileLibraryOpen ? renderLibrary() : null}
      </SheetContent>
    </>
  );
}
