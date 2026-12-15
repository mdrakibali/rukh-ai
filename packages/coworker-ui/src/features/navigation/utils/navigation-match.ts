import type { CoworkerView } from "@rukh/coworker-client";
import { getInitialCoworkerViewFromLocation } from "../../../navigation.mjs";
import { MORE_VIEWS } from "../constants/navigation.constants";
import type {
  CatalogNavigationItem,
  NavigationClick,
  SidebarDestination,
  WorkspaceDestinationView,
} from "../types/navigation.types";

export function navigationHref(view: string, writingHref = "/writing") {
  if (view === "writing") return writingHref;
  if (view === "sandbox") return "/fly";
  if (view === "conversations") return "/coworker";
  return `/coworker?view=${encodeURIComponent(view)}`;
}

export function activeWorkspaceView(
  pathname: string,
  search: string,
): WorkspaceDestinationView {
  const path =
    String(pathname ?? "/")
      .split(/[?#]/, 1)[0]
      .replace(/\/+$/, "") || "/";
  if (path === "/writing" || path.startsWith("/writing/")) return "writing";
  return getInitialCoworkerViewFromLocation(path, search ?? "");
}

export function isWorkspaceDestinationActive(
  view: WorkspaceDestinationView,
  pathname: string,
  search: string,
) {
  return activeWorkspaceView(pathname, search) === view;
}

export function isModifiedNavigationClick(event: NavigationClick) {
  return (
    (event.button !== undefined && event.button !== 0) ||
    Boolean(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey)
  );
}

export function moreDestinations(
  catalog: readonly CatalogNavigationItem[],
): SidebarDestination[] {
  const allowed = new Set<string>(MORE_VIEWS);
  return catalog
    .filter((item) => allowed.has(item.view))
    .map((item) => ({
      id: item.id,
      label: item.label,
      icon: item.icon as SidebarDestination["icon"],
      view: item.view as CoworkerView,
      href: navigationHref(item.view),
    }));
}
