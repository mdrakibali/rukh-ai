import { useEffect, useMemo, useRef, useState } from "react";
import type {
  CoworkerClient,
  GitHubInstallation,
  GitHubRepository,
  GitHubRepositoryBinding,
  GitHubRepositoryFile,
  GitHubRepositoryTree,
} from "@rukh/coworker-client";
import {
  clearCallbackParameters,
  safeGitHubRedirect,
} from "./features/fly/githubCallback";
import {
  FlyRepositoryFiles,
  MAX_IMPORT_FILES,
} from "./features/fly/FlyRepositoryFiles";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwFieldLabelClass,
  cwInputClass,
  cwNoticeClass,
  flyTopBtnClass,
} from "./uiClasses";
type Props = {
  client: CoworkerClient;
  projectId: string;
  onProjectChange: (projectId: string) => void;
  onBindingChange: (binding: GitHubRepositoryBinding | null) => void;
  onImportFiles: (files: GitHubRepositoryFile[]) => Promise<void>;
};

const errorMessage = (value: unknown) =>
  value instanceof Error
    ? value.message
    : "GitHub repository access could not complete.";

export default function FlyRepositoryPanel({
  client,
  projectId,
  onProjectChange,
  onBindingChange,
  onImportFiles,
}: Props) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [binding, setBinding] = useState<GitHubRepositoryBinding | null>(null);
  const [installation, setInstallation] = useState<GitHubInstallation | null>(
    null,
  );
  const [installations, setInstallations] = useState<GitHubInstallation[]>([]);
  const [installationRecordId, setInstallationRecordId] = useState("");
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [repositoryId, setRepositoryId] = useState("");
  const [tree, setTree] = useState<GitHubRepositoryTree | null>(null);
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [confirmRevoke, setConfirmRevoke] = useState(false);
  const callbackHandled = useRef(false);

  useEffect(() => {
    let alive = true;
    client
      .githubStatus()
      .then((value) => {
        if (alive) setEnabled(value.enabled);
      })
      .catch((failure) => {
        if (alive) {
          setEnabled(false);
          setError(errorMessage(failure));
        }
      });
    return () => {
      alive = false;
    };
  }, [client]);

  useEffect(() => {
    if (!enabled || callbackHandled.current) return;
    let alive = true;
    client
      .githubInstallations()
      .then((value) => {
        if (!alive) return;
        setInstallations(value.items);
        if (value.items.length === 1) {
          setInstallation(value.items[0]);
          setInstallationRecordId((current) => current || value.items[0].id);
        }
      })
      .catch((failure) => {
        if (alive) setError(errorMessage(failure));
      });
    return () => {
      alive = false;
    };
  }, [client, enabled]);

  useEffect(() => {
    if (callbackHandled.current || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state");
    const installationId = params.get("installation_id");
    const oauthError = params.get("error");
    if (!code && !installationId && !oauthError) return;
    callbackHandled.current = true;
    clearCallbackParameters();
    if (oauthError) {
      setError(
        "GitHub authorization was not completed. " +
          (params.get("error_description") ?? "Start the connection again."),
      );
      return;
    }
    if (!state) {
      setError(
        "The GitHub callback is missing its one-time state. Start the connection again.",
      );
      return;
    }
    if (code) {
      setBusy("oauth");
      setError("");
      client
        .githubFinishOAuth(code, state)
        .then((result) => {
          window.location.assign(
            safeGitHubRedirect(result.install_url, "install"),
          );
        })
        .catch((failure) => {
          setError(errorMessage(failure));
          setBusy("");
        });
      return;
    }
    const parsedInstallationId = Number(installationId);
    if (
      !Number.isSafeInteger(parsedInstallationId) ||
      parsedInstallationId <= 0
    ) {
      setError("GitHub returned an invalid installation ID.");
      return;
    }
    setBusy("install");
    setError("");
    client
      .githubCompleteInstall(state, parsedInstallationId)
      .then((result) => {
        onProjectChange(result.project_id);
        setInstallation(result.installation);
        setInstallations((current) => [
          ...current.filter((item) => item.id !== result.installation.id),
          result.installation,
        ]);
        setInstallationRecordId(result.installation.id);
        setRepositories(result.repositories);
        setRepositoryId("");
        setPickerOpen(true);
        setNotice(
          "GitHub installation verified for @" +
            result.installation.github_login +
            ". Choose the repository to connect to this project.",
        );
      })
      .catch((failure) => {
        setError(errorMessage(failure));
      })
      .finally(() => setBusy(""));
  }, [client, onProjectChange]);

  useEffect(() => {
    if (!enabled || !projectId) {
      setBinding(null);
      setTree(null);
      setSelectedPaths([]);
      onBindingChange(null);
      return;
    }
    let alive = true;
    setError("");
    setNotice("");
    setBinding(null);
    setTree(null);
    setSelectedPaths([]);
    onBindingChange(null);
    client
      .githubRepository(projectId)
      .then(async (value) => {
        if (!alive) return;
        setBinding(value.repository);
        onBindingChange(value.repository);
        if (value.repository) {
          setInstallationRecordId(value.repository.installation_record_id);
          const result = await client.githubRepositoryTree(projectId);
          if (alive) setTree(result);
        }
      })
      .catch((failure) => {
        if (alive) setError(errorMessage(failure));
      });
    return () => {
      alive = false;
    };
  }, [client, enabled, projectId, onBindingChange]);

  const eligibleRepositories = useMemo(
    () => repositories.filter((repo) => repo.permissions?.pull === true),
    [repositories],
  );

  async function connectGitHub() {
    if (!projectId || busy) return;
    setBusy("connect");
    setError("");
    setNotice("");
    try {
      const result = await client.githubStart(projectId);
      window.location.assign(
        safeGitHubRedirect(result.authorization_url, "oauth"),
      );
    } catch (failure) {
      setError(errorMessage(failure));
      setBusy("");
    }
  }

  async function openRepositoryPicker() {
    if (!installationRecordId || busy) return;
    setBusy("repositories");
    setError("");
    try {
      const result = await client.githubRepositories(installationRecordId);
      setRepositories(result.repositories);
      setRepositoryId("");
      setPickerOpen(true);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function bindRepository() {
    if (!projectId || !installationRecordId || !repositoryId || busy) return;
    setBusy("bind");
    setError("");
    try {
      const project = await client.project(projectId);
      const value = await client.githubBindRepository(
        projectId,
        installationRecordId,
        Number(repositoryId),
        project.revision,
      );
      setBinding(value);
      onBindingChange(value);
      setPickerOpen(false);
      setSelectedPaths([]);
      const nextTree = await client.githubRepositoryTree(projectId);
      setTree(nextTree);
      setNotice(
        "Connected " +
          value.full_name +
          " on branch " +
          value.default_branch +
          ". Repository access is read-only in this phase.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function refreshTree() {
    if (!projectId || busy) return;
    setBusy("refresh");
    setError("");
    try {
      const value = await client.githubRepositoryTree(projectId);
      setTree(value);
      setSelectedPaths([]);
      setNotice(
        "Repository tree refreshed at commit " +
          value.commit_sha.slice(0, 12) +
          ".",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  function togglePath(path: string, checked: boolean) {
    setSelectedPaths((current) => {
      if (checked)
        return current.includes(path) || current.length >= MAX_IMPORT_FILES
          ? current
          : [...current, path];
      return current.filter((item) => item !== path);
    });
  }

  async function importSelectedFiles() {
    if (!projectId || !selectedPaths.length || busy) return;
    setBusy("import");
    setError("");
    setNotice("");
    try {
      const files: GitHubRepositoryFile[] = [];
      for (const path of selectedPaths) {
        if (!tree?.commit_sha)
          throw new Error(
            "Refresh the repository tree before importing source files.",
          );
        files.push(
          await client.githubRepositoryFile(projectId, path, tree.commit_sha),
        );
      }
      await onImportFiles(files);
      setSelectedPaths([]);
      setNotice(
        "Imported " +
          files.length +
          " verified repository file snapshot(s) into Fly. They will be attached to the next Agent request.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function disconnectRepository() {
    if (!projectId || busy) return;
    setBusy("disconnect");
    setError("");
    try {
      await client.githubDisconnectRepository(projectId);
      setBinding(null);
      setTree(null);
      setSelectedPaths([]);
      onBindingChange(null);
      setNotice(
        "Repository disconnected from this project. The GitHub installation remains available for other projects.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function revokeInstallation() {
    if (!installationRecordId || busy) return;
    setBusy("revoke");
    setError("");
    try {
      await client.githubDisconnectInstallation(installationRecordId);
      setBinding(null);
      setTree(null);
      const revokedUserId =
        binding?.github_user_id ??
        installation?.github_user_id ??
        installations.find((item) => item.id === installationRecordId)
          ?.github_user_id;
      setInstallation(null);
      setInstallations((current) =>
        revokedUserId === undefined
          ? current.filter((item) => item.id !== installationRecordId)
          : current.filter((item) => item.github_user_id !== revokedUserId),
      );
      setInstallationRecordId("");
      setRepositories([]);
      setPickerOpen(false);
      setConfirmRevoke(false);
      onBindingChange(null);
      setNotice(
        "GitHub App authorization revoked. All installations and project bindings for this GitHub user were disconnected.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  return (
    <section
      className="rukh-fly-github gap-2.5 p-3 grid rounded-xl border border-border bg-card"
      aria-label="GitHub repository"
    >
      <div className="rukh-fly-github-heading gap-2 flex items-center justify-between">
        <div>
          <span className="font-bold block text-[9px] tracking-[0.12em] text-muted-foreground uppercase">
            REPOSITORY
          </span>
          <strong className="text-[12px] text-foreground">GitHub</strong>
        </div>
        {binding && (
          <span className="rukh-fly-github-connected rounded px-2 py-0.5 font-semibold bg-success-soft text-[10px] text-success">
            Connected
          </span>
        )}
      </div>
      {enabled === null && (
        <p
          className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground"
          role="status"
        >
          Checking GitHub integration…
        </p>
      )}
      {enabled === false && (
        <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
          GitHub App integration is not configured in this deployment. Fly's
          local editor remains available.
        </p>
      )}
      {enabled === true && !projectId && (
        <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
          Select or create a Fly project before connecting a repository.
        </p>
      )}
      {enabled === true &&
        projectId &&
        !binding &&
        !pickerOpen &&
        installations.length === 0 && (
          <>
            <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
              Connect a GitHub App installation to browse files from a
              repository you can access.
            </p>
            <Button
              type="button"
              className="rukh-fly-github-primary px-3 font-semibold inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center rounded-lg border-0 bg-primary text-[11px] text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
              onClick={() => void connectGitHub()}
              disabled={Boolean(busy)}
            >
              {busy === "connect" || busy === "oauth"
                ? "Connecting…"
                : "Connect GitHub"}
            </Button>
          </>
        )}
      {enabled === true &&
        !binding &&
        !pickerOpen &&
        installations.length > 0 && (
          <>
            <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
              Choose a verified GitHub App installation to browse its
              repositories.
            </p>
            <label className={`${cwFieldLabelClass} rukh-fly-github-label`}>
              GitHub installation
              <select
                className={cwInputClass}
                value={installationRecordId}
                onChange={(event) =>
                  setInstallationRecordId(event.target.value)
                }
                disabled={Boolean(busy)}
              >
                <option value="">Choose an installation…</option>
                {installations.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.account_login} · @{item.github_login}
                  </option>
                ))}
              </select>
            </label>
            {projectId ? (
              <Button
                type="button"
                className="rukh-fly-github-primary px-3 font-semibold inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center rounded-lg border-0 bg-primary text-[11px] text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
                onClick={() => void openRepositoryPicker()}
                disabled={Boolean(busy) || !installationRecordId}
              >
                {busy === "repositories" ? "Loading…" : "Choose repository"}
              </Button>
            ) : (
              <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
                Select or create a Fly project to browse repositories. You can
                revoke this GitHub authorization without selecting a project.
              </p>
            )}
            <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
              One GitHub user authorization is supported per Rukh account.
              Revoke the current authorization before connecting a different
              GitHub account.
            </p>
          </>
        )}
      {enabled === true && projectId && pickerOpen && (
        <>
          <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
            Installation:{" "}
            <strong>
              {installation?.account_login ??
                installations.find((item) => item.id === installationRecordId)
                  ?.account_login ??
                "Verified GitHub installation"}
            </strong>
          </p>
          <label className={`${cwFieldLabelClass} rukh-fly-github-label`}>
            Repository
            <select
              className={cwInputClass}
              value={repositoryId}
              onChange={(event) => setRepositoryId(event.target.value)}
              disabled={Boolean(busy)}
            >
              <option value="">Choose a repository…</option>
              {eligibleRepositories.map((repo) => (
                <option key={repo.id} value={String(repo.id)}>
                  {repo.full_name}
                  {repo.private ? " · private" : ""}
                </option>
              ))}
            </select>
          </label>
          {eligibleRepositories.length === 0 && (
            <p className="rukh-fly-github-warning m-0 p-2 rounded-lg border border-warning-border bg-warning-soft text-[11px] text-warning">
              No repository in this installation currently grants this GitHub
              user read access.
            </p>
          )}
          <div className="rukh-fly-github-actions gap-1.5 flex flex-wrap">
            <Button
              type="button"
              className="rukh-fly-github-primary px-2.5 font-semibold inline-flex min-h-[32px] cursor-pointer items-center justify-center rounded-lg border-0 bg-primary text-[11px] text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
              onClick={() => void bindRepository()}
              disabled={Boolean(busy) || !repositoryId}
            >
              {busy === "bind" ? "Connecting…" : "Connect repository"}
            </Button>
            <Button
              className={flyTopBtnClass}
              type="button"
              onClick={() => setPickerOpen(false)}
              disabled={Boolean(busy)}
            >
              Cancel
            </Button>
            <Button
              className={flyTopBtnClass}
              type="button"
              onClick={() => void openRepositoryPicker()}
              disabled={Boolean(busy) || !installationRecordId}
            >
              Refresh list
            </Button>
          </div>
        </>
      )}
      {enabled === true && projectId && binding && !pickerOpen && (
        <>
          <div className="rukh-fly-github-repo-name gap-0.5 grid">
            <strong className="truncate text-[12px] text-foreground">
              {binding.full_name}
            </strong>
            <small className="text-[11px] text-muted-foreground">
              {binding.default_branch} ·{" "}
              {binding.can_write_contents
                ? "GitHub write permission granted; Fly patch application is not enabled"
                : "Read-only access"}
            </small>
          </div>
          <div className="rukh-fly-github-actions gap-1.5 flex flex-wrap">
            <Button
              className={flyTopBtnClass}
              type="button"
              onClick={() => void openRepositoryPicker()}
              disabled={Boolean(busy)}
            >
              Change repository
            </Button>
            <Button
              className={flyTopBtnClass}
              type="button"
              onClick={() => void refreshTree()}
              disabled={Boolean(busy)}
            >
              {busy === "refresh" ? "Refreshing…" : "Refresh files"}
            </Button>
            <Button
              className={flyTopBtnClass}
              type="button"
              onClick={() => void disconnectRepository()}
              disabled={Boolean(busy)}
            >
              Disconnect project
            </Button>
          </div>
          {!binding.can_read_contents && (
            <p className="rukh-fly-github-warning m-0 p-2 rounded-lg border border-warning-border bg-warning-soft text-[11px] text-warning">
              The App and GitHub user must both have repository read permission.
            </p>
          )}
          {tree && (
            <FlyRepositoryFiles
              tree={tree}
              search={search}
              setSearch={setSearch}
              selectedPaths={selectedPaths}
              togglePath={togglePath}
              importSelectedFiles={importSelectedFiles}
              busy={busy}
            />
          )}
        </>
      )}
      {enabled === true && installationRecordId && !confirmRevoke && (
        <Button
          type="button"
          className="rukh-fly-github-text p-0 font-medium cursor-pointer border-0 bg-transparent text-left text-[11px] text-primary hover:underline"
          onClick={() => setConfirmRevoke(true)}
          disabled={Boolean(busy)}
        >
          Revoke GitHub authorization for @
          {installation?.github_login ??
            installations.find((item) => item.id === installationRecordId)
              ?.github_login ??
            "this account"}
        </Button>
      )}
      {confirmRevoke && (
        <div className="rukh-fly-github-revoke gap-2 p-2.5 grid rounded-lg border border-destructive-border bg-destructive-soft text-[11px] text-destructive">
          <p className="m-0 leading-relaxed">
            This revokes the GitHub App authorization for this GitHub user,
            including every active installation and Fly project connected
            through that account. The App may remain installed in GitHub
            settings, but Rukh will no longer have an authorization token.
          </p>
          <div className="gap-2 flex flex-wrap">
            <Button
              className="px-2.5 font-semibold inline-flex min-h-[30px] cursor-pointer items-center rounded-md border border-destructive-border bg-card text-[11px] text-destructive"
              type="button"
              onClick={() => void revokeInstallation()}
              disabled={Boolean(busy)}
            >
              {busy === "revoke" ? "Revoking…" : "Confirm revoke access"}
            </Button>
            <Button
              className={flyTopBtnClass}
              type="button"
              onClick={() => setConfirmRevoke(false)}
              disabled={Boolean(busy)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
      {error && (
        <p className={`${cwErrorClass} rukh-fly-github-error`} role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className={`${cwNoticeClass} rukh-fly-github-notice`} role="status">
          {notice}
        </p>
      )}
    </section>
  );
}
