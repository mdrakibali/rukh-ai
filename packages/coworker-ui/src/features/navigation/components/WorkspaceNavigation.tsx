import { useEffect, useRef, useState } from "react";
import type { CoworkerView } from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import { coworkerNavigation } from "../../../navigation.mjs";
import {
  PRIMARY_DESTINATIONS,
  WORKSPACE_DESTINATIONS,
} from "../constants/navigation.constants";
import type {
  NavigationIconName,
  WorkspaceDestinationView,
} from "../types/navigation.types";
import { moreDestinations, navigationHref } from "../utils/navigation-match";
import { NavigationGroup } from "./NavigationGroup";
import { WorkspaceNavLink } from "./WorkspaceNavLink";
import WorkspaceNavigationIcon from "./WorkspaceNavigationIcon";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";

export default function WorkspaceNavigation({
  active,
  onNavigate,
  writingHref = "/writing",
  settingsInFooter = false,
  collapsible = false,
  showMore = true,
}: {
  active: WorkspaceDestinationView;
  onNavigate: (view: CoworkerView) => void;
  writingHref?: string;
  settingsInFooter?: boolean;
  collapsible?: boolean;
  showMore?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const workspaceActive = WORKSPACE_DESTINATIONS.some(
    (item) => item.view === active,
  );
  const moreItems = moreDestinations(coworkerNavigation);
  const moreActive = moreItems.some((item) => item.view === active);
  const [workspaceOpen, setWorkspaceOpen] = useState(workspaceActive);
  const [moreOpen, setMoreOpen] = useState(moreActive);

  useEffect(() => {
    if (workspaceActive) setWorkspaceOpen(true);
  }, [workspaceActive]);
  useEffect(() => {
    if (moreActive) setMoreOpen(true);
  }, [moreActive]);

  useEffect(() => {
    const aside = frameRef.current?.closest("aside");
    if (!aside || !collapsible) return;
    aside.classList.toggle("is-compact", compact);
    aside.classList.toggle("w-[248px]", !compact);
    aside.classList.toggle("min-[901px]:w-[4.75rem]", compact);
    aside.style.position = "relative";
    const brand = aside.querySelector<HTMLElement>(".rukh-design-brand");
    if (!brand) return;
    brand.style.paddingRight = compact ? "" : "2.5rem";
    const expand = (event: Event) => {
      if (!aside.classList.contains("is-compact")) return;
      event.preventDefault();
      event.stopPropagation();
      setCompact(false);
    };
    brand.addEventListener("click", expand, true);
    if (compact) {
      brand.setAttribute("aria-label", "Expand sidebar");
      brand.setAttribute("title", "Expand sidebar");
    } else {
      brand.removeAttribute("aria-label");
      brand.removeAttribute("title");
    }
    return () => {
      brand.removeEventListener("click", expand, true);
      brand.removeAttribute("aria-label");
      brand.removeAttribute("title");
      brand.style.paddingRight = "";
    };
  }, [collapsible, compact]);

  function destination(
    view: CoworkerView,
    label: string,
    icon: NavigationIconName,
  ) {
    return (
      <WorkspaceNavLink
        key={view}
        href={navigationHref(view, writingHref)}
        label={label}
        icon={icon}
        active={active === view}
        onActivate={() => onNavigate(view)}
      />
    );
  }

  const workspaceItems = WORKSPACE_DESTINATIONS.map((item) =>
    destination(item.view as CoworkerView, item.label, item.icon),
  );
  const extraItems = moreItems.map((item) =>
    destination(item.view as CoworkerView, item.label, item.icon),
  );

  return (
    <div ref={frameRef}>
      {collapsible && !compact && (
        <Button
          type="button"
          variant="ghost"
          className="top-6 right-3 size-8 [&_svg]:size-4 absolute z-[1] flex cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-foreground hover:bg-card"
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
          onClick={() => setCompact(true)}
        >
          <WorkspaceNavigationIcon name="panel" />
        </Button>
      )}
      <WorkspaceSwitcher
        items={PRIMARY_DESTINATIONS}
        active={active}
        writingHref={writingHref}
      />
      {compact ? (
        <nav
          className="mt-2 gap-2 grid justify-items-center"
          aria-label="Workspace tools"
        >
          {workspaceItems}
          {showMore ? extraItems : null}
        </nav>
      ) : (
        <NavigationGroup
          className="mt-1.5 motion-reduce:[&_svg]:transition-none [&_svg:last-of-type]:transition-transform [&[open]>summary>svg:last-of-type]:rotate-90"
          label="Workspace"
          icon="layout"
          open={workspaceOpen}
          onToggle={setWorkspaceOpen}
          navLabel="Workspace tools"
        >
          {workspaceItems}
        </NavigationGroup>
      )}
      {!compact && showMore && (
        <NavigationGroup
          className="rukh-design-more-tools mt-2 text-xs text-muted-foreground"
          summaryClassName="rukh-nav-section min-h-8 px-2.5 flex cursor-pointer list-none items-center rounded-control hover:bg-card [&::-webkit-details-marker]:hidden"
          label="More tools"
          open={moreOpen}
          onToggle={setMoreOpen}
          navLabel="Additional tools"
        >
          {extraItems}
        </NavigationGroup>
      )}
      {!settingsInFooter && !compact && (
        <WorkspaceNavLink
          href={navigationHref("settings")}
          label="Settings"
          active={active === "settings"}
          className="mt-3 px-2.5 w-fit cursor-pointer border-0 bg-transparent text-xs text-muted-foreground no-underline hover:text-foreground"
          onActivate={() => onNavigate("settings")}
        />
      )}
    </div>
  );
}
