import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type {
  GitHubStatus,
  GitHubRepository,
  GitHubInstallation,
  GitHubRepositoryBinding,
  GitHubRepositoryTree,
  GitHubRepositoryFile,
} from "../fly-types";

export const githubEndpoints = {
  githubStatus(signal?: AbortSignal) {
    return this[transportKey].json<GitHubStatus>("/api/v1/github/status", {
      signal,
    });
  },

  githubStart(projectId: string) {
    return this[transportKey].json<{
      authorization_url: string;
      expires_in_seconds: number;
    }>(`/api/v1/projects/${identifier(projectId)}/github/connect/start`, {
      method: "POST",
    });
  },

  githubFinishOAuth(code: string, state: string) {
    return this[transportKey].json<{
      github_login: string;
      github_user_id: number;
      install_url: string;
      state: string;
      expires_in_seconds: number;
    }>("/api/v1/github/connect/finish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, state }),
    });
  },

  githubCompleteInstall(state: string, installationId: number) {
    return this[transportKey].json<{
      project_id: string;
      installation: GitHubInstallation;
      repositories: GitHubRepository[];
    }>("/api/v1/github/connect/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state, installation_id: installationId }),
    });
  },

  githubInstallations(signal?: AbortSignal) {
    return this[transportKey].json<{ items: GitHubInstallation[] }>(
      "/api/v1/github/installations",
      { signal },
    );
  },

  githubRepositories(installationRecordId: string, signal?: AbortSignal) {
    return this[transportKey].json<{
      installation: string;
      repositories: GitHubRepository[];
    }>(
      `/api/v1/github/installations/${identifier(installationRecordId)}/repositories`,
      { signal },
    );
  },

  githubRepository(projectId: string, signal?: AbortSignal) {
    return this[transportKey].json<{
      repository: GitHubRepositoryBinding | null;
    }>(`/api/v1/projects/${identifier(projectId)}/github/repository`, {
      signal,
    });
  },

  githubBindRepository(
    projectId: string,
    installationRecordId: string,
    repositoryId: number,
    expectedRevision: number,
  ) {
    return this[transportKey].json<GitHubRepositoryBinding>(
      `/api/v1/projects/${identifier(projectId)}/github/repository`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          installation_record_id: identifier(installationRecordId),
          repository_id: repositoryId,
          expected_revision: expectedRevision,
        }),
      },
    );
  },

  githubDisconnectRepository(projectId: string) {
    return this[transportKey].json<{ message: string }>(
      `/api/v1/projects/${identifier(projectId)}/github/repository`,
      { method: "DELETE" },
    );
  },

  githubDisconnectInstallation(installationRecordId: string) {
    return this[transportKey].json<{ message: string }>(
      `/api/v1/github/installations/${identifier(installationRecordId)}`,
      { method: "DELETE" },
    );
  },

  githubRepositoryTree(projectId: string, signal?: AbortSignal) {
    return this[transportKey].json<GitHubRepositoryTree>(
      `/api/v1/projects/${identifier(projectId)}/github/repository/tree`,
      { signal },
    );
  },

  githubRepositoryFile(
    projectId: string,
    path: string,
    commitSha: string,
    signal?: AbortSignal,
  ) {
    return this[transportKey].json<GitHubRepositoryFile>(
      `/api/v1/projects/${identifier(projectId)}/github/repository/file?path=${encodeURIComponent(path)}&commit_sha=${encodeURIComponent(commitSha)}`,
      { signal },
    );
  },
} satisfies ThisType<EndpointContext>;
