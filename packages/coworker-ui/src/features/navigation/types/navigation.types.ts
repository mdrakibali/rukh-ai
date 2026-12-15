import type { CoworkerView } from "@rukh/coworker-client";
import type { IconName } from "@rukh/design-system";

export type NavigationIconName =
  | "chat"
  | "terminal"
  | "file-text"
  | "folder"
  | "grid"
  | "target"
  | "clock"
  | "layout"
  | "chevron"
  | "panel"
  | "activity"
  | "calendar"
  | "globe"
  | "shield"
  | "wallet"
  | "handshake"
  | "menu"
  | "search"
  | "settings"
  | "log-out"
  | "plus"
  | "sliders"
  | "arrow"
  | "arrow-left"
  | "arrow-right";

export type WorkspaceDestinationView = CoworkerView | "writing";

export type NavigationClick = {
  button?: number;
  metaKey?: boolean;
  altKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  defaultPrevented?: boolean;
  preventDefault: () => void;
};

export type SidebarDestination = {
  id: string;
  label: string;
  icon: NavigationIconName;
  view: WorkspaceDestinationView;
  href: string;
};

export type CatalogNavigationItem = {
  id: string;
  label: string;
  icon: string;
  group: string;
  view: string;
};

export const navigationIconNames: Record<NavigationIconName, IconName | null> =
  {
    chat: "chat",
    terminal: "terminal",
    "file-text": "file-text",
    folder: "folder",
    grid: "grid",
    target: "target",
    clock: "clock",
    layout: "layout",
    chevron: "chevron-right",
    panel: "panel-left",
    activity: "activity",
    calendar: "calendar",
    globe: "globe",
    shield: "shield",
    wallet: "wallet",
    handshake: "handshake",
    menu: "menu",
    search: "search",
    settings: "settings",
    "log-out": "log-out",
    plus: "plus",
    sliders: null,
    arrow: null,
    "arrow-left": null,
    "arrow-right": null,
  };
