import { Button } from "@rukh/design-system";
import { AppLink } from "../../appNavigation";
import type { ReactNode } from "react";
import type { ConversationRecord } from "@rukh/coworker-client";
import { MAX_FILES, type FlyFile } from "./flyDraft";
import {
  cwFieldLabelClass,
  cwInputClass,
  flyTopBtnClass,
} from "../../uiClasses";

export function FlyExplorer({
  projects,
  selectedProject,
  changeProject,
  runtimeLabel,
  busy,
  flyTasks,
  activeConversationId,
  openTask,
  startNewTask,
  files,
  activeId,
  selectFile,
  createFile,
  removeFile,
  children,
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
  return (
    <aside
      className="rukh-fly-v2-sidebar min-h-0 gap-3.5 p-3.5 row-span-2 flex flex-col overflow-y-auto border-r border-border bg-surface-raised max-[1180px]:col-span-full max-[1180px]:row-auto max-[1180px]:max-h-[340px] max-[1180px]:border-r-0 max-[1180px]:border-b"
      aria-label="Fly file explorer and task history"
    >
      <div className="rukh-fly-v2-sidebar-heading gap-2 flex items-center justify-between">
        <div>
          <span className="font-bold block text-[9px] tracking-[0.14em] text-primary uppercase">
            CODING WORKSPACE
          </span>
          <h2 className="m-0 font-semibold font-display text-[17px] text-foreground">
            Fly
          </h2>
        </div>
        <Button
          className={flyTopBtnClass}
          type="button"
          onClick={startNewTask}
          disabled={Boolean(busy)}
        >
          + New task
        </Button>
      </div>

      <label className={cwFieldLabelClass}>
        Project
        <select
          className={cwInputClass}
          aria-label="Attach saved files to project"
          value={selectedProject}
          onChange={(event) => changeProject(event.target.value)}
          disabled={Boolean(busy)}
        >
          <option value="">Personal workspace</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </label>

      {children}

      <section
        className="rukh-fly-v2-sidebar-section gap-2 pt-3 grid border-t border-border"
        aria-label="Recent coding tasks"
      >
        <div className="rukh-fly-v2-section-title font-bold flex items-center justify-between text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          <span>RECENT TASKS</span>
          <small className="font-mono text-[10px]">{flyTasks.length}</small>
        </div>
        {flyTasks.length ? (
          <ul className="rukh-fly-v2-task-list m-0 gap-1 p-0 grid list-none">
            {flyTasks.map((item) => (
              <li key={item.id}>
                <Button
                  type="button"
                  className={`gap-2 px-2.5 py-2 flex w-full cursor-pointer items-center justify-between rounded-lg border text-left text-[12px] transition-colors ${activeConversationId === item.id ? "is-active border-primary/30 bg-primary-soft text-primary" : "border-transparent bg-transparent text-foreground hover:bg-muted"}`}
                  aria-pressed={activeConversationId === item.id}
                  onClick={() => openTask(item.id)}
                  disabled={Boolean(busy)}
                >
                  <strong className="font-medium truncate">{item.title}</strong>
                  <small className="shrink-0 text-[10px] text-muted-foreground">
                    {new Date(item.updated_at).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </small>
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rukh-fly-v2-sidebar-empty m-0 text-[11px] text-muted-foreground">
            Your coding tasks will appear here.
          </p>
        )}
      </section>

      <section
        className="rukh-fly-v2-sidebar-section rukh-fly-v2-files-section gap-2 pt-3 grid border-t border-border"
        aria-label="Project files"
      >
        <div className="rukh-fly-v2-section-title font-bold flex items-center justify-between text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          <span>FILES</span>
          <div className="gap-1.5 flex items-center">
            <small className="font-mono text-[10px]">
              {files.length}/{MAX_FILES}
            </small>
            <Button
              className="size-5 rounded inline-flex cursor-pointer items-center justify-center border border-border bg-card text-[12px] text-foreground hover:bg-muted disabled:opacity-45"
              type="button"
              aria-label="Create new file"
              onClick={createFile}
              disabled={Boolean(busy) || files.length >= MAX_FILES}
            >
              +
            </Button>
          </div>
        </div>
        <ul className="rukh-fly-v2-file-list m-0 gap-1 p-0 grid list-none">
          {files.map((file) => (
            <li className="gap-1 flex items-center" key={file.id}>
              <Button
                type="button"
                className={`min-w-0 gap-2 px-2 py-1.5 flex flex-1 cursor-pointer items-center rounded-lg border text-left text-[12px] transition-colors ${file.id === activeId ? "is-active border-primary/30 bg-primary-soft text-primary" : "border-transparent bg-transparent text-foreground hover:bg-muted"}`}
                aria-current={file.id === activeId ? "page" : undefined}
                onClick={() => selectFile(file.id)}
                disabled={Boolean(busy)}
              >
                <span className="rukh-fly-v2-file-icon rounded px-1 py-0.5 font-bold shrink-0 bg-muted font-mono text-[9px] text-muted-foreground">
                  {file.name.split(".").pop()?.slice(0, 3).toUpperCase() ??
                    "TXT"}
                </span>
                <span className="min-w-0 flex-1 truncate">{file.name}</span>
                <small className="shrink-0 text-[10px] text-muted-foreground">
                  {file.saved?.sha256 ? "Saved" : "Draft"}
                </small>
              </Button>
              {files.length > 1 && (
                <Button
                  type="button"
                  className="rukh-fly-v2-remove size-6 rounded inline-flex shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent text-muted-foreground hover:bg-destructive-soft hover:text-destructive"
                  aria-label={"Remove " + file.name}
                  onClick={() => removeFile(file.id)}
                  disabled={Boolean(busy)}
                >
                  ×
                </Button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <footer className="rukh-fly-v2-sidebar-footer gap-2.5 pt-3 mt-auto grid border-t border-border">
        <div className="rukh-fly-v2-runtime-card gap-0.5 p-3 grid rounded-xl border border-border bg-card">
          <span className="font-bold text-[9px] tracking-[0.12em] text-primary uppercase">
            CONNECTED RUNTIME
          </span>
          <strong className="text-[12px] text-foreground">
            {runtimeLabel}
          </strong>
          <small className="text-[11px] text-muted-foreground">
            Isolated Python 3.11 execution
          </small>
        </div>
        <p className="m-0 leading-relaxed text-[11px] text-muted-foreground">
          GitHub repository browsing and multi-file source context are available
          when connected. Open Tests to review private repository changes and
          run supported tests.
        </p>
        <AppLink
          className="font-semibold text-[11px] text-primary no-underline hover:underline"
          href="/coworker?view=projects"
        >
          Manage projects ↗
        </AppLink>
      </footer>
    </aside>
  );
}
