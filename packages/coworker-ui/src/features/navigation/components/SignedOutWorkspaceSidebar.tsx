import type { CoworkerView } from "@rukh/coworker-client";
import { Button, RukhCompanionMark, ThemeToggle } from "@rukh/design-system";
import { AppLink } from "../../../appNavigation";
import WorkspaceNavigation from "./WorkspaceNavigation";
import WorkspaceNavigationIcon from "./WorkspaceNavigationIcon";

export function SignedOutWorkspaceSidebar({
  active,
  loading,
  onNewChat,
  onNavigate,
  onAccount,
}: {
  active: CoworkerView | "writing";
  loading: boolean;
  onNewChat: () => void;
  onNavigate: (view: CoworkerView) => void;
  onAccount: () => void;
}) {
  return (
    <>
      <AppLink
        href="/coworker"
        className="rukh-design-brand mb-8 min-h-8 gap-3 px-2.5 flex items-center text-foreground no-underline"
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
        type="button"
        className="rukh-design-new mx-1.5 gap-2 font-semibold [&_svg]:size-4 mb-[13px] flex min-h-[42px] w-[calc(100%-12px)] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card text-[14px] text-foreground hover:bg-surface-raised"
        aria-label="New chat"
        onClick={onNewChat}
      >
        <WorkspaceNavigationIcon name="plus" /> New chat
      </Button>
      <WorkspaceNavigation
        active={active}
        collapsible
        settingsInFooter
        showMore={false}
        onNavigate={onNavigate}
      />
      <AppLink
        className="rukh-sidebar-extra mt-1.5 px-2.5 text-sm text-muted-foreground no-underline hover:text-foreground"
        href="/workspaces"
      >
        All workspaces
      </AppLink>
      <section
        className="rukh-sidebar-extra mx-2 pt-2.5 mt-[22px] border-t border-border"
        aria-label="Recent chats"
      >
        <span className="py-3 pl-1 pr-3 font-bold block text-[10px] text-muted-foreground">
          RECENT CHATS
        </span>
        <p className="m-0 px-1 text-[12px] leading-[1.7] text-muted-foreground">
          Sign in to see your conversations.
        </p>
      </section>
      <div className="rukh-design-account mx-2 gap-2 mt-auto flex flex-wrap items-center border-t border-border pt-[18px]">
        <Button
          type="button"
          className="min-w-0 gap-2.5 p-0 flex max-w-full flex-1 cursor-pointer items-center border-0 bg-transparent text-left text-foreground"
          aria-label="Sign in"
          onClick={onAccount}
          disabled={loading}
        >
          <span className="font-bold grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] text-primary">
            R
          </span>
          <span className="rukh-sidebar-extra min-w-0">
            <strong className="block max-w-[148px] truncate text-[13px]">
              Sign in
            </strong>
            <small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">
              Your personal workspace
            </small>
          </span>
        </Button>
        <ThemeToggle compact />
      </div>
    </>
  );
}
