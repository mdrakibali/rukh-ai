import { useRef, type ChangeEvent } from "react";
import type {
  ConversationRecord,
  ProjectDetail,
  ProjectResource,
  SourceDocument,
} from "@rukh/coworker-client";
import NavigationIcon from "../../WorkspaceNavigationIcon";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwInputClass,
  cwNoticeClass,
  cwPrimaryCompactClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "../../uiClasses";
export function updatedLabel(value: string) {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return "Recently updated";
  const date = new Date(timestamp);
  const today = new Date();
  const dayNumber = (day: Date) =>
    Date.UTC(day.getFullYear(), day.getMonth(), day.getDate());
  const age = Math.floor((dayNumber(today) - dayNumber(date)) / 86400000);
  if (age === 0) return "today";
  if (age === 1) return "yesterday";
  if (age > 1 && age < 7)
    return new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(date);
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(date);
}

export type ProjectTab = "overview" | "chats" | "files";

export function ProjectDetailPanel({
  project,
  activeTab,
  setActiveTab,
  backToProjects,
  editProject,
  confirmDelete,
  refreshProject,
  chats,
  files,
  resource,
  setResource,
  link,
  unlink,
  uploadFile,
  error,
  notice,
  busy,
}: {
  project: ProjectDetail;
  activeTab: ProjectTab;
  setActiveTab(tab: ProjectTab): void;
  backToProjects(): void;
  editProject(): void;
  confirmDelete(): void;
  refreshProject(): void;
  chats: ConversationRecord[];
  files: SourceDocument[];
  resource: string;
  setResource(value: string): void;
  link(): Promise<void>;
  unlink(type: "conversation" | "document", id: string): Promise<void>;
  uploadFile(event: ChangeEvent<HTMLInputElement>): Promise<void>;
  error: string;
  notice: string;
  busy: boolean;
}) {
  const uploadRef = useRef<HTMLInputElement>(null);
  const projectChats = project.resources.filter(
    (item) => item.resource_type === "conversation",
  );
  const projectFiles = project.resources.filter(
    (item) => item.resource_type === "document",
  );
  const recentChats = projectChats
    .map((item) => ({
      ...item,
      updated_at:
        chats.find((chat) => chat.id === item.resource_id)?.updated_at ??
        project.updated_at,
    }))
    .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
  const availableChats = chats.filter(
    (item) =>
      !project.resources.some(
        (link) =>
          link.resource_type === "conversation" && link.resource_id === item.id,
      ),
  );
  const availableFiles = files.filter(
    (item) =>
      !project.resources.some(
        (link) =>
          link.resource_type === "document" && link.resource_id === item.id,
      ),
  );

  const panelClass =
    "min-w-0 rounded-[15px] border border-border bg-card p-5 max-[640px]:p-4";
  const rowClass =
    "flex min-w-0 items-center gap-3 border-b border-border py-[13px] last:border-b-0 max-[640px]:gap-[9px]";
  const iconWrapClass =
    "grid size-9 shrink-0 place-items-center rounded-[10px] bg-muted text-primary [&_svg]:size-[18px]";
  const emptyInlineClass =
    "flex flex-col items-center px-3 pb-[18px] pt-6 text-center";
  const emptyIconClass =
    "mb-2.5 grid size-[38px] place-items-center rounded-[11px] bg-muted text-muted-foreground [&_svg]:size-[19px]";
  const emptyCtaClass =
    "inline-flex min-h-[34px] items-center justify-center rounded-[9px] border border-border bg-card px-[11px] py-[7px] text-[11px] font-semibold text-primary no-underline cursor-pointer hover:bg-primary-soft";

  function conversationRow(item: ProjectResource) {
    return (
      <li className={rowClass} key={item.resource_id}>
        <span className={iconWrapClass}>
          <NavigationIcon name="chat" />
        </span>
        <div className="min-w-0 gap-1 flex flex-1 flex-col">
          <a
            className="font-semibold truncate text-[12px] text-primary no-underline hover:underline"
            href={
              "/coworker?conversation=" +
              encodeURIComponent(item.resource_id) +
              "&project=" +
              encodeURIComponent(project.id)
            }
          >
            {item.title}
          </a>
          <small className="text-[10px] text-muted-foreground">
            Conversation
          </small>
        </div>
        <Button
          type="button"
          className={`${cwTextBtnClass} p-1.5 shrink-0 text-[10px]`}
          disabled={busy}
          aria-label={"Remove " + item.title + " from project"}
          onClick={() => {
            void unlink("conversation", item.resource_id);
          }}
        >
          Remove
        </Button>
      </li>
    );
  }

  function fileRow(item: ProjectResource) {
    const source = files.find((file) => file.id === item.resource_id);
    return (
      <li className={rowClass} key={item.resource_id}>
        <span className={iconWrapClass}>
          <NavigationIcon name="file-text" />
        </span>
        <div className="min-w-0 gap-1 flex flex-1 flex-col">
          <strong className="font-semibold truncate text-[12px] text-foreground">
            {item.title}
          </strong>
          <small className="text-[10px] text-muted-foreground">
            {source
              ? Math.ceil(source.byte_size / 1024) + " KB · " + source.state
              : "Project file"}
          </small>
        </div>
        <Button
          type="button"
          className={`${cwTextBtnClass} p-1.5 shrink-0 text-[10px]`}
          disabled={busy}
          aria-label={"Remove " + item.title + " from project"}
          onClick={() => {
            void unlink("document", item.resource_id);
          }}
        >
          Remove
        </Button>
      </li>
    );
  }

  const linkExistingWork = (
    <section
      className={`${panelClass} px-5 py-[19px]`}
      aria-label="Add existing work"
    >
      <div className="mb-3.5 gap-3.5 flex items-start justify-between">
        <div>
          <h2 className="m-0 font-semibold text-[15px] text-foreground">
            Bring existing work into this project
          </h2>
          <p className="mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground">
            Link conversations and files already saved in your workspace.
          </p>
        </div>
      </div>
      <div className="gap-3 max-[640px]:gap-2 grid grid-cols-[minmax(160px,.65fr)_minmax(220px,1.5fr)_auto] items-center max-[640px]:grid-cols-1">
        <label
          className="font-semibold text-[12px] text-foreground"
          htmlFor="rukh-project-link-select"
        >
          Link existing work
        </label>
        <select
          id="rukh-project-link-select"
          className={`${cwInputClass} py-2 min-h-[40px] bg-background text-[12px]`}
          value={resource}
          disabled={busy}
          onChange={(event) => setResource(event.target.value)}
        >
          <option value="">Choose a conversation or file</option>
          {availableChats.length > 0 && (
            <optgroup label="Conversations">
              {availableChats.map((item) => (
                <option key={item.id} value={"conversation:" + item.id}>
                  {item.title}
                </option>
              ))}
            </optgroup>
          )}
          {availableFiles.length > 0 && (
            <optgroup label="Files">
              {availableFiles.map((item) => (
                <option key={item.id} value={"document:" + item.id}>
                  {item.filename}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        <Button
          type="button"
          className={`${cwSecondaryBtnClass} max-[640px]:justify-self-start`}
          disabled={busy || !resource}
          onClick={() => {
            void link();
          }}
        >
          Add to project
        </Button>
      </div>
    </section>
  );

  return (
    <>
      <div className="-mt-1 gap-4 max-[640px]:gap-3 mb-[26px] flex items-center justify-between max-[900px]:items-start max-[640px]:flex-col">
        <Button
          type="button"
          className="gap-2 px-2 font-semibold inline-flex min-h-[38px] cursor-pointer items-center rounded-lg border-0 bg-transparent text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground [&_svg]:size-[17px]"
          onClick={backToProjects}
        >
          <NavigationIcon name="arrow-left" />
          All projects
        </Button>
        <div className="flex items-center gap-[9px] max-[640px]:w-full max-[640px]:[&>*]:flex-1">
          <Button
            type="button"
            className={cwSecondaryBtnClass}
            disabled={busy}
            onClick={editProject}
          >
            Edit project
          </Button>
          <a
            className={cwPrimaryCompactClass}
            href={"/coworker?project=" + encodeURIComponent(project.id)}
          >
            + New project chat
          </a>
          <Button
            type="button"
            className="px-3.5 py-2 font-semibold inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-destructive-border bg-card text-[12px] text-destructive hover:bg-destructive-soft disabled:cursor-not-allowed disabled:opacity-65"
            disabled={busy}
            aria-label={"Delete project " + project.name}
            onClick={confirmDelete}
          >
            Delete project
          </Button>
        </div>
      </div>
      <header className="gap-5 rounded-2xl py-6 max-[900px]:gap-3.5 flex items-center border border-border bg-card px-[26px] max-[1050px]:flex-wrap max-[1050px]:items-start max-[900px]:p-[19px] max-[640px]:grid max-[640px]:grid-cols-[46px_minmax(0,1fr)]">
        <span className="grid size-[54px] shrink-0 place-items-center rounded-[15px] bg-primary-soft text-primary max-[900px]:size-[46px] [&_svg]:size-[26px]">
          <NavigationIcon name="folder" />
        </span>
        <div className="min-w-0 flex-1 max-[900px]:basis-[calc(100%-65px)]">
          <span className="mb-1.5 font-bold block text-[10px] tracking-[0.1em] text-muted-foreground">
            PROJECT WORKSPACE
          </span>
          <h1 className="m-0 font-semibold text-[clamp(22px,2.3vw,29px)] tracking-[-0.035em] break-words text-foreground">
            {project.name}
          </h1>
          <p className="mb-0 mt-[7px] text-[13px] leading-[1.6] break-words whitespace-pre-wrap text-muted-foreground">
            {project.description ||
              "Keep the conversations and files for this work together."}
          </p>
        </div>
        <div
          className="max-[640px]:gap-2.5 max-[640px]:pl-0 flex items-center gap-[22px] border-l border-border pl-[22px] max-[1050px]:w-full max-[1050px]:border-t max-[1050px]:border-l-0 max-[1050px]:pt-[15px] max-[1050px]:pl-[74px] max-[900px]:pl-[60px] max-[640px]:col-span-full max-[640px]:justify-between max-[640px]:pt-[13px]"
          aria-label="Project contents"
        >
          <span className="gap-1 flex min-w-[42px] flex-col">
            <strong className="font-semibold text-[14px] text-foreground">
              {projectChats.length}
            </strong>
            <small className="text-[10px] text-muted-foreground">Chats</small>
          </span>
          <span className="gap-1 flex min-w-[42px] flex-col">
            <strong className="font-semibold text-[14px] text-foreground">
              {projectFiles.length}
            </strong>
            <small className="text-[10px] text-muted-foreground">Files</small>
          </span>
          <span className="gap-1 flex min-w-[42px] flex-col max-[640px]:text-right">
            <strong className="font-semibold text-[14px] text-foreground">
              {updatedLabel(project.updated_at)}
            </strong>
            <small className="text-[10px] text-muted-foreground">Updated</small>
          </span>
        </div>
      </header>
      <nav
        className="mb-5 gap-6 mt-[22px] flex items-center border-b border-border max-[640px]:gap-[22px] max-[640px]:overflow-x-auto"
        role="tablist"
        aria-label="Project sections"
      >
        {(["overview", "chats", "files"] as const).map((tab) => (
          <Button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={
              "px-0.5 font-semibold inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-[7px] border-0 border-b-2 bg-transparent text-[12px] " +
              (activeTab === tab
                ? "is-active border-b-primary text-primary"
                : "border-b-transparent text-muted-foreground hover:text-foreground")
            }
            onClick={() => setActiveTab(tab)}
          >
            {tab === "overview"
              ? "Overview"
              : tab === "chats"
                ? "Chats"
                : "Files"}
            {tab === "chats" && (
              <span className="inline-grid h-[19px] min-w-[19px] place-items-center rounded-[10px] bg-muted px-[5px] text-[10px] text-muted-foreground">
                {projectChats.length}
              </span>
            )}
            {tab === "files" && (
              <span className="inline-grid h-[19px] min-w-[19px] place-items-center rounded-[10px] bg-muted px-[5px] text-[10px] text-muted-foreground">
                {projectFiles.length}
              </span>
            )}
          </Button>
        ))}
      </nav>
      {error && (
        <div className={cwErrorClass} role="alert">
          {error}
          <Button className={cwTextBtnClass} onClick={refreshProject}>
            Refresh
          </Button>
        </div>
      )}
      {notice && (
        <p className={cwNoticeClass} role="status">
          {notice}
        </p>
      )}
      {activeTab === "overview" && (
        <div className="gap-4 grid">
          <div className="gap-4 grid grid-cols-2 items-start max-[640px]:grid-cols-1">
            <section className={panelClass}>
              <div className="mb-3.5 gap-3.5 flex items-start justify-between">
                <div>
                  <h2 className="m-0 font-semibold text-[15px] text-foreground">
                    Recent chats
                  </h2>
                  <p className="mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground">
                    Conversations connected to this project.
                  </p>
                </div>
                <Button
                  type="button"
                  className={`${cwTextBtnClass} shrink-0`}
                  onClick={() => setActiveTab("chats")}
                >
                  View all
                </Button>
              </div>
              {recentChats.length > 0 ? (
                <ul className="m-0 p-0 list-none">
                  {recentChats.slice(0, 4).map(conversationRow)}
                </ul>
              ) : (
                <div className={emptyInlineClass}>
                  <span className={emptyIconClass}>
                    <NavigationIcon name="chat" />
                  </span>
                  <strong className="font-semibold text-[12px] text-foreground">
                    No chats yet
                  </strong>
                  <p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">
                    Start a conversation and keep it with this project.
                  </p>
                  <a
                    className={emptyCtaClass}
                    href={"/coworker?project=" + encodeURIComponent(project.id)}
                  >
                    + New project chat
                  </a>
                </div>
              )}
            </section>
            <section className={panelClass}>
              <div className="mb-3.5 gap-3.5 flex items-start justify-between">
                <div>
                  <h2 className="m-0 font-semibold text-[15px] text-foreground">
                    Project files
                  </h2>
                  <p className="mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground">
                    Reference material saved with this project.
                  </p>
                </div>
                <Button
                  type="button"
                  className={`${cwTextBtnClass} shrink-0`}
                  onClick={() => setActiveTab("files")}
                >
                  View all
                </Button>
              </div>
              {projectFiles.length > 0 ? (
                <ul className="m-0 p-0 list-none">
                  {projectFiles.slice(0, 4).map(fileRow)}
                </ul>
              ) : (
                <div className={emptyInlineClass}>
                  <span className={emptyIconClass}>
                    <NavigationIcon name="file-text" />
                  </span>
                  <strong className="font-semibold text-[12px] text-foreground">
                    No files added
                  </strong>
                  <p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">
                    Upload a source or link a file from your workspace.
                  </p>
                  <Button
                    type="button"
                    className={emptyCtaClass}
                    onClick={() => setActiveTab("files")}
                    disabled={busy}
                  >
                    Browse files
                  </Button>
                </div>
              )}
            </section>
          </div>
          {linkExistingWork}
        </div>
      )}
      {activeTab === "chats" && (
        <div className="gap-4 grid">
          <section className={panelClass}>
            <div className="mb-3.5 gap-3.5 flex items-start justify-between">
              <div>
                <h2 className="m-0 font-semibold text-[15px] text-foreground">
                  Project chats
                </h2>
                <p className="mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground">
                  Start a new conversation or reopen work already connected to
                  this project.
                </p>
              </div>
              <a
                className={cwPrimaryCompactClass}
                href={"/coworker?project=" + encodeURIComponent(project.id)}
              >
                + New project chat
              </a>
            </div>
            {recentChats.length > 0 ? (
              <ul className="m-0 p-0 list-none">
                {recentChats.map(conversationRow)}
              </ul>
            ) : (
              <div className={emptyInlineClass}>
                <span className={emptyIconClass}>
                  <NavigationIcon name="chat" />
                </span>
                <strong className="font-semibold text-[12px] text-foreground">
                  No conversations in this project
                </strong>
                <p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">
                  Your new project chats will appear here.
                </p>
                <a
                  className={emptyCtaClass}
                  href={"/coworker?project=" + encodeURIComponent(project.id)}
                >
                  Start a project chat
                </a>
              </div>
            )}
          </section>
          {linkExistingWork}
        </div>
      )}
      {activeTab === "files" && (
        <div className="gap-4 grid">
          <section className={panelClass}>
            <div className="mb-3.5 gap-3.5 flex items-start justify-between">
              <div>
                <h2 className="m-0 font-semibold text-[15px] text-foreground">
                  Project files
                </h2>
                <p className="mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground">
                  Keep source documents close to the conversations they support.
                </p>
              </div>
              <Button
                type="button"
                className={cwPrimaryCompactClass}
                disabled={busy}
                onClick={() => uploadRef.current?.click()}
              >
                {busy ? "Uploading…" : "+ Upload file"}
              </Button>
            </div>
            <input
              ref={uploadRef}
              className="sr-only"
              type="file"
              aria-label="Upload project file"
              accept=".txt,.docx,.pdf"
              onChange={(event) => {
                void uploadFile(event);
              }}
              disabled={busy}
            />
            {projectFiles.length > 0 ? (
              <ul className="m-0 p-0 list-none">{projectFiles.map(fileRow)}</ul>
            ) : (
              <div className={emptyInlineClass}>
                <span className={emptyIconClass}>
                  <NavigationIcon name="file-text" />
                </span>
                <strong className="font-semibold text-[12px] text-foreground">
                  No files added yet
                </strong>
                <p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">
                  Upload a TXT, DOCX or PDF source, or link an existing
                  workspace file.
                </p>
                <Button
                  type="button"
                  className={emptyCtaClass}
                  onClick={() => uploadRef.current?.click()}
                  disabled={busy}
                >
                  + Upload a file
                </Button>
              </div>
            )}
          </section>
          {linkExistingWork}
        </div>
      )}
    </>
  );
}
