import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  CoworkerClient,
  type ProjectRecord,
  type ProjectDetail,
  type ConversationRecord,
  type SourceDocument,
} from "@rukh/coworker-client";
import NavigationIcon from "./WorkspaceNavigationIcon";
import { ProjectDetailPanel, updatedLabel, type ProjectTab } from "./features/projects/ProjectDetailPanel";
import "./project-workspace.css";

const message = (error: unknown) => error instanceof Error ? error.message : "The project could not be updated.";

export default function ProjectWorkspace({ client, onCreateModeChange }: {
  client: CoworkerClient;
  onCreateModeChange?: (creating: boolean) => void;
}) {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [chats, setChats] = useState<ConversationRecord[]>([]);
  const [files, setFiles] = useState<SourceDocument[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [resource, setResource] = useState("");
  const [activeTab, setActiveTab] = useState<ProjectTab>("overview");
  const [revision, setRevision] = useState(0);
  const attempt = useRef<{ fingerprint: string; key: string } | null>(null);
  const sequence = useRef(0);

  useEffect(() => {
    if (editing || project) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError("");
    client.projects(controller.signal)
      .then(value => { if (!controller.signal.aborted) setProjects(value.items); })
      .catch(cause => { if (!controller.signal.aborted) setError(message(cause)); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [client, revision, editing, project]);

  useEffect(() => {
    onCreateModeChange?.(editing && !project);
    return () => onCreateModeChange?.(false);
  }, [editing, project, onCreateModeChange]);

  async function open(id: string) {
    const current = ++sequence.current;
    setBusy(true);
    setError("");
    setNotice("");
    setActiveTab("overview");
    try {
      const [detail, conversations, documents] = await Promise.all([
        client.project(id),
        client.conversations(),
        client.documents(),
      ]);
      if (current !== sequence.current) return;
      setProject(detail);
      setChats(conversations.items);
      setFiles(documents.documents);
      setResource("");
    } catch (cause) {
      if (current === sequence.current) setError(message(cause));
    } finally {
      if (current === sequence.current) setBusy(false);
    }
  }

  function backToProjects() {
    ++sequence.current;
    setProject(null);
    setError("");
    setNotice("");
    setResource("");
    setActiveTab("overview");
  }

  function edit(current: ProjectDetail | null) {
    setEditing(true);
    setName(current?.name ?? "");
    setDescription(current?.description ?? "");
    setError("");
    setNotice("");
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (busy || !name.trim()) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (project) {
        const saved = await client.editProject(project.id, name.trim(), description.trim(), project.revision);
        setProject(current => current ? { ...current, ...saved } : null);
      } else {
        const fingerprint = JSON.stringify({ name: name.trim(), description: description.trim() });
        if (attempt.current?.fingerprint !== fingerprint) {
          attempt.current = { fingerprint, key: crypto.randomUUID() };
        }
        const created = await client.createProject(name.trim(), description.trim(), attempt.current.key);
        setProject({ ...created, resources: [] });
        setActiveTab("overview");
        try {
          const [conversations, documents] = await Promise.all([client.conversations(), client.documents()]);
          setChats(conversations.items);
          setFiles(documents.documents);
        } catch (cause) {
          setError("Project saved, but existing work could not be loaded. " + message(cause));
        }
        attempt.current = null;
      }
      setEditing(false);
      setRevision(value => value + 1);
      setNotice("Project saved.");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }

  async function removeProject() {
    if (!project || busy) return;
    const current = project;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await client.deleteProject(current.id, current.revision);
      ++sequence.current;
      setProject(null);
      setProjects(items => items.filter(item => item.id !== current.id));
      setConfirmDelete(false);
      setResource("");
      setActiveTab("overview");
      setNotice(result.message || "Project deleted.");
      setRevision(value => value + 1);
    } catch (cause) {
      setConfirmDelete(false);
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }

  async function link() {
    if (!project || !resource || busy) return;
    const [type, id] = resource.split(":");
    if (type !== "conversation" && type !== "document") return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await client.linkProjectResource(project.id, type, id, project.revision);
      setProject(saved);
      setResource("");
      setNotice("Added to project.");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }

  async function unlink(type: "conversation" | "document", id: string) {
    if (!project || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      setProject(await client.unlinkProjectResource(project.id, type, id, project.revision));
      setNotice("Removed from project.");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }

  async function uploadFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file || !project || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    let uploaded: SourceDocument | null = null;
    try {
      uploaded = await client.upload(file);
      const latest = await client.project(project.id);
      const saved = await client.linkProjectResource(latest.id, "document", uploaded.id, latest.revision);
      setProject(saved);
      setNotice("Uploaded " + uploaded.filename + " and added it to this project.");
      try {
        const documents = await client.documents();
        setFiles(documents.documents);
      } catch (cause) {
        setError("The file was added to this project, but the file list could not refresh. " + message(cause));
      }
    } catch (cause) {
      if (uploaded) {
        try {
          const [latest, documents] = await Promise.all([client.project(project.id), client.documents()]);
          setProject(latest);
          setFiles(documents.documents);
        } catch {
          // The uploaded source remains in the private workspace even if refresh fails.
        }
        setError(uploaded.filename + " was uploaded, but could not be linked to this project. " + message(cause));
      } else {
        setError(message(cause));
      }
    } finally {
      input.value = "";
      setBusy(false);
    }
  }

  const filteredProjects = projects.filter(item => {
    const query = search.trim().toLocaleLowerCase();
    return !query || item.name.toLocaleLowerCase().includes(query) || item.description.toLocaleLowerCase().includes(query);
  });

  return <section className="rukh-designed-page rukh-projects-page" aria-label={editing && !project ? "New project form" : "Projects"}>
    {editing && !project ? <div className="rukh-project-create-page" aria-label="New project form">
      <form className="rukh-project-create-form" onSubmit={save}>
        <h2 id="rukh-project-create-title">Create a project</h2>
        <p id="rukh-project-create-description">Keep related chats and files together.</p>
        {error && <div className="cw-error" role="alert">{error}</div>}
        <label htmlFor="rukh-project-create-name">Project name
          <input id="rukh-project-create-name" aria-label="Project name" autoFocus maxLength={100} required
            value={name} onChange={event => setName(event.target.value)} disabled={busy} placeholder="Rukh launch" />
        </label>
        <label htmlFor="rukh-project-create-instructions">Instructions · optional
          <textarea id="rukh-project-create-instructions" aria-label="Project instructions" maxLength={2000} rows={4}
            value={description} onChange={event => setDescription(event.target.value)} disabled={busy}
            placeholder="What should Rukh know about this project?" />
        </label>
        <div className="rukh-project-create-actions">
          <button className="cw-secondary" type="button" disabled={busy} onClick={() => setEditing(false)}>Cancel</button>
          <button className="cw-primary" type="submit" disabled={busy || !name.trim()}>{busy ? "Creating…" : "Create project"}</button>
        </div>
      </form>
    </div> : !project ? <>
      <header className="rukh-page-heading rukh-projects-heading">
        <div>
          <h1>Projects</h1>
          <p>Give every idea a place to grow.</p>
        </div>
        <button className="cw-primary" disabled={loading || Boolean(error)} onClick={() => edit(null)}>+ New project</button>
      </header>
      {error && <div className="cw-error" role="alert">{error}<button className="cw-text-button" onClick={() => setRevision(value => value + 1)}>Refresh</button></div>}
      {notice && <p className="cw-notice" role="status">{notice}</p>}
      <div className="rukh-projects-toolbar">
        <label className="rukh-project-search">
          <NavigationIcon name="search" />
          <input type="search" aria-label="Search projects" placeholder="Search projects…" value={search} onChange={event => setSearch(event.target.value)} />
        </label>
      </div>
      {loading ? <p className="rukh-project-loading" role="status">Loading projects…</p> : error && projects.length === 0 ? null : filteredProjects.length > 0 ? <div className="rukh-project-grid">
        {filteredProjects.map(item => <button type="button" className="rukh-project-card" key={item.id} disabled={busy} onClick={() => { void open(item.id); }}>
          <span className="rukh-project-card-icon"><NavigationIcon name="folder" /></span>
          <span className="rukh-project-card-title">{item.name}</span>
          <span className="rukh-project-card-meta">{typeof item.conversation_count === "number" ? `${item.conversation_count} ${item.conversation_count === 1 ? "chat" : "chats"} · ` : ""}Updated {updatedLabel(item.updated_at)}</span>
        </button>)}
      </div> : projects.length === 0 ? <div className="rukh-project-empty-home">
        <span className="rukh-project-empty-icon"><NavigationIcon name="folder" /></span>
        <h2>Your projects start here</h2>
        <p>Create a project to keep its conversations and source files in one organized space.</p>
        <button className="cw-primary" disabled={loading} onClick={() => edit(null)}>Create your first project</button>
      </div> : <p className="rukh-project-no-results">No projects match “{search}”. Try another search.</p>}
    </> : <ProjectDetailPanel project={project} activeTab={activeTab} setActiveTab={setActiveTab} backToProjects={backToProjects}
      editProject={() => edit(project)} confirmDelete={() => setConfirmDelete(true)} refreshProject={() => { void open(project.id); }}
      chats={chats} files={files} resource={resource} setResource={setResource} link={link} unlink={unlink}
      uploadFile={uploadFile} error={error} notice={notice} busy={busy} />}
    {confirmDelete && project && <div className="rukh-project-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) setConfirmDelete(false); }}>
      <section className="rukh-project-dialog rukh-project-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="rukh-project-delete-title" aria-describedby="rukh-project-delete-description" onKeyDown={event => { if (event.key === "Escape" && !busy) setConfirmDelete(false); }}>
        <div className="rukh-project-form">
          <span className="rukh-project-eyebrow">DELETE PROJECT</span>
          <h2 id="rukh-project-delete-title">Delete “{project.name}”?</h2>
          <p id="rukh-project-delete-description">This removes the project and its links. Your conversations and files will remain in your workspace.</p>
          <div className="rukh-project-dialog-actions">
            <button className="cw-secondary" type="button" autoFocus disabled={busy} onClick={() => setConfirmDelete(false)}>Cancel</button>
            <button className="rukh-project-danger" type="button" disabled={busy} aria-label="Confirm delete project" onClick={() => { void removeProject(); }}>{busy ? "Deleting…" : "Delete project"}</button>
          </div>
        </div>
      </section>
    </div>}
    {editing && project && <div className="rukh-project-dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) setEditing(false); }}>
      <section className="rukh-project-dialog" role="dialog" aria-modal="true" aria-labelledby="rukh-project-dialog-title" onKeyDown={event => { if (event.key === "Escape" && !busy) setEditing(false); }}>
        <form className="rukh-project-form" onSubmit={save}>
          <span className="rukh-project-eyebrow">{project ? "PROJECT SETTINGS" : "NEW PROJECT"}</span>
          <h2 id="rukh-project-dialog-title">{project ? "Edit project" : "Create a new project"}</h2>
          <p className="rukh-project-dialog-description">Give this workspace a clear name and a short description so it is easy to find later.</p>
          <label>Project name<input autoFocus aria-label="Project name" maxLength={100} required value={name} onChange={event => setName(event.target.value)} disabled={busy} placeholder="e.g. Website redesign" /></label>
          <label>Instructions · optional<textarea aria-label="Project instructions" maxLength={2000} rows={4} value={description} onChange={event => setDescription(event.target.value)} disabled={busy} placeholder="What should Rukh know about this project?" /></label>
          <p className="rukh-project-privacy-note">Only you can access this project. Linking a file or conversation does not authorize an Agent to read or act on it.</p>
          <div className="rukh-project-dialog-actions">
            <button className="cw-secondary" type="button" disabled={busy} onClick={() => setEditing(false)}>Cancel</button>
            <button className="cw-primary" disabled={busy || !name.trim()}>{busy ? "Saving…" : "Save project"}</button>
          </div>
        </form>
      </section>
    </div>}
  </section>;
}
