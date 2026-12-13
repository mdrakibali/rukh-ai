import { useRef, type ChangeEvent } from "react";
import type { ConversationRecord, ProjectDetail, ProjectResource, SourceDocument } from "@rukh/coworker-client";
import NavigationIcon from "../../WorkspaceNavigationIcon";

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

  function conversationRow(item: ProjectResource) {
    return <li key={item.resource_id}>
      <span className="rukh-project-resource-icon"><NavigationIcon name="chat" /></span>
      <div className="rukh-project-resource-copy">
        <a href={"/coworker?conversation=" + encodeURIComponent(item.resource_id) + "&project=" + encodeURIComponent(project.id)}>{item.title}</a>
        <small>Conversation</small>
      </div>
      <button type="button" className="cw-text-button" disabled={busy} aria-label={"Remove " + item.title + " from project"} onClick={() => { void unlink("conversation", item.resource_id); }}>Remove</button>
    </li>;
  }

  function fileRow(item: ProjectResource) {
    const source = files.find(file => file.id === item.resource_id);
    return <li key={item.resource_id}>
      <span className="rukh-project-resource-icon"><NavigationIcon name="file-text" /></span>
      <div className="rukh-project-resource-copy">
        <strong>{item.title}</strong>
        <small>{source ? Math.ceil(source.byte_size / 1024) + " KB · " + source.state : "Project file"}</small>
      </div>
      <button type="button" className="cw-text-button" disabled={busy} aria-label={"Remove " + item.title + " from project"} onClick={() => { void unlink("document", item.resource_id); }}>Remove</button>
    </li>;
  }

  const linkExistingWork = <section className="rukh-project-panel rukh-project-link-panel" aria-label="Add existing work">
    <div className="rukh-project-panel-heading">
      <div><h2>Bring existing work into this project</h2><p>Link conversations and files already saved in your workspace.</p></div>
    </div>
    <div className="rukh-project-link-controls">
      <label htmlFor="rukh-project-link-select">Link existing work</label>
      <select id="rukh-project-link-select" value={resource} disabled={busy} onChange={event => setResource(event.target.value)}>
        <option value="">Choose a conversation or file</option>
        {availableChats.length > 0 && <optgroup label="Conversations">
          {availableChats.map(item => <option key={item.id} value={"conversation:" + item.id}>{item.title}</option>)}
        </optgroup>}
        {availableFiles.length > 0 && <optgroup label="Files">
          {availableFiles.map(item => <option key={item.id} value={"document:" + item.id}>{item.filename}</option>)}
        </optgroup>}
      </select>
      <button type="button" className="cw-secondary" disabled={busy || !resource} onClick={() => { void link(); }}>Add to project</button>
    </div>
  </section>;

  return <>
    <div className="rukh-project-detail-topbar">
      <button type="button" className="rukh-project-back" onClick={backToProjects}><NavigationIcon name="arrow-left" />All projects</button>
      <div className="rukh-project-detail-actions">
        <button type="button" className="cw-secondary" disabled={busy} onClick={editProject}>Edit project</button>
        <a className="cw-primary" href={"/coworker?project=" + encodeURIComponent(project.id)}>+ New project chat</a>
        <button type="button" className="rukh-project-danger" disabled={busy} aria-label={"Delete project " + project.name} onClick={confirmDelete}>Delete project</button>
      </div>
    </div>
    <header className="rukh-project-hero">
      <span className="rukh-project-hero-icon"><NavigationIcon name="folder" /></span>
      <div className="rukh-project-hero-copy">
        <span className="rukh-project-eyebrow">PROJECT WORKSPACE</span>
        <h1>{project.name}</h1>
        <p>{project.description || "Keep the conversations and files for this work together."}</p>
      </div>
      <div className="rukh-project-stats" aria-label="Project contents">
        <span><strong>{projectChats.length}</strong><small>Chats</small></span>
        <span><strong>{projectFiles.length}</strong><small>Files</small></span>
        <span><strong>{updatedLabel(project.updated_at)}</strong><small>Updated</small></span>
      </div>
    </header>
    <nav className="rukh-project-tabs" role="tablist" aria-label="Project sections">
      {(["overview", "chats", "files"] as const).map(tab => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "is-active" : ""} onClick={() => setActiveTab(tab)}>
        {tab === "overview" ? "Overview" : tab === "chats" ? "Chats" : "Files"}
        {tab === "chats" && <span>{projectChats.length}</span>}
        {tab === "files" && <span>{projectFiles.length}</span>}
      </button>)}
    </nav>
    {error && <div className="cw-error" role="alert">{error}<button className="cw-text-button" onClick={refreshProject}>Refresh</button></div>}
    {notice && <p className="cw-notice" role="status">{notice}</p>}
    {activeTab === "overview" && <div className="rukh-project-overview">
      <div className="rukh-project-overview-grid">
        <section className="rukh-project-panel">
          <div className="rukh-project-panel-heading">
            <div><h2>Recent chats</h2><p>Conversations connected to this project.</p></div>
            <button type="button" className="cw-text-button" onClick={() => setActiveTab("chats")}>View all</button>
          </div>
          {recentChats.length > 0 ? <ul className="rukh-project-resource-list">{recentChats.slice(0, 4).map(conversationRow)}</ul> : <div className="rukh-project-empty-inline">
            <span><NavigationIcon name="chat" /></span><strong>No chats yet</strong><p>Start a conversation and keep it with this project.</p>
            <a href={"/coworker?project=" + encodeURIComponent(project.id)}>+ New project chat</a>
          </div>}
        </section>
        <section className="rukh-project-panel">
          <div className="rukh-project-panel-heading">
            <div><h2>Project files</h2><p>Reference material saved with this project.</p></div>
            <button type="button" className="cw-text-button" onClick={() => setActiveTab("files")}>View all</button>
          </div>
          {projectFiles.length > 0 ? <ul className="rukh-project-resource-list">{projectFiles.slice(0, 4).map(fileRow)}</ul> : <div className="rukh-project-empty-inline">
            <span><NavigationIcon name="file-text" /></span><strong>No files added</strong><p>Upload a source or link a file from your workspace.</p>
            <button type="button" onClick={() => setActiveTab("files")} disabled={busy}>Browse files</button>
          </div>}
        </section>
      </div>
      {linkExistingWork}
    </div>}
    {activeTab === "chats" && <div className="rukh-project-tab-content">
      <section className="rukh-project-panel">
        <div className="rukh-project-panel-heading">
          <div><h2>Project chats</h2><p>Start a new conversation or reopen work already connected to this project.</p></div>
          <a className="cw-primary" href={"/coworker?project=" + encodeURIComponent(project.id)}>+ New project chat</a>
        </div>
        {recentChats.length > 0 ? <ul className="rukh-project-resource-list">{recentChats.map(conversationRow)}</ul> : <div className="rukh-project-empty-inline">
          <span><NavigationIcon name="chat" /></span><strong>No conversations in this project</strong><p>Your new project chats will appear here.</p>
          <a href={"/coworker?project=" + encodeURIComponent(project.id)}>Start a project chat</a>
        </div>}
      </section>
      {linkExistingWork}
    </div>}
    {activeTab === "files" && <div className="rukh-project-tab-content">
      <section className="rukh-project-panel">
        <div className="rukh-project-panel-heading">
          <div><h2>Project files</h2><p>Keep source documents close to the conversations they support.</p></div>
          <button type="button" className="cw-primary" disabled={busy} onClick={() => uploadRef.current?.click()}>{busy ? "Uploading…" : "+ Upload file"}</button>
        </div>
        <input ref={uploadRef} className="rukh-project-sr-only" type="file" aria-label="Upload project file" accept=".txt,.docx,.pdf" onChange={event => { void uploadFile(event); }} disabled={busy} />
        {projectFiles.length > 0 ? <ul className="rukh-project-resource-list">{projectFiles.map(fileRow)}</ul> : <div className="rukh-project-empty-inline">
          <span><NavigationIcon name="file-text" /></span><strong>No files added yet</strong><p>Upload a TXT, DOCX or PDF source, or link an existing workspace file.</p>
          <button type="button" onClick={() => uploadRef.current?.click()} disabled={busy}>+ Upload a file</button>
        </div>}
      </section>
      {linkExistingWork}
    </div>}
  </>;
}
