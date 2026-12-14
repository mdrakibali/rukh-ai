import { Button } from "@rukh/design-system";
import { AppLink } from "./appNavigation";
import NavigationIcon from "./WorkspaceNavigationIcon";
import type { CoworkerView } from "@rukh/coworker-client";
import { coworkerNavigation } from "./navigation.mjs";

export default function WorkspaceNavigation({
  active,
  onNavigate,
  writingHref = "/writing",
  settingsInFooter = false,
}: {
  active: CoworkerView | "writing";
  onNavigate: (view: CoworkerView) => void;
  writingHref?: string;
  settingsInFooter?: boolean;
}) {
  function item(view: CoworkerView, label: string, icon: string) {
    const isActive = active === view;
    return (
      <Button
        key={view}
        type="button"
        className={`rukh-design-nav-link px-3 mb-[6px] flex min-h-[40px] w-full cursor-pointer items-center gap-[15px] rounded-[9px] border-0 py-[10px] text-left text-[14px] no-underline transition-colors duration-150 [&_svg]:size-[19px] [&_svg]:shrink-0 ${isActive ? "is-active font-semibold bg-primary-soft text-primary [&_svg]:text-primary" : "bg-transparent text-foreground hover:bg-primary-soft [&_svg]:text-muted-foreground"}`}
        aria-current={isActive ? "page" : undefined}
        onClick={() => onNavigate(view)}
      >
        <NavigationIcon name={icon} />
        {label}
      </Button>
    );
  }
  const linkClass = (isActive: boolean) =>
    `rukh-design-nav-link flex items-center gap-[15px] w-full min-h-[40px] mb-[6px] px-3 py-[10px] border-0 rounded-[9px] text-left text-[14px] no-underline cursor-pointer transition-colors duration-150 [&_svg]:size-[19px] [&_svg]:shrink-0 ${isActive ? "is-active bg-primary-soft text-primary font-semibold [&_svg]:text-primary" : "bg-transparent text-foreground hover:bg-primary-soft [&_svg]:text-muted-foreground"}`;
  return (
    <>
      <nav aria-label="Primary workspace navigation">
        <AppLink
          href="/coworker"
          className={linkClass(active === "conversations")}
          aria-current={active === "conversations" ? "page" : undefined}
        >
          <NavigationIcon name="chat" />
          Coworker
        </AppLink>
        <AppLink
          href="/fly"
          className={linkClass(active === "sandbox")}
          aria-current={active === "sandbox" ? "page" : undefined}
        >
          <NavigationIcon name="terminal" />
          Fly
        </AppLink>
        <AppLink
          href={writingHref}
          className={linkClass(active === "writing")}
          aria-current={active === "writing" ? "page" : undefined}
        >
          <NavigationIcon name="file-text" />
          Writing Assistant
        </AppLink>
        {item("projects", "Projects", "folder")}
        {item("actions", "Plugins", "grid")}
      </nav>
      <nav
        className="mt-7 [&_.rukh-design-nav-link]:mb-[5px] [&_.rukh-design-nav-link]:min-h-[34px] [&_.rukh-design-nav-link]:text-[13px]"
        aria-label="Workspace tools"
      >
        <span className="p-3 font-bold block text-[10px] text-muted-foreground">
          WORKSPACE
        </span>
        {item("library", "Files", "file-text")}
        {item("goals", "Goals", "target")}
        {item("automations", "Automations", "clock")}
      </nav>
      {!settingsInFooter && (
        <Button
          type="button"
          className="mx-3 mt-3 p-0 w-fit cursor-pointer border-0 bg-transparent text-[12px] text-muted-foreground hover:text-foreground"
          onClick={() => onNavigate("settings")}
        >
          Settings
        </Button>
      )}
      <details className="rukh-design-more-tools mx-3 mb-4 mt-2 text-[11px] text-muted-foreground">
        <summary className="py-1.5 cursor-pointer">More tools</summary>
        <nav
          className="pt-2 [&_.rukh-design-nav-link]:text-[12px]"
          aria-label="Additional tools"
        >
          {coworkerNavigation
            .filter((value) =>
              [
                "drafts",
                "agent",
                "browser",
                "transactions",
                "negotiations",
              ].includes(value.view),
            )
            .map((value) =>
              item(value.view as CoworkerView, value.label, value.icon),
            )}
        </nav>
      </details>
    </>
  );
}
