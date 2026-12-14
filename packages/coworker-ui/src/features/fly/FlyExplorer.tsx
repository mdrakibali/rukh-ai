import type { ReactNode } from "react";
import type { ConversationRecord } from "@rukh/coworker-client";
import { MAX_FILES, type FlyFile } from "./flyDraft";
import { cwFieldLabelClass, cwInputClass, flyTopBtnClass } from "../../uiClasses";

export function FlyExplorer({
  projects, selectedProject, changeProject, runtimeLabel, busy, flyTasks, activeConversationId,
  openTask, startNewTask, files, activeId, selectFile, createFile, removeFile, children,
}: {
  projects: { id: string; name: string }[];
  selectedProject: string;
  changeProject(id: string): void;
  runtimeLabel: string;
  busy: string;
  flyTasks: ConversationRecord[];
  activeConversationId: string;
  openTask(id: string): void;
  startNewTask(): void;
  files: FlyFile[];
  activeId?: string;
  selectFile(id: string): void;
  createFile(): void;
  removeFile(id: string): void;
  children: ReactNode;
}) {
  return <aside className="rukh-fly-v2-sidebar row-span-2 flex min-h-0 flex-col gap-3.5 overflow-y-auto border-r border-border bg-surface-raised p-3.5 max-[1180px]:col-span-full max-[1180px]:row-auto max-[1180px]:max-h-[340px] max-[1180px]:border-r-0 max-[1180px]:border-b" aria-label="Fly file explorer and task history">
    <div className="rukh-fly-v2-sidebar-heading flex items-center justify-between gap-2">
      <div><span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-primary">CODING WORKSPACE</span><h2 className="m-0 font-display text-[17px] font-semibold text-foreground">Fly</h2></div>
      <button className={flyTopBtnClass} type="button" onClick={startNewTask} disabled={Boolean(busy)}>+ New task</button>
    </div>

    <label className={cwFieldLabelClass}>Project
      <select className={cwInputClass} aria-label="Attach saved files to project" value={selectedProject} onChange={event => changeProject(event.target.value)} disabled={Boolean(busy)}>
        <option value="">Personal workspace</option>
        {projects.map(project => <option key={project.id} value={project.id}>{project.name}</option>)}
      </select>
    </label>

    {children}

    <section className="rukh-fly-v2-sidebar-section grid gap-2 border-t border-border pt-3" aria-label="Recent coding tasks">
      <div className="rukh-fly-v2-section-title flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground"><span>RECENT TASKS</span><small className="font-mono text-[10px]">{flyTasks.length}</small></div>
      {flyTasks.length ? <ul className="rukh-fly-v2-task-list m-0 grid list-none gap-1 p-0">
        {flyTasks.map(item => <li key={item.id}>
          <button type="button" className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] cursor-pointer transition-colors ${activeConversationId === item.id ? "is-active border-primary/30 bg-primary-soft text-primary" : "border-transparent bg-transparent text-foreground hover:bg-muted"}`} aria-pressed={activeConversationId === item.id} onClick={() => openTask(item.id)} disabled={Boolean(busy)}>
            <strong className="truncate font-medium">{item.title}</strong>
            <small className="shrink-0 text-[10px] text-muted-foreground">{new Date(item.updated_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</small>
          </button>
        </li>)}
      </ul> : <p className="rukh-fly-v2-sidebar-empty m-0 text-[11px] text-muted-foreground">Your coding tasks will appear here.</p>}
    </section>

    <section className="rukh-fly-v2-sidebar-section rukh-fly-v2-files-section grid gap-2 border-t border-border pt-3" aria-label="Project files">
      <div className="rukh-fly-v2-section-title flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground"><span>FILES</span><div className="flex items-center gap-1.5"><small className="font-mono text-[10px]">{files.length}/{MAX_FILES}</small><button className="inline-flex size-5 items-center justify-center rounded border border-border bg-card text-[12px] text-foreground cursor-pointer hover:bg-muted disabled:opacity-45" type="button" aria-label="Create new file" onClick={createFile} disabled={Boolean(busy) || files.length >= MAX_FILES}>+</button></div></div>
      <ul className="rukh-fly-v2-file-list m-0 grid list-none gap-1 p-0">{files.map(file => <li className="flex items-center gap-1" key={file.id}>
        <button type="button" className={`flex min-w-0 flex-1 items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[12px] cursor-pointer transition-colors ${file.id === activeId ? "is-active border-primary/30 bg-primary-soft text-primary" : "border-transparent bg-transparent text-foreground hover:bg-muted"}`} aria-current={file.id === activeId ? "page" : undefined} onClick={() => selectFile(file.id)} disabled={Boolean(busy)}>
          <span className="rukh-fly-v2-file-icon shrink-0 rounded bg-muted px-1 py-0.5 font-mono text-[9px] font-bold text-muted-foreground">{file.name.split(".").pop()?.slice(0, 3).toUpperCase() ?? "TXT"}</span>
          <span className="min-w-0 flex-1 truncate">{file.name}</span>
          <small className="shrink-0 text-[10px] text-muted-foreground">{file.saved?.sha256 ? "Saved" : "Draft"}</small>
        </button>
        {files.length > 1 && <button type="button" className="rukh-fly-v2-remove inline-flex size-6 shrink-0 items-center justify-center rounded border-0 bg-transparent text-muted-foreground cursor-pointer hover:bg-destructive-soft hover:text-destructive" aria-label={"Remove " + file.name} onClick={() => removeFile(file.id)} disabled={Boolean(busy)}>×</button>}
      </li>)}</ul>
    </section>

    <footer className="rukh-fly-v2-sidebar-footer mt-auto grid gap-2.5 border-t border-border pt-3">
      <div className="rukh-fly-v2-runtime-card grid gap-0.5 rounded-xl border border-border bg-card p-3">
        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-primary">CONNECTED RUNTIME</span>
        <strong className="text-[12px] text-foreground">{runtimeLabel}</strong>
        <small className="text-[11px] text-muted-foreground">Isolated Python 3.11 execution</small>
      </div>
      <p className="m-0 text-[11px] leading-relaxed text-muted-foreground">GitHub repository browsing and multi-file source context are available when connected. Open Tests to review private repository changes and run supported tests.</p>
      <a className="text-[11px] font-semibold text-primary no-underline hover:underline" href="/coworker?view=projects">Manage projects ↗</a>
    </footer>
  </aside>;

}
