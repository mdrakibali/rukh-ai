import { navLinkClass } from "../constants/navigation.constants";
import type {
  SidebarDestination,
  WorkspaceDestinationView,
} from "../types/navigation.types";
import { WorkspaceNavLink } from "./WorkspaceNavLink";

export function WorkspaceSwitcher({
  items,
  active,
  writingHref,
}: {
  items: readonly SidebarDestination[];
  active: WorkspaceDestinationView;
  writingHref: string;
}) {
  return (
    <nav className="gap-1.5 grid" aria-label="Primary workspace navigation">
      {items.map((item) => (
        <WorkspaceNavLink
          key={item.id}
          href={item.view === "writing" ? writingHref : item.href}
          label={item.label}
          icon={item.icon}
          active={active === item.view}
          className={navLinkClass(active === item.view)}
        />
      ))}
    </nav>
  );
}
