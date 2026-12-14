import { useRef, type ChangeEvent } from "react";
import type { ConversationRecord, ProjectDetail, ProjectResource, SourceDocument } from "@rukh/coworker-client";
import NavigationIcon from "../../WorkspaceNavigationIcon";
import { cwErrorClass, cwInputClass, cwNoticeClass, cwPrimaryCompactClass, cwSecondaryBtnClass, cwTextBtnClass } from "../../uiClasses";

export function updatedLabel(value: string) {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return "Recently updated";
  const date = new Date(timestamp);
  const today = new Date();
  const dayNumber = (day: Date) => Date.UTC(day.getFullYear(), day.getMonth(), day.getDate());
  const age = Math.floor((dayNumber(today) - dayNumber(date)) / 86400000);
  if (age === 0) return "today";
  if (age === 1) return "yesterday";
  if (age > 1 && age < 7) return new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(date);
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}

export type ProjectTab = "overview" | "chats" | "files";

export function ProjectDetailPanel({
  project, activeTab, setActiveTab, backToProjects, editProject, confirmDelete, refreshProject,
  chats, files, resource, setResource, link, unlink, uploadFile, error, notice, busy,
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
  const projectChats = project.resources.filter(item => item.resource_type === "conversation");
  const projectFiles = project.resources.filter(item => item.resource_type === "document");
  const recentChats = projectChats
    .map(item => ({ ...item, updated_at: chats.find(chat => chat.id === item.resource_id)?.updated_at ?? project.updated_at }))
    .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
  const availableChats = chats.filter(item => !project.resources.some(link => link.resource_type === "conversation" && link.resource_id === item.id));
  const availableFiles = files.filter(item => !project.resources.some(link => link.resource_type === "document" && link.resource_id === item.id));

  const panelClass = "min-w-0 rounded-[15px] border border-border bg-card p-5 max-[640px]:p-4";
  const rowClass = "flex min-w-0 items-center gap-3 border-b border-border py-[13px] last:border-b-0 max-[640px]:gap-[9px]";
  const iconWrapClass = "grid size-9 shrink-0 place-items-center rounded-[10px] bg-muted text-primary [&_svg]:size-[18px]";
  const emptyInlineClass = "flex flex-col items-center px-3 pb-[18px] pt-6 text-center";
  const emptyIconClass = "mb-2.5 grid size-[38px] place-items-center rounded-[11px] bg-muted text-muted-foreground [&_svg]:size-[19px]";
  const emptyCtaClass = "inline-flex min-h-[34px] items-center justify-center rounded-[9px] border border-border bg-card px-[11px] py-[7px] text-[11px] font-semibold text-primary no-underline cursor-pointer hover:bg-primary-soft";

  function conversationRow(item: ProjectResource) {
    return <li className={rowClass} key={item.resource_id}>
      <span className={iconWrapClass}><NavigationIcon name="chat" /></span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <a className="truncate text-[12px] font-semibold text-primary no-underline hover:underline" href={"/coworker?conversation=" + encodeURIComponent(item.resource_id) + "&project=" + encodeURIComponent(project.id)}>{item.title}</a>
        <small className="text-[10px] text-muted-foreground">Conversation</small>
      </div>
      <button type="button" className={`${cwTextBtnClass} shrink-0 p-1.5 text-[10px]`} disabled={busy} aria-label={"Remove " + item.title + " from project"} onClick={() => { void unlink("conversation", item.resource_id); }}>Remove</button>
    </li>;
  }

  function fileRow(item: ProjectResource) {
    const source = files.find(file => file.id === item.resource_id);
    return <li className={rowClass} key={item.resource_id}>
      <span className={iconWrapClass}><NavigationIcon name="file-text" /></span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <strong className="truncate text-[12px] font-semibold text-foreground">{item.title}</strong>
        <small className="text-[10px] text-muted-foreground">{source ? Math.ceil(source.byte_size / 1024) + " KB · " + source.state : "Project file"}</small>
      </div>
      <button type="button" className={`${cwTextBtnClass} shrink-0 p-1.5 text-[10px]`} disabled={busy} aria-label={"Remove " + item.title + " from project"} onClick={() => { void unlink("document", item.resource_id); }}>Remove</button>
    </li>;
  }

  const linkExistingWork = <section className={`${panelClass} px-5 py-[19px]`} aria-label="Add existing work">
    <div className="mb-3.5 flex items-start justify-between gap-3.5">
      <div><h2 className="m-0 text-[15px] font-semibold text-foreground">Bring existing work into this project</h2><p className="mt-[5px] mb-0 text-[11px] leading-[1.55] text-muted-foreground">Link conversations and files already saved in your workspace.</p></div>
    </div>
    <div className="grid grid-cols-[minmax(160px,.65fr)_minmax(220px,1.5fr)_auto] items-center gap-3 max-[640px]:grid-cols-1 max-[640px]:gap-2">
      <label className="text-[12px] font-semibold text-foreground" htmlFor="rukh-project-link-select">Link existing work</label>
      <select id="rukh-project-link-select" className={`${cwInputClass} min-h-[40px] bg-background py-2 text-[12px]`} value={resource} disabled={busy} onChange={event => setResource(event.target.value)}>
        <option value="">Choose a conversation or file</option>
        {availableChats.length > 0 && <optgroup label="Conversations">
          {availableChats.map(item => <option key={item.id} value={"conversation:" + item.id}>{item.title}</option>)}
        </optgroup>}
        {availableFiles.length > 0 && <optgroup label="Files">
          {availableFiles.map(item => <option key={item.id} value={"document:" + item.id}>{item.filename}</option>)}
        </optgroup>}
      </select>
      <button type="button" className={`${cwSecondaryBtnClass} max-[640px]:justify-self-start`} disabled={busy || !resource} onClick={() => { void link(); }}>Add to project</button>
    </div>
  </section>;

  return <>
    <div className="-mt-1 mb-[26px] flex items-center justify-between gap-4 max-[900px]:items-start max-[640px]:flex-col max-[640px]:gap-3">
      <button type="button" className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border-0 bg-transparent px-2 text-[13px] font-semibold text-muted-foreground cursor-pointer hover:bg-muted hover:text-foreground [&_svg]:size-[17px]" onClick={backToProjects}><NavigationIcon name="arrow-left" />All projects</button>
      <div className="flex items-center gap-[9px] max-[640px]:w-full max-[640px]:[&>*]:flex-1">
        <button type="button" className={cwSecondaryBtnClass} disabled={busy} onClick={editProject}>Edit project</button>
        <a className={cwPrimaryCompactClass} href={"/coworker?project=" + encodeURIComponent(project.id)}>+ New project chat</a>
        <button type="button" className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] border border-destructive-border bg-card px-3.5 py-2 text-[12px] font-semibold text-destructive cursor-pointer hover:bg-destructive-soft disabled:cursor-not-allowed disabled:opacity-65" disabled={busy} aria-label={"Delete project " + project.name} onClick={confirmDelete}>Delete project</button>
      </div>
    </div>
    <header className="flex items-center gap-5 rounded-2xl border border-border bg-card px-[26px] py-6 max-[1050px]:flex-wrap max-[1050px]:items-start max-[900px]:gap-3.5 max-[900px]:p-[19px] max-[640px]:grid max-[640px]:grid-cols-[46px_minmax(0,1fr)]">
      <span className="grid size-[54px] shrink-0 place-items-center rounded-[15px] bg-primary-soft text-primary [&_svg]:size-[26px] max-[900px]:size-[46px]"><NavigationIcon name="folder" /></span>
      <div className="min-w-0 flex-1 max-[900px]:basis-[calc(100%-65px)]">
        <span className="mb-1.5 block text-[10px] font-bold tracking-[0.1em] text-muted-foreground">PROJECT WORKSPACE</span>
        <h1 className="m-0 break-words text-[clamp(22px,2.3vw,29px)] font-semibold tracking-[-0.035em] text-foreground">{project.name}</h1>
        <p className="mt-[7px] mb-0 whitespace-pre-wrap break-words text-[13px] leading-[1.6] text-muted-foreground">{project.description || "Keep the conversations and files for this work together."}</p>
      </div>
      <div className="flex items-center gap-[22px] border-l border-border pl-[22px] max-[1050px]:w-full max-[1050px]:border-l-0 max-[1050px]:border-t max-[1050px]:pl-[74px] max-[1050px]:pt-[15px] max-[900px]:pl-[60px] max-[640px]:col-span-full max-[640px]:justify-between max-[640px]:gap-2.5 max-[640px]:pl-0 max-[640px]:pt-[13px]" aria-label="Project contents">
        <span className="flex min-w-[42px] flex-col gap-1"><strong className="text-[14px] font-semibold text-foreground">{projectChats.length}</strong><small className="text-[10px] text-muted-foreground">Chats</small></span>
        <span className="flex min-w-[42px] flex-col gap-1"><strong className="text-[14px] font-semibold text-foreground">{projectFiles.length}</strong><small className="text-[10px] text-muted-foreground">Files</small></span>
        <span className="flex min-w-[42px] flex-col gap-1 max-[640px]:text-right"><strong className="text-[14px] font-semibold text-foreground">{updatedLabel(project.updated_at)}</strong><small className="text-[10px] text-muted-foreground">Updated</small></span>
      </div>
    </header>
    <nav className="mb-5 mt-[22px] flex items-center gap-6 border-b border-border max-[640px]:gap-[22px] max-[640px]:overflow-x-auto" role="tablist" aria-label="Project sections">
      {(["overview", "chats", "files"] as const).map(tab => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={"inline-flex min-h-[42px] shrink-0 items-center gap-[7px] border-0 border-b-2 bg-transparent px-0.5 text-[12px] font-semibold cursor-pointer " + (activeTab === tab ? "is-active border-b-primary text-primary" : "border-b-transparent text-muted-foreground hover:text-foreground")} onClick={() => setActiveTab(tab)}>
        {tab === "overview" ? "Overview" : tab === "chats" ? "Chats" : "Files"}
        {tab === "chats" && <span className="inline-grid h-[19px] min-w-[19px] place-items-center rounded-[10px] bg-muted px-[5px] text-[10px] text-muted-foreground">{projectChats.length}</span>}
        {tab === "files" && <span className="inline-grid h-[19px] min-w-[19px] place-items-center rounded-[10px] bg-muted px-[5px] text-[10px] text-muted-foreground">{projectFiles.length}</span>}
      </button>)}
    </nav>
    {error && <div className={cwErrorClass} role="alert">{error}<button className={cwTextBtnClass} onClick={refreshProject}>Refresh</button></div>}
    {notice && <p className={cwNoticeClass} role="status">{notice}</p>}
    {activeTab === "overview" && <div className="grid gap-4">
      <div className="grid grid-cols-2 items-start gap-4 max-[640px]:grid-cols-1">
        <section className={panelClass}>
          <div className="mb-3.5 flex items-start justify-between gap-3.5">
            <div><h2 className="m-0 text-[15px] font-semibold text-foreground">Recent chats</h2><p className="mt-[5px] mb-0 text-[11px] leading-[1.55] text-muted-foreground">Conversations connected to this project.</p></div>
            <button type="button" className={`${cwTextBtnClass} shrink-0`} onClick={() => setActiveTab("chats")}>View all</button>
          </div>
          {recentChats.length > 0 ? <ul className="m-0 list-none p-0">{recentChats.slice(0, 4).map(conversationRow)}</ul> : <div className={emptyInlineClass}>
            <span className={emptyIconClass}><NavigationIcon name="chat" /></span><strong className="text-[12px] font-semibold text-foreground">No chats yet</strong><p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">Start a conversation and keep it with this project.</p>
            <a className={emptyCtaClass} href={"/coworker?project=" + encodeURIComponent(project.id)}>+ New project chat</a>
          </div>}
        </section>
        <section className={panelClass}>
          <div className="mb-3.5 flex items-start justify-between gap-3.5">
            <div><h2 className="m-0 text-[15px] font-semibold text-foreground">Project files</h2><p className="mt-[5px] mb-0 text-[11px] leading-[1.55] text-muted-foreground">Reference material saved with this project.</p></div>
            <button type="button" className={`${cwTextBtnClass} shrink-0`} onClick={() => setActiveTab("files")}>View all</button>
          </div>
          {projectFiles.length > 0 ? <ul className="m-0 list-none p-0">{projectFiles.slice(0, 4).map(fileRow)}</ul> : <div className={emptyInlineClass}>
            <span className={emptyIconClass}><NavigationIcon name="file-text" /></span><strong className="text-[12px] font-semibold text-foreground">No files added</strong><p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">Upload a source or link a file from your workspace.</p>
            <button type="button" className={emptyCtaClass} onClick={() => setActiveTab("files")} disabled={busy}>Browse files</button>
          </div>}
        </section>
      </div>
      {linkExistingWork}
    </div>}
    {activeTab === "chats" && <div className="grid gap-4">
      <section className={panelClass}>
        <div className="mb-3.5 flex items-start justify-between gap-3.5">
          <div><h2 className="m-0 text-[15px] font-semibold text-foreground">Project chats</h2><p className="mt-[5px] mb-0 text-[11px] leading-[1.55] text-muted-foreground">Start a new conversation or reopen work already connected to this project.</p></div>
          <a className={cwPrimaryCompactClass} href={"/coworker?project=" + encodeURIComponent(project.id)}>+ New project chat</a>
        </div>
        {recentChats.length > 0 ? <ul className="m-0 list-none p-0">{recentChats.map(conversationRow)}</ul> : <div className={emptyInlineClass}>
          <span className={emptyIconClass}><NavigationIcon name="chat" /></span><strong className="text-[12px] font-semibold text-foreground">No conversations in this project</strong><p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">Your new project chats will appear here.</p>
          <a className={emptyCtaClass} href={"/coworker?project=" + encodeURIComponent(project.id)}>Start a project chat</a>
        </div>}
      </section>
      {linkExistingWork}
    </div>}
    {activeTab === "files" && <div className="grid gap-4">
      <section className={panelClass}>
        <div className="mb-3.5 flex items-start justify-between gap-3.5">
          <div><h2 className="m-0 text-[15px] font-semibold text-foreground">Project files</h2><p className="mt-[5px] mb-0 text-[11px] leading-[1.55] text-muted-foreground">Keep source documents close to the conversations they support.</p></div>
          <button type="button" className={cwPrimaryCompactClass} disabled={busy} onClick={() => uploadRef.current?.click()}>{busy ? "Uploading…" : "+ Upload file"}</button>
        </div>
        <input ref={uploadRef} className="sr-only" type="file" aria-label="Upload project file" accept=".txt,.docx,.pdf" onChange={event => { void uploadFile(event); }} disabled={busy} />
        {projectFiles.length > 0 ? <ul className="m-0 list-none p-0">{projectFiles.map(fileRow)}</ul> : <div className={emptyInlineClass}>
          <span className={emptyIconClass}><NavigationIcon name="file-text" /></span><strong className="text-[12px] font-semibold text-foreground">No files added yet</strong><p className="mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground">Upload a TXT, DOCX or PDF source, or link an existing workspace file.</p>
          <button type="button" className={emptyCtaClass} onClick={() => uploadRef.current?.click()} disabled={busy}>+ Upload a file</button>
        </div>}
      </section>
      {linkExistingWork}
    </div>}
  </>;
}
