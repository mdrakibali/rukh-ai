import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import type {
  CoworkerClient,
  GitHubRepositoryBinding,
  GitHubRepositoryFile,
} from "@rukh/coworker-client";
import FlyRepositoryPanel from "./FlyRepositoryPanel";
import FlyCodePanel from "./FlyCodePanel";
import { AppLink } from "./appNavigation";
import "./fly-workspace.css";
import {
  DEFAULT_FILE,
  MAX_FILES,
  MAX_FILE_BYTES,
  MAX_REPOSITORY_FILE_BYTES,
  safeFilename,
  languageForFilename,
  workspacePath,
  sourceExtensions,
  readDraft,
  storageKey,
  encodedBytes,
  sha256,
  type FlyDraft,
  type FlyFile,
  type FlyLanguage,
} from "./features/fly/flyDraft";
import { FlySourceEditor } from "./features/fly/FlySourceEditor";
import { FlyLocalChanges } from "./features/fly/FlyLocalChanges";
import { FlyTaskThread } from "./features/fly/FlyTaskThread";
import {
  FlyExecutionOutput,
  type FlyOutputView,
} from "./features/fly/FlyExecutionOutput";
import { FlyExplorer } from "./features/fly/FlyExplorer";
import { useFlyTaskConversation } from "./features/fly/useFlyTaskConversation";
import { useFlySandbox } from "./features/fly/useFlySandbox";
import { createFlySourcePersistence } from "./features/fly/flySourcePersistence";
import { flyErrorMessage as errorMessage } from "./features/fly/flyErrorMessage";
import { flyTopBtnClass } from "./uiClasses";
import { Button } from "@rukh/design-system";
export { normalizeStoredDraft } from "./features/fly/flyDraft";
export { buildLineDiff } from "./features/fly/buildLineDiff";
export type { FlyDiffLine } from "./features/fly/buildLineDiff";

export default function FlyWorkspace({
  client,
  accountId,
}: {
  client: CoworkerClient;
  accountId: string;
}) {
  const [draft, setDraft] = useState<FlyDraft>(() => readDraft(accountId));
  const [draftOwner, setDraftOwner] = useState(accountId);
  const [projects, setProjects] = useState<Array<{ id: string; name: string }>>(
    [],
  );
  const [projectsError, setProjectsError] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [repositoryName, setRepositoryName] = useState("");
  const [parentBusy, setBusy] = useState("");
  const [flyBusy, setFlyBusy] = useState(false);
  const busy = parentBusy || (flyBusy ? "fly-code" : "");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [storageWarning, setStorageWarning] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [workspacePanel, setWorkspacePanel] = useState<"editor" | "changes">(
    "editor",
  );
  const [bottomPanel, setBottomPanel] = useState<FlyOutputView>("terminal");
  const [savedSnapshots, setSavedSnapshots] = useState<Record<string, string>>(
    {},
  );
  const fileInput = useRef<HTMLInputElement>(null);
  const currentScope = useRef({
    accountId,
    projectId: selectedProject,
    draft,
    repositoryName,
    busy,
  });
  currentScope.current = {
    accountId,
    projectId: selectedProject,
    draft,
    repositoryName,
    busy,
  };
  const files = draft.files;
  const active = files.find((file) => file.id === draft.activeId) ?? files[0];
  const {
    session,
    executions,
    runtimeEnabled,
    runtimeLoading,
    runtimeError,
    runtimeLabel,
    runningExecutionId,
    runPython,
    stopRun,
    openArtifactPreview,
    resetSandbox,
  } = useFlySandbox({ client, active, busy, setBusy, setError, setNotice });
  const {
    installServerWorkspace,
    syncCodeWorkspace,
    saveActive,
    saveRepositoryContextFile,
  } = createFlySourcePersistence({
    client,
    accountId,
    selectedProject,
    active,
    currentScope,
    setDraft,
    setSavedSnapshots,
    setNotice,
  });
  const {
    assistantPrompt,
    setAssistantPrompt,
    activeConversation,
    activeConversationId,
    flyTasks,
    messages,
    activity,
    conversationError,
    agentComposerRef,
    submitAssistant,
    startNewTask,
    openTask,
    resetAttempt,
    resetConversations,
  } = useFlyTaskConversation({
    client,
    accountId,
    selectedProject,
    repositoryName,
    files,
    active,
    busy,
    setBusy,
    setNotice,
    setError,
    showEditor: () => setWorkspacePanel("editor"),
    saveActive,
    saveRepositoryContextFile,
  });

  const changeProject = useCallback(
    (projectId: string) => {
      const current = currentScope.current;
      if (current.busy || current.projectId === projectId) return;
      try {
        window.sessionStorage.setItem(
          storageKey(current.accountId, current.projectId),
          JSON.stringify(current.draft),
        );
      } catch {
        setStorageWarning(true);
        return;
      }
      const next = readDraft(current.accountId, projectId);
      setDraft(next);
      setSelectedProject(projectId);
      setRepositoryName("");
      setSavedSnapshots(
        Object.fromEntries(
          next.files
            .filter((file) => file.saved)
            .map((file) => [file.id, file.content]),
        ),
      );
      resetAttempt();
    },
    [resetAttempt],
  );
  const onFlyBusyChange = useCallback((value: boolean) => {
    setFlyBusy(value);
  }, []);
  useEffect(() => {
    if (draftOwner === accountId) return;
    setDraft(readDraft(accountId));
    setDraftOwner(accountId);
    setSavedSnapshots({});
    setSelectedProject("");
    setRepositoryName("");
    resetConversations();
    resetSandbox();
  }, [accountId, draftOwner]);

  const onRepositoryBindingChange = useCallback(
    (binding: GitHubRepositoryBinding | null) => {
      setRepositoryName(binding?.full_name ?? "");
    },
    [],
  );

  const importRepositoryFiles = useCallback(
    async (items: GitHubRepositoryFile[]) => {
      if (!items.length) return;
      // The child retains this callback while downloading the selected files.
      // Bind to that render, not the possibly newer scope when download finishes.
      const scope = {
        accountId,
        projectId: selectedProject,
        draft,
        repositoryName,
      };
      const assertCurrent = () => {
        const current = currentScope.current;
        if (
          current.accountId !== scope.accountId ||
          current.projectId !== scope.projectId ||
          current.draft !== scope.draft ||
          current.repositoryName !== scope.repositoryName
        ) {
          throw new Error(
            "The editor or repository changed while files were importing. Your local files were kept; import again.",
          );
        }
      };
      assertCurrent();
      const files = scope.draft.files;
      const replaceStarter =
        files.length === 1 &&
        files[0].id === DEFAULT_FILE.id &&
        files[0].content === DEFAULT_FILE.content &&
        !files[0].saved &&
        !files[0].origin;
      const retainedFiles = replaceStarter ? [] : files;
      const expectedCommit = items[0].commit_sha;
      const expectedBranch = items[0].branch;
      if (
        items.some(
          (item) =>
            item.repository !== repositoryName ||
            item.commit_sha !== expectedCommit ||
            item.branch !== expectedBranch,
        )
      ) {
        throw new Error(
          "The selected files do not share one repository, branch and commit snapshot. Refresh the tree and retry.",
        );
      }
      const existing = new Set(
        retainedFiles
          .filter((file) => file.origin)
          .map((file) =>
            [
              file.origin!.repository,
              file.origin!.path,
              file.origin!.commitSha,
            ].join("|"),
          ),
      );
      const fresh = items.filter(
        (item) =>
          !existing.has(
            [item.repository, item.path, item.commit_sha].join("|"),
          ),
      );
      if (!fresh.length)
        throw new Error(
          "Those repository files are already present at this commit.",
        );
      if (retainedFiles.length + fresh.length > MAX_FILES)
        throw new Error(
          "Fly can hold up to " +
            MAX_FILES +
            " files. Remove a local file before importing more repository context.",
        );
      const imported: FlyFile[] = [];
      for (const item of fresh) {
        if (item.repository !== repositoryName)
          throw new Error(
            "The repository changed while these files were being imported. Refresh the repository panel.",
          );
        if (
          encodedBytes(item.content) !== item.byte_size ||
          item.byte_size > MAX_REPOSITORY_FILE_BYTES
        ) {
          throw new Error(
            item.path + " failed the repository file size check.",
          );
        }
        if (
          !/^[a-f0-9]{40}$/i.test(item.commit_sha) ||
          !/^[a-f0-9]{40}$/i.test(item.blob_sha) ||
          !/^[a-f0-9]{64}$/i.test(item.sha256)
        ) {
          throw new Error(
            item.path + " is missing valid GitHub source provenance.",
          );
        }
        const digest = await sha256(item.content);
        assertCurrent();
        if (digest !== item.sha256)
          throw new Error(item.path + " failed its SHA-256 integrity check.");
        imported.push({
          id: "github-" + globalThis.crypto.randomUUID(),
          name: safeFilename(item.path.replace(/\//g, "__")),
          language: languageForFilename(item.path),
          content: item.content,
          origin: {
            repository: item.repository,
            path: item.path,
            branch: item.branch,
            commitSha: item.commit_sha,
            repositorySha: item.blob_sha,
            sourceSha256: item.sha256,
          },
        });
      }
      assertCurrent();
      setDraft({
        files: [...retainedFiles, ...imported],
        activeId: imported[0].id,
      });
      setSavedSnapshots((current) => ({
        ...current,
        ...Object.fromEntries(imported.map((file) => [file.id, file.content])),
      }));
      setWorkspacePanel("editor");
      setNotice(
        "Imported " +
          imported.length +
          " repository file(s) from commit " +
          fresh[0].commit_sha.slice(0, 12) +
          ". Fly will save verified private snapshots before attaching them to the Agent.",
      );
    },
    [accountId, selectedProject, draft, repositoryName],
  );

  useEffect(() => {
    if (draftOwner !== accountId) return;
    try {
      window.sessionStorage.setItem(
        storageKey(accountId, selectedProject),
        JSON.stringify(draft),
      );
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  }, [accountId, draft, draftOwner, selectedProject]);

  useEffect(() => {
    const controller = new AbortController();
    client
      .projects(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted)
          setProjects(
            value.items.map((item) => ({ id: item.id, name: item.name })),
          );
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setProjectsError(errorMessage(failure));
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => setPreviewOpen(false), [draft.activeId]);

  function updateContent(content: string) {
    if (!active) return;
    if (encodedBytes(content) > MAX_FILE_BYTES) {
      setError("Fly supports source files up to 512 KB each.");
      return;
    }
    setDraft((current) => ({
      ...current,
      files: current.files.map((file) =>
        file.id === active.id ? { ...file, content, saved: undefined } : file,
      ),
    }));
    setError("");
    setNotice("");
  }

  function createFile() {
    if (busy) return;
    if (files.length >= MAX_FILES) {
      setError("Fly supports up to 12 local source files in one workspace.");
      return;
    }
    let index = 1;
    let name = "module-" + index + ".py";
    while (files.some((file) => file.name === name)) {
      index += 1;
      name = "module-" + index + ".py";
    }
    const file: FlyFile = {
      id: globalThis.crypto.randomUUID(),
      name,
      language: "python",
      content: "",
    };
    setDraft((current) => ({
      files: [...current.files, file],
      activeId: file.id,
    }));
    setError("");
    setNotice(name + " created as a local draft.");
  }

  async function uploadFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!sourceExtensions.test(file.name)) {
      setError(
        "Choose a text source file such as Python, JavaScript, TypeScript, HTML, CSS, JSON, SQL or Markdown.",
      );
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError("Fly supports source files up to 512 KB each.");
      return;
    }
    if (files.length >= MAX_FILES) {
      setError("Fly supports up to 12 local source files in one workspace.");
      return;
    }
    setBusy("upload");
    setError("");
    setNotice("");
    try {
      const content = await file.text();
      if (content.includes("\u0000"))
        throw new Error("This file is binary, not a plain-text source file.");
      const name = safeFilename(file.name);
      const next: FlyFile = {
        id: globalThis.crypto.randomUUID(),
        name,
        language: languageForFilename(name),
        content,
      };
      setDraft((current) => ({
        files: [...current.files, next],
        activeId: next.id,
      }));
      setNotice(name + " opened as a local draft.");
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function saveFile() {
    if (busy || !active) return;
    const scope = { accountId, projectId: selectedProject };
    const current = () =>
      currentScope.current.accountId === scope.accountId &&
      currentScope.current.projectId === scope.projectId;
    setBusy("save");
    setError("");
    setNotice("");
    try {
      await saveActive();
      if (current())
        setNotice(
          "Saved " +
            active.name +
            " as a verified private source snapshot in Rukh Files." +
            (selectedProject ? " Linked to the selected project." : ""),
        );
    } catch (failure) {
      if (current()) setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  function removeFile(id: string) {
    if (busy) return;
    if (files.length <= 1) {
      setError("Fly keeps at least one source file in the workspace.");
      return;
    }
    const remaining = files.filter((file) => file.id !== id);
    setDraft((current) => ({
      files: remaining,
      activeId: current.activeId === id ? remaining[0].id : current.activeId,
    }));
    setError("");
  }

  const changedFiles = files.filter((file) => {
    const baseline = savedSnapshots[file.id];
    return baseline === undefined ? !file.saved : baseline !== file.content;
  });
  const baseWorkspace =
    draft.workspace?.projectId === selectedProject
      ? draft.workspace
      : undefined;
  const localMatches = Boolean(
    baseWorkspace &&
    baseWorkspace.files.length === files.length &&
    files.every(
      (file) =>
        file.saved &&
        baseWorkspace.files.some(
          (item) =>
            item.path === workspacePath(file) &&
            item.sha256 === file.saved!.sha256,
        ),
    ),
  );
  const pristineStarter =
    files.length === 1 &&
    files[0].id === DEFAULT_FILE.id &&
    files[0].content === DEFAULT_FILE.content &&
    !files[0].saved &&
    !files[0].origin;
  const localCodeChanges = !localMatches && !pristineStarter;
  if (draftOwner !== accountId)
    return (
      <section
        className="p-4 text-[13px] text-muted-foreground"
        aria-label="Fly code workspace"
      >
        <p className="m-0">Loading your workspace…</p>
      </section>
    );
  return (
    <section
      className="rukh-fly-workspace flex min-h-screen w-full flex-col bg-background text-foreground"
      aria-label="Fly code workspace"
    >
      <header className="rukh-fly-v2-topbar gap-3 px-4 py-2.5 flex flex-wrap items-center justify-between border-b border-border bg-card">
        <div className="rukh-fly-v2-brand gap-2 flex items-center text-[13px]">
          <AppLink
            className="font-bold tracking-tight font-display text-[15px] text-foreground no-underline hover:text-primary"
            href="/coworker"
            aria-label="Back to Rukh AI Coworker"
          >
            rukh<sup className="ml-0.5 text-[10px] text-primary">AI</sup>
          </AppLink>
          <span className="text-muted-foreground">/</span>
          <strong className="font-semibold text-foreground">Fly</strong>
          <small className="text-[11px] text-muted-foreground">
            {projects.find((project) => project.id === selectedProject)?.name ??
              "Personal workspace"}
          </small>
        </div>
        <div className="rukh-fly-v2-top-actions gap-2 flex flex-wrap items-center">
          <span
            className="rukh-fly-v2-repo-badge px-2 py-1 font-medium inline-flex items-center rounded-md border border-border bg-surface-raised text-[11px] text-muted-foreground"
            title={
              repositoryName
                ? "Connected GitHub repository · read-only source access"
                : "No GitHub repository connected"
            }
          >
            {repositoryName ? "GitHub · " + repositoryName : "Local workspace"}
          </span>
          <span
            className={`rukh-fly-v2-runtime gap-1.5 px-2 py-1 font-medium inline-flex items-center rounded-md border text-[11px] ${runtimeEnabled ? "is-enabled border-success-border bg-success-soft text-success" : "border-border bg-muted text-muted-foreground"}`}
            role="status"
          >
            <i
              className={`size-1.5 inline-block rounded-full ${runtimeEnabled ? "bg-success" : "bg-muted-foreground"}`}
            />
            {runtimeLoading
              ? "Checking runtime"
              : runtimeEnabled
                ? "Python 3.11 ready"
                : "Runtime unavailable"}
          </span>
          <Button
            className={flyTopBtnClass}
            type="button"
            onClick={createFile}
            disabled={Boolean(busy) || files.length >= MAX_FILES}
          >
            New file
          </Button>
          <Button
            className={flyTopBtnClass}
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={Boolean(busy) || files.length >= MAX_FILES}
          >
            Upload
          </Button>
          <Button
            className={flyTopBtnClass}
            type="button"
            onClick={saveFile}
            disabled={Boolean(busy) || !active}
          >
            {busy === "save" ? "Saving…" : "Save"}
          </Button>
          <Button
            className={`is-primary px-3 font-semibold inline-flex min-h-[32px] shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-primary text-[11px] text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45`}
            type="button"
            onClick={() => void runPython()}
            disabled={
              Boolean(busy) ||
              Boolean(runningExecutionId) ||
              runtimeLoading ||
              runtimeEnabled !== true ||
              active?.language !== "python" ||
              !active?.content.trim()
            }
          >
            {busy === "run" ? "Running…" : "Run Python 3.11"}
          </Button>
          <input
            ref={fileInput}
            className="rukh-fly-file-input hidden"
            type="file"
            aria-label="Upload source file"
            accept=".py,.js,.jsx,.mjs,.cjs,.ts,.tsx,.html,.htm,.css,.scss,.json,.md,.markdown,.txt,.yaml,.yml,.toml,.xml,.sql,.sh,.bash,.go,.rs,.java,.kt,.dart,.swift,.c,.h,.cpp,.hpp,.cs,.php,.rb,.vue,.svelte,.astro,.graphql"
            onChange={(event) => void uploadFile(event)}
          />
        </div>
      </header>

      {(error ||
        runtimeError ||
        projectsError ||
        storageWarning ||
        notice ||
        conversationError) && (
        <div className="rukh-fly-v2-feedback gap-1.5 px-4 py-2 grid border-b border-border bg-surface-raised text-[12px]">
          {error && (
            <p className="m-0 text-destructive" role="alert">
              {error}
            </p>
          )}
          {runtimeError && (
            <p className="m-0 text-destructive" role="alert">
              Runtime status could not be verified: {runtimeError}
            </p>
          )}
          {projectsError && (
            <p className="m-0 text-destructive" role="alert">
              Projects could not be loaded: {projectsError}
            </p>
          )}
          {storageWarning && (
            <p className="m-0 text-warning" role="alert">
              Save source files to Rukh Files before leaving; this tab cannot
              preserve local drafts.
            </p>
          )}
          {notice && (
            <p className="m-0 text-primary" role="status">
              {notice}
            </p>
          )}
          {conversationError && (
            <p className="m-0 text-destructive" role="alert">
              {conversationError}
            </p>
          )}
        </div>
      )}

      <div className="rukh-fly-v2-layout min-h-0 grid flex-1 grid-cols-[235px_minmax(320px,.95fr)_minmax(360px,1.25fr)] grid-rows-[minmax(360px,1fr)_225px] bg-background max-[1180px]:grid-cols-[220px_minmax(0,1fr)] max-[1180px]:grid-rows-none max-[900px]:grid-cols-1">
        <FlyExplorer
          projects={projects}
          selectedProject={selectedProject}
          changeProject={changeProject}
          runtimeLabel={runtimeLabel}
          busy={busy}
          flyTasks={flyTasks}
          activeConversationId={activeConversationId}
          openTask={openTask}
          startNewTask={startNewTask}
          files={files}
          activeId={active?.id}
          createFile={createFile}
          removeFile={removeFile}
          selectFile={(id) => {
            setDraft((current) => ({ ...current, activeId: id }));
            setWorkspacePanel("editor");
          }}
        >
          <FlyRepositoryPanel
            client={client}
            projectId={selectedProject}
            onProjectChange={changeProject}
            onBindingChange={onRepositoryBindingChange}
            onImportFiles={importRepositoryFiles}
          />
        </FlyExplorer>

        <FlyTaskThread
          client={client}
          activeConversation={activeConversation}
          activity={activity}
          messages={messages}
          activeName={active?.name}
          hasSource={Boolean(active?.content.trim())}
          assistantPrompt={assistantPrompt}
          agentComposerRef={agentComposerRef}
          setAssistantPrompt={setAssistantPrompt}
          submitAssistant={submitAssistant}
          busy={busy}
          conversationError={conversationError}
        />

        <section
          className="rukh-fly-v2-code min-w-0 flex min-h-[380px] flex-col overflow-hidden bg-code-bg text-code-text"
          aria-label="Code editor and changes"
        >
          <header className="rukh-fly-v2-code-heading gap-3 px-4 py-2.5 flex items-center justify-between border-b border-code-border bg-code-panel">
            <div className="gap-0.5 grid">
              <span className="font-bold text-[9px] tracking-[0.14em] text-code-muted uppercase">
                WORKSPACE
              </span>
              <h2 className="m-0 font-semibold text-[13px] text-code-text">
                Code &amp; changes
              </h2>
            </div>
            <div
              className="rukh-fly-v2-tabs gap-1 p-0.5 inline-flex rounded-lg border border-code-border bg-code-bg"
              role="tablist"
              aria-label="Code workspace views"
            >
              <Button
                type="button"
                role="tab"
                aria-selected={workspacePanel === "editor"}
                className={`px-2.5 py-1 font-semibold cursor-pointer rounded-md border-0 text-[11px] transition-colors ${workspacePanel === "editor" ? "is-active bg-code-surface text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`}
                onClick={() => setWorkspacePanel("editor")}
              >
                Editor
              </Button>
              <Button
                type="button"
                role="tab"
                aria-selected={workspacePanel === "changes"}
                className={`gap-1.5 px-2.5 py-1 font-semibold inline-flex cursor-pointer items-center rounded-md border-0 text-[11px] transition-colors ${workspacePanel === "changes" ? "is-active bg-code-surface text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`}
                onClick={() => setWorkspacePanel("changes")}
              >
                Changes{" "}
                <span className="rounded px-1.5 py-0.5 bg-code-panel font-mono text-[10px] text-code-muted">
                  {changedFiles.length}
                </span>
              </Button>
            </div>
          </header>

          {workspacePanel === "editor" ? (
            <FlySourceEditor
              active={active}
              busy={busy}
              onContentChange={updateContent}
              previewOpen={previewOpen}
              togglePreview={() => setPreviewOpen((value) => !value)}
              onLanguageChange={(language: FlyLanguage) => {
                if (active)
                  setDraft((current) => ({
                    ...current,
                    files: current.files.map((file) =>
                      file.id === active.id ? { ...file, language } : file,
                    ),
                  }));
              }}
              saveFile={saveFile}
              runPython={runPython}
            />
          ) : (
            <FlyLocalChanges
              changedFiles={changedFiles}
              savedSnapshots={savedSnapshots}
              onOpen={(id) => {
                setDraft((current) => ({ ...current, activeId: id }));
                setWorkspacePanel("editor");
              }}
            />
          )}
        </section>

        <FlyExecutionOutput
          session={session}
          executions={executions}
          runningExecutionId={runningExecutionId}
          busy={busy}
          bottomPanel={bottomPanel}
          setBottomPanel={setBottomPanel}
          stopRun={stopRun}
          openArtifactPreview={openArtifactPreview}
        >
          <FlyCodePanel
            key={accountId + ":" + selectedProject}
            client={client}
            projectId={selectedProject}
            localChanges={localCodeChanges}
            parentBusy={Boolean(parentBusy)}
            editorManifestSha256={localMatches ? baseWorkspace!.sha256 : null}
            syncWorkspace={syncCodeWorkspace}
            onWorkspaceApplied={installServerWorkspace}
            onWorkspaceLoaded={installServerWorkspace}
            onBusyChange={onFlyBusyChange}
          />
        </FlyExecutionOutput>
      </div>
    </section>
  );
}
