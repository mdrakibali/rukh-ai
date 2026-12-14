import NavigationIcon from "./WorkspaceNavigationIcon";
import type { CoworkerView } from "@rukh/coworker-client";
import { coworkerNavigation } from "./navigation.mjs";

export default function WorkspaceNavigation({ active, onNavigate, writingHref = "/writing", settingsInFooter = false }: {
  active: CoworkerView | "writing";
  onNavigate: (view: CoworkerView) => void;
  writingHref?: string;
  settingsInFooter?: boolean;
}) {
  function item(view: CoworkerView, label: string, icon: string) {
    return <button key={view} type="button" className={"rukh-design-nav-link" + (active === view ? " is-active" : "")} aria-current={active === view ? "page" : undefined} onClick={() => onNavigate(view)}><NavigationIcon name={icon} />{label}</button>;
  }
  return <>
    <nav aria-label="Primary workspace navigation">
      <a href="/coworker" className={"rukh-design-nav-link" + (active === "conversations" ? " is-active" : "")} aria-current={active === "conversations" ? "page" : undefined}><NavigationIcon name="chat" />Coworker</a>
      <a href="/fly" className={"rukh-design-nav-link" + (active === "sandbox" ? " is-active" : "")} aria-current={active === "sandbox" ? "page" : undefined}><NavigationIcon name="terminal" />Fly</a>
      <a href={writingHref} className={"rukh-design-nav-link" + (active === "writing" ? " is-active" : "")} aria-current={active === "writing" ? "page" : undefined}><NavigationIcon name="file-text" />Writing Assistant</a>
      {item("projects", "Projects", "folder")}
      {item("actions", "Plugins", "grid")}
    </nav>
    <nav className="mt-7 [&_.rukh-design-nav-link]:min-h-[34px] [&_.rukh-design-nav-link]:mb-[5px] [&_.rukh-design-nav-link]:text-[13px]" aria-label="Workspace tools">
      <span className="block p-3 text-[10px] font-bold text-muted-foreground">WORKSPACE</span>
      {item("library", "Files", "file-text")}
      {item("goals", "Goals", "target")}
      {item("automations", "Automations", "clock")}
    </nav>
    {!settingsInFooter && <button type="button" className="mx-3 mt-3 w-fit border-0 bg-transparent p-0 text-[12px] text-muted-foreground cursor-pointer hover:text-foreground" onClick={() => onNavigate("settings")}>Settings</button>}
    <details className="rukh-design-more-tools mx-3 mb-4 mt-2 text-[11px] text-muted-foreground">
      <summary className="cursor-pointer py-1.5">More tools</summary>
      <nav className="pt-2 [&_.rukh-design-nav-link]:text-[12px]" aria-label="Additional tools">{coworkerNavigation.filter(value => ["drafts", "agent", "browser", "transactions", "negotiations"].includes(value.view)).map(value => item(value.view as CoworkerView, value.label, value.icon))}</nav>
    </details>
  </>;
}
