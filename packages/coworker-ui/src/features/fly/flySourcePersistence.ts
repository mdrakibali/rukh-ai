import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type {
  CoworkerClient,
  FlyWorkspaceManifest,
  FlyWorkspaceSync,
} from "@rukh/coworker-client";
import {
  MAX_FILES,
  MAX_FILE_BYTES,
  MAX_REPOSITORY_FILE_BYTES,
  encodedBytes,
  languageForFilename,
  safeFilename,
  safeWorkspacePath,
  sha256,
  workspacePath,
  type FlyDraft,
  type FlyFile,
  type SavedSource,
} from "./flyDraft";

interface SourcePersistenceOptions {
  client: CoworkerClient;
  accountId: string;
  selectedProject: string;
  active?: FlyFile;
  currentScope: MutableRefObject<{
    accountId: string;
    projectId: string;
    draft: FlyDraft;
  }>;
  setDraft: Dispatch<SetStateAction<FlyDraft>>;
  setSavedSnapshots: Dispatch<SetStateAction<Record<string, string>>>;
  setNotice(value: string): void;
}

/** Source snapshots and workspace manifests are installed only after their owner,
 * project, source bytes and saved versions still match the pending operation. */
export function createFlySourcePersistence({
  client,
  accountId,
  selectedProject,
  active,
  currentScope,
  setDraft,
  setSavedSnapshots,
  setNotice,
}: SourcePersistenceOptions) {
  async function installServerWorkspace(
    value: FlyWorkspaceManifest,
    expected = currentScope.current,
  ) {
    if (value.project_id !== expected.projectId || !expected.projectId)
      throw new Error("The saved workspace belongs to a different project.");
    const before = expected.draft;
    const activePath = before.files.find((file) => file.id === before.activeId);
    const seen = new Set<string>();
    const editorIds = new Set<string>();
    const next: FlyFile[] = [];
    let total = 0;
    for (const file of value.files) {
      if (!safeWorkspacePath(file.path) || seen.has(file.path))
        throw new Error(
          "The server workspace contains an invalid or repeated path.",
        );
      seen.add(file.path);
      const size = encodedBytes(file.content);
      total += size;
      if (
        size !== file.byte_size ||
        size > MAX_REPOSITORY_FILE_BYTES ||
        total > 1024 * 1024 ||
        (await sha256(file.content)) !== file.sha256
      ) {
        throw new Error(
          file.path +
            " failed workspace integrity verification. Your local files were kept.",
        );
      }
      const previous = before.files.find(
        (item) => workspacePath(item) === file.path,
      );
      let id = previous?.id ?? "fly-path-" + encodeURIComponent(file.path);
      while (editorIds.has(id))
        id =
          "fly-path-" +
          encodeURIComponent(file.path) +
          "-" +
          crypto.randomUUID();
      editorIds.add(id);
      next.push({
        id,
        name: file.path,
        path: file.path,
        language: languageForFilename(file.path),
        content: file.content,
        saved: {
          documentId: file.document_id,
          versionId: file.version_id,
          sha256: file.sha256,
          filename: file.path,
        },
        origin: file.origin
          ? {
              repository: file.origin.repository,
              path: file.path,
              branch: file.origin.branch,
              commitSha: file.origin.commit_sha,
              repositorySha: file.origin.blob_sha,
              sourceSha256: file.origin.source_sha256,
            }
          : undefined,
      });
    }
    const current = currentScope.current;
    if (
      current.accountId !== expected.accountId ||
      current.projectId !== expected.projectId ||
      current.draft !== before
    ) {
      throw new Error(
        "The editor changed while this workspace was loading. Your local files were kept.",
      );
    }
    const activeId =
      next.find(
        (file) =>
          workspacePath(file) === (activePath && workspacePath(activePath)),
      )?.id ??
      next[0]?.id ??
      "";
    setDraft({
      files: next,
      activeId,
      workspace: {
        projectId: value.project_id,
        revision: value.revision,
        sha256: value.sha256,
        files: next.map((file) => ({
          path: workspacePath(file),
          sha256: file.saved!.sha256,
        })),
      },
    });
    setSavedSnapshots(
      Object.fromEntries(next.map((file) => [file.id, file.content])),
    );
    setNotice(
      "Loaded verified private workspace revision " + value.revision + ".",
    );
  }

  async function syncCodeWorkspace(
    current: FlyWorkspaceManifest,
  ): Promise<FlyWorkspaceManifest> {
    const scope = currentScope.current;
    if (!scope.projectId || scope.projectId !== current.project_id)
      throw new Error("Choose the workspace project before syncing.");
    const assertCurrent = () => {
      if (
        currentScope.current.accountId !== scope.accountId ||
        currentScope.current.projectId !== scope.projectId ||
        currentScope.current.draft !== scope.draft
      ) {
        throw new Error(
          "The editor changed during preparation. Your local files were kept; sync again.",
        );
      }
    };
    const snapshot = scope.draft.files;
    if (snapshot.length > MAX_FILES)
      throw new Error("Fly supports up to 12 workspace files.");
    const origins = snapshot.flatMap((file) =>
      file.origin ? [file.origin] : [],
    );
    const pinned = origins[0]
      ? {
          repository: origins[0].repository,
          branch: origins[0].branch,
          commit_sha: origins[0].commitSha,
        }
      : {
          repository: current.repository,
          branch: current.branch,
          commit_sha: current.commit_sha,
        };
    if (
      !pinned.repository ||
      !pinned.branch ||
      !/^[a-f0-9]{40}$/i.test(pinned.commit_sha)
    )
      throw new Error(
        "Import repository files pinned to a commit before syncing.",
      );
    if (
      origins.some(
        (origin) =>
          origin.repository !== pinned.repository ||
          origin.branch !== pinned.branch ||
          origin.commitSha !== pinned.commit_sha,
      )
    ) {
      throw new Error(
        "Workspace files must share one repository, branch and commit snapshot.",
      );
    }
    const paths = snapshot.map(workspacePath);
    if (
      paths.some((path) => !safeWorkspacePath(path)) ||
      new Set(paths).size !== paths.length
    )
      throw new Error("Choose unique, safe paths for every workspace file.");
    let total = 0;
    const entries: FlyWorkspaceSync["files"] = [];
    for (const file of snapshot) {
      const path = workspacePath(file);
      const size = encodedBytes(file.content);
      total += size;
      if (
        size > MAX_REPOSITORY_FILE_BYTES ||
        total > 512 * 1024 ||
        file.content.includes("\x00")
      )
        throw new Error(path + " is binary or exceeds the workspace limit.");
      const digest = await sha256(file.content);
      assertCurrent();
      const catalog = await client.workspaceManifest();
      assertCurrent();
      const uploadName =
        safeFilename(path.replace(/\//g, "__")) +
        "-" +
        digest.slice(0, 8) +
        ".txt";
      let source = catalog.documents.find(
        (item) =>
          item.available &&
          item.sha256 === digest &&
          ((item.document_id === file.saved?.documentId &&
            item.version_id === file.saved.versionId) ||
            item.name === uploadName),
      );
      if (!source) {
        const uploaded = await client.upload(
          new File([file.content], uploadName, { type: "text/plain" }),
        );
        assertCurrent();
        const refreshed = await client.workspaceManifest();
        assertCurrent();
        source = refreshed.documents.find(
          (item) =>
            item.document_id === uploaded.id &&
            item.available &&
            item.sha256 === digest,
        );
      }
      if (!source)
        throw new Error(
          path +
            " has no verified private source version. Your editor contents were kept.",
        );
      const project = await client.project(scope.projectId);
      assertCurrent();
      if (
        !project.resources.some(
          (item) =>
            item.resource_type === "document" &&
            item.resource_id === source!.document_id,
        )
      ) {
        await client.linkProjectResource(
          scope.projectId,
          "document",
          source.document_id,
          project.revision,
        );
        assertCurrent();
      }
      let originalDigest = file.origin?.sourceSha256;
      if (file.origin && !originalDigest) {
        const original = await client.githubRepositoryFile(
          scope.projectId,
          path,
          file.origin.commitSha,
        );
        assertCurrent();
        if (original.blob_sha !== file.origin.repositorySha)
          throw new Error(
            path + " no longer matches the pinned GitHub source.",
          );
        originalDigest = original.sha256;
      }
      entries.push({
        path,
        document_id: source.document_id,
        version_id: source.version_id,
        sha256: digest,
        byte_size: size,
        origin: file.origin
          ? {
              repository: file.origin.repository,
              branch: file.origin.branch,
              commit_sha: file.origin.commitSha,
              blob_sha: file.origin.repositorySha,
              source_sha256: originalDigest!,
            }
          : null,
      });
    }
    assertCurrent();
    const payload: FlyWorkspaceSync = {
      expected_revision: current.revision,
      ...pinned,
      files: entries,
    };
    const matches = (saved: FlyWorkspaceManifest) =>
      saved.project_id === scope.projectId &&
      saved.repository === pinned.repository &&
      saved.branch === pinned.branch &&
      saved.commit_sha === pinned.commit_sha &&
      saved.files.length === entries.length &&
      entries.every((file) =>
        saved.files.some(
          (item) =>
            item.path === file.path &&
            item.document_id === file.document_id &&
            item.version_id === file.version_id &&
            item.sha256 === file.sha256 &&
            item.byte_size === file.byte_size,
        ),
      );
    let saved: FlyWorkspaceManifest;
    try {
      const synced = await client.syncFlyWorkspace(scope.projectId, payload);
      assertCurrent();
      saved = await client.flyWorkspace(scope.projectId);
      assertCurrent();
      if (
        saved.revision !== synced.revision ||
        saved.sha256 !== synced.sha256 ||
        !matches(saved)
      )
        throw new Error(
          "The workspace changed after sync. Your local files were kept; refresh status.",
        );
    } catch (failure) {
      // A committed sync can lose its response. Reconcile the exact file/version
      // identity with a read; never overwrite a different revision on retry.
      assertCurrent();
      const observed = await client
        .flyWorkspace(scope.projectId)
        .catch(() => null);
      assertCurrent();
      if (!observed || !matches(observed)) throw failure;
      saved = observed;
    }
    await installServerWorkspace(saved, scope);
    return saved;
  }

  function sameSourceSnapshot(
    scope: { accountId: string; projectId: string },
    file: FlyFile,
    current = currentScope.current.draft,
  ) {
    return (
      currentScope.current.accountId === scope.accountId &&
      currentScope.current.projectId === scope.projectId &&
      current.files.some(
        (item) =>
          item.id === file.id &&
          item.content === file.content &&
          workspacePath(item) === workspacePath(file),
      )
    );
  }

  function assertSourceSnapshot(
    scope: { accountId: string; projectId: string },
    file: FlyFile,
  ) {
    if (!sameSourceSnapshot(scope, file))
      throw new Error(
        "The editor changed while this source was saving. Your local files were kept; save the current version again.",
      );
  }

  function attachSavedSource(
    scope: { accountId: string; projectId: string },
    file: FlyFile,
    saved: SavedSource,
  ) {
    assertSourceSnapshot(scope, file);
    // Recheck the state passed to React's updater, including edits queued before this save resolved.
    setDraft((current) =>
      sameSourceSnapshot(scope, file, current)
        ? {
            ...current,
            files: current.files.map((item) =>
              item.id === file.id ? { ...item, saved } : item,
            ),
          }
        : current,
    );
    setSavedSnapshots((current) =>
      sameSourceSnapshot(scope, file)
        ? { ...current, [file.id]: file.content }
        : current,
    );
  }

  async function saveActive() {
    if (!active) throw new Error("Choose a source file before saving.");
    if (encodedBytes(active.content) > MAX_FILE_BYTES)
      throw new Error("This source file exceeds Fly's 512 KB limit.");
    const scope = { accountId, projectId: selectedProject };
    assertSourceSnapshot(scope, active);
    const digest = await sha256(active.content);
    const uploadName = safeFilename(active.name) + ".txt";
    const manifest = await client.workspaceManifest();
    assertSourceSnapshot(scope, active);
    let source = manifest.documents.find(
      (item) =>
        item.name === uploadName && item.sha256 === digest && item.available,
    );
    if (!source) {
      const uploaded = await client.upload(
        new File([active.content], uploadName, { type: "text/plain" }),
      );
      const refreshed = await client.workspaceManifest();
      source = refreshed.documents.find(
        (item) =>
          item.document_id === uploaded.id &&
          item.sha256 === digest &&
          item.available,
      );
    }
    if (!source)
      throw new Error(
        "The upload completed, but a verified source version is not available in Rukh Files yet. Refresh Files and retry.",
      );
    assertSourceSnapshot(scope, active);
    if (scope.projectId) {
      const project = await client.project(scope.projectId);
      assertSourceSnapshot(scope, active);
      const alreadyLinked = project.resources.some(
        (item) =>
          item.resource_type === "document" &&
          item.resource_id === source!.document_id,
      );
      if (!alreadyLinked)
        await client.linkProjectResource(
          project.id,
          "document",
          source.document_id,
          project.revision,
        );
    }
    const saved: SavedSource = {
      documentId: source.document_id,
      versionId: source.version_id,
      sha256: digest,
      filename: source.name,
    };
    attachSavedSource(scope, active, saved);
    return source;
  }

  async function saveRepositoryContextFile(
    file: FlyFile,
  ): Promise<{ versionId: string; digest: string }> {
    if (!file.origin || !file.content.trim())
      throw new Error(
        "A repository context file is missing its source metadata or content.",
      );
    if (encodedBytes(file.content) > MAX_REPOSITORY_FILE_BYTES)
      throw new Error(
        file.origin.path + " exceeds Fly's 256 KB repository source limit.",
      );
    const scope = { accountId, projectId: selectedProject };
    assertSourceSnapshot(scope, file);
    const digest = await sha256(file.content);
    const manifest = await client.workspaceManifest();
    assertSourceSnapshot(scope, file);
    const existingSnapshot =
      file.saved?.sha256 === digest
        ? manifest.documents.find(
            (item) =>
              item.document_id === file.saved?.documentId &&
              item.version_id === file.saved?.versionId &&
              item.sha256 === digest &&
              item.available,
          )
        : undefined;
    const uploadName =
      safeFilename(
        "repo-" +
          file.origin.repository.replace("/", "-") +
          "-" +
          file.origin.path.replace(/\//g, "__") +
          "-" +
          digest.slice(0, 8),
      ) + ".txt";
    let source =
      existingSnapshot ??
      manifest.documents.find(
        (item) =>
          item.name === uploadName && item.sha256 === digest && item.available,
      );
    if (!source) {
      const uploaded = await client.upload(
        new File([file.content], uploadName, { type: "text/plain" }),
      );
      const refreshed = await client.workspaceManifest();
      source = refreshed.documents.find(
        (item) =>
          item.document_id === uploaded.id &&
          item.sha256 === digest &&
          item.available,
      );
    }
    if (!source)
      throw new Error(
        "The repository file snapshot could not be verified in Rukh Files. Refresh Files and retry.",
      );
    assertSourceSnapshot(scope, file);
    if (scope.projectId) {
      const project = await client.project(scope.projectId);
      assertSourceSnapshot(scope, file);
      const alreadyLinked = project.resources.some(
        (item) =>
          item.resource_type === "document" &&
          item.resource_id === source!.document_id,
      );
      if (!alreadyLinked)
        await client.linkProjectResource(
          project.id,
          "document",
          source.document_id,
          project.revision,
        );
    }
    const saved: SavedSource = {
      documentId: source.document_id,
      versionId: source.version_id,
      sha256: digest,
      filename: source.name,
    };
    attachSavedSource(scope, file, saved);
    return { versionId: source.version_id, digest };
  }

  return {
    installServerWorkspace,
    syncCodeWorkspace,
    saveActive,
    saveRepositoryContextFile,
  };
}
