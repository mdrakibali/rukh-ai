import type { SidebarDestination } from "../types/navigation.types";

export const NAV_LINK_BASE =
  "rukh-design-nav-link flex w-full min-h-10 cursor-pointer items-center justify-start gap-2.5 rounded-control border-0 px-2.5 text-left text-sm no-underline transition-colors duration-150 [&_svg]:size-[18px] [&_svg]:shrink-0";

export function navLinkClass(isActive: boolean) {
  return (
    NAV_LINK_BASE +
    (isActive
      ? " is-active bg-primary-soft font-semibold text-primary [&_svg]:text-primary"
      : " bg-transparent text-foreground hover:bg-card [&_svg]:text-muted-foreground")
  );
}

export const PRIMARY_DESTINATIONS: readonly SidebarDestination[] = [
  {
    id: "home",
    label: "Coworker",
    icon: "chat",
    view: "conversations",
    href: "/coworker",
  },
  {
    id: "fly",
    label: "Fly",
    icon: "terminal",
    view: "sandbox",
    href: "/fly",
  },
  {
    id: "writing",
    label: "Writing Assistant",
    icon: "file-text",
    view: "writing",
    href: "/writing",
  },
];

export const WORKSPACE_DESTINATIONS: readonly Omit<
  SidebarDestination,
  "href" | "id"
>[] = [
  { view: "projects", label: "Projects", icon: "folder" },
  { view: "actions", label: "Plugins", icon: "grid" },
  { view: "library", label: "Files", icon: "file-text" },
  { view: "goals", label: "Goals", icon: "target" },
  { view: "automations", label: "Automations", icon: "clock" },
];

export const MORE_VIEWS = [
  "drafts",
  "agent",
  "browser",
  "transactions",
  "negotiations",
] as const;

export const DESKTOP_SIDEBAR_CLASS =
  "rukh-design-sidebar min-h-0 gap-0 px-3 pb-5 pt-6 flex h-full w-[248px] shrink-0 flex-col overflow-y-auto border-r border-border bg-muted max-[900px]:hidden [&.is-compact_.rukh-design-new]:w-11 [&.is-compact_.rukh-design-new]:px-0 [&.is-compact_.rukh-design-nav-link]:w-11 [&.is-compact_.rukh-design-nav-link]:px-0 [&.is-compact_.rukh-design-brand]:px-0 [&.is-compact_.rukh-design-nav-link]:gap-0 [&.is-compact_.rukh-design-new]:gap-0 [&.is-compact_.rukh-design-account]:justify-center [&.is-compact_.rukh-design-brand]:justify-center [&.is-compact_.rukh-design-brand_strong]:hidden [&.is-compact_.rukh-design-nav-link]:mx-auto [&.is-compact_.rukh-design-nav-link]:justify-center [&.is-compact_.rukh-design-nav-link]:text-[0px] [&.is-compact_.rukh-design-new]:mx-auto [&.is-compact_.rukh-design-new]:justify-center [&.is-compact_.rukh-design-new]:text-[0px] [&.is-compact_.rukh-sidebar-extra]:hidden [&.is-compact_nav]:justify-items-center";

export const MOBILE_SHEET_CLASS =
  "rukh-cw-sidebar rukh-cw-sidebar-open h-dvh w-[min(320px,88vw)] max-w-none gap-0 overflow-y-auto border-border bg-muted p-3 pt-6 text-foreground sm:max-w-none";
