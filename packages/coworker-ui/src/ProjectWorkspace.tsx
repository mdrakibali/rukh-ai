import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  type ProjectRecord,
  type ProjectDetail,
  type ConversationRecord,
  type SourceDocument,
} from "@rukh/coworker-client";
import NavigationIcon from "./WorkspaceNavigationIcon";
import {
  ProjectDetailPanel,
  updatedLabel,
  type ProjectTab,
} from "./features/projects/ProjectDetailPanel";
import { Button } from "@rukh/design-system";
import {
  cwDesignedPageClass,
  cwErrorClass,
  cwFieldLabelClass,
  cwInputClass,
  cwNoticeClass,
  cwPageHeadingClass,
  cwPrimaryCompactClass,
  cwProjectCardClass,
  cwSecondaryBtnClass,
  cwTextareaClass,
  cwTextBtnClass,
} from "./uiClasses";
const message = (error: unknown) =>
  error instanceof Error ? error.message : "The project could not be updated.";
export default function ProjectWorkspace({
  client,
  onCreateModeChange,
}: {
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
    client
      .projects(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) setProjects(value.items);
      })
      .catch((cause) => {
        if (!controller.signal.aborted) setError(message(cause));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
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
        const saved = await client.editProject(
          project.id,
          name.trim(),
          description.trim(),
          project.revision,
        );
        setProject((current) => (current ? { ...current, ...saved } : null));
      } else {
        const fingerprint = JSON.stringify({
          name: name.trim(),
          description: description.trim(),
        });
        if (attempt.current?.fingerprint !== fingerprint) {
          attempt.current = { fingerprint, key: crypto.randomUUID() };
        }
        const created = await client.createProject(
          name.trim(),
          description.trim(),
          attempt.current.key,
        );
        setProject({ ...created, resources: [] });
        setActiveTab("overview");
        try {
          const [conversations, documents] = await Promise.all([
            client.conversations(),
            client.documents(),
          ]);
          setChats(conversations.items);
          setFiles(documents.documents);
        } catch (cause) {
          setError(
            "Project saved, but existing work could not be loaded. " +
              message(cause),
          );
        }
        attempt.current = null;
      }
      setEditing(false);
      setRevision((value) => value + 1);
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
      setProjects((items) => items.filter((item) => item.id !== current.id));
      setConfirmDelete(false);
      setResource("");
      setActiveTab("overview");
      setNotice(result.message || "Project deleted.");
      setRevision((value) => value + 1);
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
      const saved = await client.linkProjectResource(
        project.id,
        type,
        id,
        project.revision,
      );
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
      setProject(
        await client.unlinkProjectResource(
          project.id,
          type,
          id,
          project.revision,
        ),
      );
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
      const saved = await client.linkProjectResource(
        latest.id,
        "document",
        uploaded.id,
        latest.revision,
      );
      setProject(saved);
      setNotice(
        "Uploaded " + uploaded.filename + " and added it to this project.",
      );
      try {
        const documents = await client.documents();
        setFiles(documents.documents);
      } catch (cause) {
        setError(
          "The file was added to this project, but the file list could not refresh. " +
            message(cause),
        );
      }
    } catch (cause) {
      if (uploaded) {
        try {
          const [latest, documents] = await Promise.all([
            client.project(project.id),
            client.documents(),
          ]);
          setProject(latest);
          setFiles(documents.documents);
        } catch {
          // The uploaded source remains in the private workspace even if refresh fails.
        }
        setError(
          uploaded.filename +
            " was uploaded, but could not be linked to this project. " +
            message(cause),
        );
      } else {
        setError(message(cause));
      }
    } finally {
      input.value = "";
      setBusy(false);
    }
  }

  const filteredProjects = projects.filter((item) => {
    const query = search.trim().toLocaleLowerCase();
    return (
      !query ||
      item.name.toLocaleLowerCase().includes(query) ||
      item.description.toLocaleLowerCase().includes(query)
    );
  });

  const dangerBtnClass =
    "inline-flex min-h-[40px] w-auto items-center justify-center rounded-[10px] border border-destructive-border bg-card px-3.5 py-2 text-[12px] font-semibold text-destructive cursor-pointer hover:bg-destructive-soft disabled:cursor-not-allowed disabled:opacity-65";
  return (
    <section
      className={`${cwDesignedPageClass} rukh-projects-page pb-14 max-[900px]:px-5 max-[900px]:pb-10 max-[640px]:px-4 max-[640px]:pb-8 max-w-[1320px] px-[clamp(20px,4vw,52px)] pt-[34px] max-[900px]:pt-[26px] max-[640px]:pt-[22px]`}
      aria-label={editing && !project ? "New project form" : "Projects"}
    >
      {editing && !project ? (
        <div
          className="rukh-project-create-page px-6 pt-7 max-[640px]:px-4 max-[640px]:pb-8 grid min-h-[calc(100dvh-96px)] w-full place-items-center pb-[104px] max-[640px]:min-h-[calc(100dvh-88px)] max-[640px]:items-start max-[640px]:pt-[18px]"
          aria-label="New project form"
        >
          <form
            className="rukh-project-create-form px-6 pb-6 pt-7 max-[640px]:pb-5 flex min-h-[472px] w-[min(100%,532px)] flex-col gap-[18px] rounded-[14px] border border-border bg-card text-foreground max-[640px]:min-h-[min(500px,calc(100dvh-130px))] max-[640px]:px-[18px] max-[640px]:pt-[22px]"
            onSubmit={save}
          >
            <h2
              id="rukh-project-create-title"
              className="m-0 font-semibold text-[26px] leading-[1.25] tracking-[-0.025em] text-foreground"
            >
              Create a project
            </h2>
            <p
              id="rukh-project-create-description"
              className="mb-2 mt-[-10px] text-[13px] leading-[1.55] text-muted-foreground"
            >
              Keep related chats and files together.
            </p>
            {error && (
              <div className={cwErrorClass} role="alert">
                {error}
              </div>
            )}
            <label
              className={cwFieldLabelClass}
              htmlFor="rukh-project-create-name"
            >
              Project name
              <input
                id="rukh-project-create-name"
                className={`${cwInputClass} min-h-[44px] bg-background`}
                aria-label="Project name"
                autoFocus
                maxLength={100}
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={busy}
                placeholder="Rukh launch"
              />
            </label>
            <label
              className={cwFieldLabelClass}
              htmlFor="rukh-project-create-instructions"
            >
              Instructions · optional
              <textarea
                id="rukh-project-create-instructions"
                className={`${cwTextareaClass} min-h-[104px] bg-background`}
                aria-label="Project instructions"
                maxLength={2000}
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                disabled={busy}
                placeholder="What should Rukh know about this project?"
              />
            </label>
            <div className="gap-2.5 mt-auto grid grid-cols-2">
              <Button
                className={`${cwSecondaryBtnClass} w-full justify-center`}
                type="button"
                disabled={busy}
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
              <Button
                className={`${cwPrimaryCompactClass} w-full justify-center`}
                type="submit"
                disabled={busy || !name.trim()}
              >
                {busy ? "Creating…" : "Create project"}
              </Button>
            </div>
          </form>
        </div>
      ) : !project ? (
        <>
          <header
            className={`${cwPageHeadingClass} pt-3.5 max-[640px]:mb-6 max-[640px]:pt-0 mb-[41px] items-start max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-[18px]`}
          >
            <div>
              <h1 className="m-0 font-semibold text-[26px] leading-[39px] tracking-[-0.02em] text-foreground">
                Projects
              </h1>
              <p className="mb-0 leading-5 mt-[5px] text-[13px] text-muted-foreground">
                Give every idea a place to grow.
              </p>
            </div>
            <Button
              className={`${cwPrimaryCompactClass} max-[640px]:self-start`}
              disabled={loading || Boolean(error)}
              onClick={() => edit(null)}
            >
              + New project
            </Button>
          </header>
          {error && (
            <div className={cwErrorClass} role="alert">
              {error}
              <Button
                className={cwTextBtnClass}
                onClick={() => setRevision((value) => value + 1)}
              >
                Refresh
              </Button>
            </div>
          )}
          {notice && (
            <p className={cwNoticeClass} role="status">
              {notice}
            </p>
          )}
          <div className="gap-4 mb-[23px] flex items-center justify-between max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[9px]">
            <label className="px-3.5 flex min-h-[44px] w-full items-center gap-[11px] rounded-[11px] border border-border bg-card [&_svg]:size-[18px] [&_svg]:text-muted-foreground">
              <NavigationIcon name="search" />
              <input
                className="min-w-0 p-0 w-full border-0 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none max-[900px]:text-[16px]"
                type="search"
                aria-label="Search projects"
                placeholder="Search projects…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>
          {loading ? (
            <p
              className="py-[26px] text-[13px] text-muted-foreground"
              role="status"
            >
              Loading projects…
            </p>
          ) : error && projects.length === 0 ? null : filteredProjects.length >
            0 ? (
            <div className="gap-5 grid grid-cols-3 max-[1050px]:grid-cols-2 max-[640px]:grid-cols-1">
              {filteredProjects.map((item) => (
                <Button
                  type="button"
                  className={cwProjectCardClass}
                  key={item.id}
                  disabled={busy}
                  onClick={() => {
                    void open(item.id);
                  }}
                >
                  <span className="[&_svg]:size-5 grid size-[34px] shrink-0 place-items-center rounded-[9px] bg-muted text-primary">
                    <NavigationIcon name="folder" />
                  </span>
                  <span className="mt-3.5 font-semibold block w-full truncate text-[15px] text-foreground">
                    {item.name}
                  </span>
                  <span className="rukh-project-card-meta mt-[7px] block w-full text-[12px] leading-[1.5] break-words text-muted-foreground">
                    {typeof item.conversation_count === "number"
                      ? `${item.conversation_count} ${item.conversation_count === 1 ? "chat" : "chats"} · `
                      : ""}
                    Updated {updatedLabel(item.updated_at)}
                  </span>
                </Button>
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="my-6 mt-16 px-7 mx-auto flex max-w-[540px] flex-col items-center rounded-[18px] border border-dashed border-border-strong bg-card py-[42px] text-center">
              <span className="grid size-[52px] place-items-center rounded-[15px] bg-primary-soft text-primary [&_svg]:size-[25px]">
                <NavigationIcon name="folder" />
              </span>
              <h2 className="font-semibold mt-[18px] mb-[7px] text-[18px] text-foreground">
                Your projects start here
              </h2>
              <p className="mb-5 mt-0 max-w-[390px] text-[13px] leading-[1.65] text-muted-foreground">
                Create a project to keep its conversations and source files in
                one organized space.
              </p>
              <Button
                className={cwPrimaryCompactClass}
                disabled={loading}
                onClick={() => edit(null)}
              >
                Create your first project
              </Button>
            </div>
          ) : (
            <p className="py-[26px] text-[13px] text-muted-foreground">
              No projects match “{search}”. Try another search.
            </p>
          )}
        </>
      ) : (
        <ProjectDetailPanel
          project={project}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          backToProjects={backToProjects}
          editProject={() => edit(project)}
          confirmDelete={() => setConfirmDelete(true)}
          refreshProject={() => {
            void open(project.id);
          }}
          chats={chats}
          files={files}
          resource={resource}
          setResource={setResource}
          link={link}
          unlink={unlink}
          uploadFile={uploadFile}
          error={error}
          notice={notice}
          busy={busy}
        />
      )}
      {confirmDelete && project && (
        <div
          className="rukh-project-dialog-backdrop inset-0 p-5 max-[640px]:p-0 fixed z-[300] grid place-items-center bg-scrim max-[640px]:items-end"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setConfirmDelete(false);
          }}
        >
          <section
            className="max-h-[min(90dvh,720px)] w-[min(100%,520px)] overflow-y-auto rounded-[18px] border border-border bg-card shadow-md max-[640px]:max-h-[92dvh] max-[640px]:w-full max-[640px]:rounded-b-none"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="rukh-project-delete-title"
            aria-describedby="rukh-project-delete-description"
            onKeyDown={(event) => {
              if (event.key === "Escape" && !busy) setConfirmDelete(false);
            }}
          >
            <div className="gap-4 grid p-[26px] max-[640px]:px-[18px] max-[640px]:pt-[22px] max-[640px]:pb-[26px]">
              <span className="m-0 font-bold block text-[10px] tracking-[0.1em] text-muted-foreground">
                DELETE PROJECT
              </span>
              <h2
                id="rukh-project-delete-title"
                className="m-0 font-semibold text-[21px] tracking-[-0.025em] text-foreground"
              >
                Delete “{project.name}”?
              </h2>
              <p
                id="rukh-project-delete-description"
                className="-mt-1 mb-0.5 text-[13px] leading-[1.65] text-muted-foreground"
              >
                This removes the project and its links. Your conversations and
                files will remain in your workspace.
              </p>
              <div className="mt-1 flex justify-end gap-[9px]">
                <Button
                  className={cwSecondaryBtnClass}
                  type="button"
                  autoFocus
                  disabled={busy}
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancel
                </Button>
                <Button
                  className={dangerBtnClass}
                  type="button"
                  disabled={busy}
                  aria-label="Confirm delete project"
                  onClick={() => {
                    void removeProject();
                  }}
                >
                  {busy ? "Deleting…" : "Delete project"}
                </Button>
              </div>
            </div>
          </section>
        </div>
      )}
      {editing && project && (
        <div
          className="rukh-project-dialog-backdrop inset-0 p-5 max-[640px]:p-0 fixed z-[300] grid place-items-center bg-scrim max-[640px]:items-end"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setEditing(false);
          }}
        >
          <section
            className="max-h-[min(90dvh,720px)] w-[min(100%,520px)] overflow-y-auto rounded-[18px] border border-border bg-card shadow-md max-[640px]:max-h-[92dvh] max-[640px]:w-full max-[640px]:rounded-b-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rukh-project-dialog-title"
            onKeyDown={(event) => {
              if (event.key === "Escape" && !busy) setEditing(false);
            }}
          >
            <form
              className="gap-3.5 grid p-[26px] max-[640px]:px-[18px] max-[640px]:pt-[22px] max-[640px]:pb-[26px]"
              onSubmit={save}
            >
              <span className="m-0 font-bold block text-[10px] tracking-[0.1em] text-muted-foreground">
                {project ? "PROJECT SETTINGS" : "NEW PROJECT"}
              </span>
              <h2
                id="rukh-project-dialog-title"
                className="m-0 font-semibold text-[22px] tracking-[-0.025em] text-foreground"
              >
                {project ? "Edit project" : "Create a new project"}
              </h2>
              <p className="-mt-[7px] mb-[3px] text-[12px] leading-[1.6] text-muted-foreground">
                Give this workspace a clear name and a short description so it
                is easy to find later.
              </p>
              <label className={cwFieldLabelClass}>
                Project name
                <input
                  className={`${cwInputClass} bg-background`}
                  autoFocus
                  aria-label="Project name"
                  maxLength={100}
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={busy}
                  placeholder="e.g. Website redesign"
                />
              </label>
              <label className={cwFieldLabelClass}>
                Instructions · optional
                <textarea
                  className={`${cwTextareaClass} bg-background`}
                  aria-label="Project instructions"
                  maxLength={2000}
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  disabled={busy}
                  placeholder="What should Rukh know about this project?"
                />
              </label>
              <p className="m-0 px-3 rounded-[9px] bg-muted py-[11px] text-[10px] leading-[1.6] text-muted-foreground">
                Only you can access this project. Linking a file or conversation
                does not authorize an Agent to read or act on it.
              </p>
              <div className="mt-1 flex justify-end gap-[9px]">
                <Button
                  className={cwSecondaryBtnClass}
                  type="button"
                  disabled={busy}
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className={cwPrimaryCompactClass}
                  disabled={busy || !name.trim()}
                >
                  {busy ? "Saving…" : "Save project"}
                </Button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
