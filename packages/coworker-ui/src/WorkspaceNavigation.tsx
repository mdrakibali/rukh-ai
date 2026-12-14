import { useEffect, useRef, useState } from "react";
import { Button } from "@rukh/design-system";
import type { CoworkerView } from "@rukh/coworker-client";
import { AppLink } from "./appNavigation";
import { coworkerNavigation } from "./navigation.mjs";
import NavigationIcon from "./WorkspaceNavigationIcon";

const workspaceViews = [
  "projects",
  "actions",
  "library",
  "goals",
  "automations",
] as const;

const moreViews = [
  "drafts",
  "agent",
  "browser",
  "transactions",
  "negotiations",
];

function linkClass(isActive: boolean) {
  return (
    "rukh-design-nav-link flex w-full min-h-10 cursor-pointer items-center justify-start gap-2.5 rounded-control border-0 px-2.5 text-left text-sm no-underline transition-colors duration-150 [&_svg]:size-[18px] [&_svg]:shrink-0 " +
    (isActive
      ? "is-active bg-primary-soft font-semibold text-primary [&_svg]:text-primary"
      : "bg-transparent text-foreground hover:bg-card [&_svg]:text-muted-foreground")
  );
}

export default function WorkspaceNavigation({
  active,
  onNavigate,
  writingHref = "/writing",
  settingsInFooter = false,
  collapsible = false,
  showMore = true,
}: {
  active: CoworkerView | "writing";
  onNavigate: (view: CoworkerView) => void;
  writingHref?: string;
  settingsInFooter?: boolean;
  collapsible?: boolean;
  showMore?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const workspaceActive = workspaceViews.some((view) => view === active);
  const [workspaceOpen, setWorkspaceOpen] = useState(workspaceActive);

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

  function item(view: CoworkerView, label: string, icon: string) {
    const isActive = active === view;
    return (
      <Button
        key={view}
        type="button"
        variant="ghost"
        className={linkClass(isActive)}
        aria-current={isActive ? "page" : undefined}
        title={label}
        disabled={false}
        onClick={() => onNavigate(view)}
      >
        <NavigationIcon name={icon} />
        {label}
      </Button>
    );
  }

  const moreItems = coworkerNavigation.filter((value) =>
    moreViews.includes(value.view),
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
          <NavigationIcon name="panel" />
        </Button>
      )}
      <nav className="gap-1.5 grid" aria-label="Primary workspace navigation">
        <AppLink
          href="/coworker"
          className={linkClass(active === "conversations")}
          aria-current={active === "conversations" ? "page" : undefined}
          title="Coworker"
        >
          <NavigationIcon name="chat" />
          Coworker
        </AppLink>
        <AppLink
          href="/fly"
          className={linkClass(active === "sandbox")}
          aria-current={active === "sandbox" ? "page" : undefined}
          title="Fly"
        >
          <NavigationIcon name="terminal" />
          Fly
        </AppLink>
        <AppLink
          href={writingHref}
          className={linkClass(active === "writing")}
          aria-current={active === "writing" ? "page" : undefined}
          title="Writing Assistant"
        >
          <NavigationIcon name="file-text" />
          Writing Assistant
        </AppLink>
      </nav>
      {compact ? (
        <nav
          className="mt-2 gap-2 grid justify-items-center"
          aria-label="Workspace tools"
        >
          {item("projects", "Projects", "folder")}
          {item("actions", "Plugins", "grid")}
          {item("library", "Files", "file-text")}
          {item("goals", "Goals", "target")}
          {item("automations", "Automations", "clock")}
          {showMore &&
            moreItems.map((value) =>
              item(value.view as CoworkerView, value.label, value.icon),
            )}
        </nav>
      ) : (
        <details
          className="mt-1.5 motion-reduce:[&_svg]:transition-none [&_svg:last-of-type]:transition-transform [&[open]>summary>svg:last-of-type]:rotate-90"
          open={workspaceOpen}
          onToggle={(event) => setWorkspaceOpen(event.currentTarget.open)}
        >
          <summary className="rukh-nav-section min-h-10 gap-2.5 px-2.5 font-medium flex cursor-pointer list-none items-center rounded-control text-left text-sm text-muted-foreground hover:bg-card hover:text-foreground [&_svg]:size-[18px] [&_svg]:shrink-0 [&::-webkit-details-marker]:hidden">
            <NavigationIcon name="layout" />
            <span className="flex-1">Workspace</span>
            <NavigationIcon name="chevron" />
          </summary>
          <nav
            className="mt-1.5 gap-1.5 grid justify-items-start"
            aria-label="Workspace tools"
          >
            {item("projects", "Projects", "folder")}
            {item("actions", "Plugins", "grid")}
            {item("library", "Files", "file-text")}
            {item("goals", "Goals", "target")}
            {item("automations", "Automations", "clock")}
          </nav>
        </details>
      )}
      {!compact && showMore && (
        <details className="rukh-design-more-tools mt-2 text-xs text-muted-foreground">
          <summary className="rukh-nav-section min-h-8 px-2.5 flex cursor-pointer list-none items-center rounded-control hover:bg-card [&::-webkit-details-marker]:hidden">
            More tools
          </summary>
          <nav
            className="mt-1.5 gap-1.5 grid justify-items-start"
            aria-label="Additional tools"
          >
            {moreItems.map((value) =>
              item(value.view as CoworkerView, value.label, value.icon),
            )}
          </nav>
        </details>
      )}
      {!settingsInFooter && !compact && (
        <Button
          type="button"
          className="mt-3 px-2.5 w-fit cursor-pointer border-0 bg-transparent text-xs text-muted-foreground hover:text-foreground"
          onClick={() => onNavigate("settings")}
        >
          Settings
        </Button>
      )}
    </div>
  );
}
