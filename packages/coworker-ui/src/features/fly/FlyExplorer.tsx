import type { ReactNode } from "react";
import type { ConversationRecord } from "@rukh/coworker-client";
import { MAX_FILES, type FlyFile } from "./flyDraft";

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
  return <aside className="rukh-fly-v2-sidebar" aria-label="Fly file explorer and task history">
        <div className="rukh-fly-v2-sidebar-heading">
          <div><span>CODING WORKSPACE</span><h2>Fly</h2></div>
          <button type="button" onClick={startNewTask} disabled={Boolean(busy)}>+ New task</button>
        </div>

        <label className="rukh-fly-v2-project-label">Project
          <select aria-label="Attach saved files to project" value={selectedProject} onChange={event => changeProject(event.target.value)} disabled={Boolean(busy)}>
            <option value="">Personal workspace</option>
            {projects.map(project => <option key={project.id} value={project.id}>{project.name}</option>)}
          </select>
        </label>

        {children}

        <section className="rukh-fly-v2-sidebar-section" aria-label="Recent coding tasks">
          <div className="rukh-fly-v2-section-title"><span>RECENT TASKS</span><small>{flyTasks.length}</small></div>
          {flyTasks.length ? <ul className="rukh-fly-v2-task-list">
            {flyTasks.map(item => <li key={item.id}>
              <button type="button" className={activeConversationId === item.id ? "is-active" : ""} aria-pressed={activeConversationId === item.id} onClick={() => openTask(item.id)} disabled={Boolean(busy)}>
                <strong>{item.title}</strong>
                <small>{new Date(item.updated_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</small>
              </button>
            </li>)}
          </ul> : <p className="rukh-fly-v2-sidebar-empty">Your coding tasks will appear here.</p>}
        </section>

        <section className="rukh-fly-v2-sidebar-section rukh-fly-v2-files-section" aria-label="Project files">
          <div className="rukh-fly-v2-section-title"><span>FILES</span><div><small>{files.length}/{MAX_FILES}</small><button type="button" aria-label="Create new file" onClick={createFile} disabled={Boolean(busy) || files.length >= MAX_FILES}>+</button></div></div>
          <ul className="rukh-fly-v2-file-list">{files.map(file => <li key={file.id}>
            <button type="button" className={file.id === activeId ? "is-active" : ""} aria-current={file.id === activeId ? "page" : undefined} onClick={() => selectFile(file.id)} disabled={Boolean(busy)}>
              <span className="rukh-fly-v2-file-icon">{file.name.split(".").pop()?.slice(0, 3).toUpperCase() ?? "TXT"}</span>
              <span>{file.name}</span>
              <small>{file.saved?.sha256 ? "Saved" : "Draft"}</small>
            </button>
            {files.length > 1 && <button type="button" className="rukh-fly-v2-remove" aria-label={"Remove " + file.name} onClick={() => removeFile(file.id)} disabled={Boolean(busy)}>×</button>}
          </li>)}</ul>
        </section>

        <footer className="rukh-fly-v2-sidebar-footer">
          <div className="rukh-fly-v2-runtime-card">
            <span>CONNECTED RUNTIME</span>
            <strong>{runtimeLabel}</strong>
            <small>Isolated Python 3.11 execution</small>
          </div>
          <p>GitHub repository browsing and multi-file source context are available when connected. Open Tests to review private repository changes and run supported tests.</p>
          <a href="/coworker?view=projects">Manage projects ↗</a>
        </footer>
  </aside>;

}
