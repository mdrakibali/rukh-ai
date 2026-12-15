import type { ConversationRecord, CoworkerView } from "@rukh/coworker-client";
import { Button, RukhCompanionMark } from "@rukh/design-system";
import { AppLink } from "../../../appNavigation";
import NavigationIcon from "../../../WorkspaceNavigationIcon";
import WorkspaceNavigation from "./WorkspaceNavigation";

export function SectionSidebar({
  view,
  busy,
  accountLabel,
  recentSearch,
  recentSearchOpen,
  recentChatItems,
  onNewChat,
  onNavigate,
  onOpenConversation,
  onToggleSearch,
  onSearchChange,
  onSignOut,
}: {
  view: CoworkerView;
  busy: string;
  accountLabel: string;
  recentSearch: string;
  recentSearchOpen: boolean;
  recentChatItems: ConversationRecord[];
  onNewChat: () => void;
  onNavigate: (view: CoworkerView) => void;
  onOpenConversation: (id: string) => void;
  onToggleSearch: () => void;
  onSearchChange: (value: string) => void;
  onSignOut: () => void;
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
        className="rukh-design-new mx-1.5 font-semibold gap-2 [&_svg]:size-4 mb-[13px] min-h-[42px] w-[calc(100%-12px)] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card text-[14px] text-foreground hover:bg-surface-raised"
        onClick={onNewChat}
      >
        <NavigationIcon name="plus" /> New chat
      </Button>
      <WorkspaceNavigation
        active={view}
        settingsInFooter
        collapsible
        onNavigate={onNavigate}
      />
      <section
        className="rukh-sidebar-extra mx-2 pt-2.5 mt-[22px] border-t border-border"
        aria-label="Recent chats"
      >
        <div className="gap-2 flex items-center justify-between">
          <span className="py-3 pl-1 pr-3 font-bold block text-[10px] text-muted-foreground">
            RECENT CHATS
          </span>
          <Button
            type="button"
            className="size-7 [&_svg]:size-4 grid cursor-pointer place-items-center rounded-[7px] border-0 bg-transparent p-[5px] text-muted-foreground hover:bg-card hover:text-foreground"
            aria-label="Search recent chats"
            aria-expanded={recentSearchOpen}
            onClick={onToggleSearch}
          >
            <NavigationIcon name="search" />
          </Button>
        </div>
        {recentSearchOpen && (
          <input
            className="mb-2 mt-[3px] min-h-[34px] w-full rounded-lg border border-border bg-card px-[9px] py-[7px] text-[11px] text-foreground placeholder:text-muted-foreground max-[900px]:text-[16px]"
            type="search"
            aria-label="Filter recent chats"
            placeholder="Search chats…"
            value={recentSearch}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        )}
        <ul className="rukh-design-history-list m-0 gap-0.5 p-0 grid list-none">
          {recentChatItems.map((item) => (
            <li className="min-w-0" key={item.id}>
              <Button
                type="button"
                className="min-h-8 min-w-0 block w-full cursor-pointer truncate rounded-[7px] border-0 bg-transparent px-[5px] py-[7px] text-left text-[11px] text-muted-foreground hover:bg-card hover:text-foreground"
                title={item.title}
                onClick={() => onOpenConversation(item.id)}
              >
                {item.title}
              </Button>
            </li>
          ))}
        </ul>
        {recentChatItems.length === 0 && (
          <p
            className="m-0 px-1 text-[12px] leading-[1.7] text-muted-foreground"
            role="status"
          >
            {recentSearch
              ? "No chats match your search."
              : "Your recent chats will appear here."}
          </p>
        )}
      </section>
      <div className="rukh-design-account rukh-cw-account-footer mx-2 gap-1.5 mt-auto flex flex-nowrap items-center border-t border-border pt-[18px]">
        <div className="min-w-0 gap-2.5 flex max-w-full flex-1 items-center">
          <span className="font-bold grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] text-primary">
            {accountLabel.trim().charAt(0).toUpperCase() || "A"}
          </span>
          <span className="rukh-sidebar-extra min-w-0">
            <strong
              className="block max-w-[148px] truncate text-[13px] text-foreground"
              title={accountLabel}
            >
              {accountLabel}
            </strong>
            <small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">
              Personal workspace
            </small>
          </span>
        </div>
        <Button
          type="button"
          className={
            "size-8 p-1.5 grid shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-muted-foreground hover:bg-card hover:text-primary [&_svg]:size-[18px]" +
            (view === "settings" ? " bg-card text-primary" : "")
          }
          aria-label="Settings"
          title="Settings"
          aria-current={view === "settings" ? "page" : undefined}
          onClick={() => onNavigate("settings")}
        >
          <NavigationIcon name="settings" />
        </Button>
        <Button
          type="button"
          className="size-8 p-1.5 grid shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-muted-foreground hover:bg-card hover:text-primary [&_svg]:size-[18px]"
          aria-label="Sign out"
          title="Sign out"
          disabled={Boolean(busy)}
          onClick={onSignOut}
        >
          <NavigationIcon name="log-out" />
        </Button>
      </div>
    </>
  );
}
