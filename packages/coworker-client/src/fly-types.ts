import type { SandboxExecution, SandboxSession } from "./agent-types";

export type GitHubStatus = { enabled: boolean };
export type GitHubRepository = {
  id: number;
  full_name: string;
  default_branch: string;
  private: boolean;
  permissions: { pull?: boolean; push?: boolean; admin?: boolean };
};
export type GitHubInstallation = {
  id: string;
  github_user_id: number;
  installation_id: number;
  github_login: string;
  account_login: string;
  account_type: string;
  permissions: Record<string, string>;
  active: boolean;
};
export type GitHubRepositoryBinding = {
  id: string;
  project_id: string;
  installation_record_id: string;
  github_user_id: number;
  repository_id: number;
  full_name: string;
  default_branch: string;
  permissions: Record<string, unknown>;
  can_read_contents: boolean;
  can_write_contents: boolean;
  active: boolean;
  updated_at: string;
};
export type GitHubRepositoryTree = {
  repository: string;
  branch: string;
  commit_sha: string;
  files: { path: string; sha: string; size: number }[];
  truncated: boolean;
};
export type GitHubRepositoryFile = {
  repository: string;
  branch: string;
  commit_sha: string;
  path: string;
  content: string;
  blob_sha: string;
  sha256: string;
  byte_size: number;
};
export type FlyCodeStatus = {
  generation_enabled: boolean;
  repository_execution_enabled: boolean;
  automated_repair_enabled: boolean;
  github_write_enabled: false;
  max_workspace_files: number;
  max_workspace_bytes: number;
  max_patch_files: number;
  supported_test_profiles: string[];
  qualified_test_profiles?: string[];
  max_repair_attempts?: number;
};
export type FlyFileOrigin = {
  repository: string;
  branch: string;
  commit_sha: string;
  blob_sha: string;
  source_sha256: string;
};
export type FlyWorkspaceFile = {
  path: string;
  document_id: string;
  version_id: string;
  sha256: string;
  byte_size: number;
  origin: FlyFileOrigin | null;
  content: string;
};
export type FlyWorkspaceManifest = {
  project_id: string;
  revision: number;
  sha256: string;
  repository: string;
  branch: string;
  commit_sha: string;
  files: FlyWorkspaceFile[];
  application?: {
    proposal_id: string;
    review_sha256: string;
    applied_revision: number;
    applied_manifest_sha256: string;
  };
};
export type FlyWorkspaceSync = {
  expected_revision: number;
  repository: string;
  branch: string;
  commit_sha: string;
  files: Array<Omit<FlyWorkspaceFile, "content">>;
};
export type FlyPatchChange = {
  path: string;
  operation: "create" | "update" | "delete";
  rationale: string;
  before_sha256: string | null;
  after_sha256: string | null;
  diff: string;
};
export type FlyPatchProposal = {
  id: string;
  state:
    "generating" | "unreviewed" | "applied" | "failed" | "rejected" | "expired";
  summary: string;
  base_revision: number;
  base_manifest_sha256: string;
  review_sha256: string;
  file_summaries: Array<
    Omit<FlyPatchChange, "diff"> & { after_byte_size: number }
  >;
  changes?: FlyPatchChange[];
  repair_of_execution_id: string | null;
  repair_attempt: number;
  review: {
    decision: "approve" | "reject";
    review_sha256: string;
    expires_at: string;
    revoked_at: string | null;
  } | null;
  created_at: string;
  expires_at: string;
  applied_revision: number | null;
  applied_manifest_sha256?: string | null;
};
export type FlyTestProfile = "python_unittest" | "python_stdio_v1";
export type FlyStdioPlan = {
  case_manifest_path: string;
  case_manifest_sha256: string;
  plan_sha256: string;
  entrypoint: string;
  case_manifest_version_id: string;
  case_ids: string[];
  declared_cases: number;
};
export type FlyRepositoryTest = Omit<
  SandboxExecution,
  "kind" | "state" | "result"
> & {
  kind: "repository_test";
  state: SandboxExecution["state"] | "expired";
  fly_project_id: string;
  fly_workspace_revision: number;
  fly_manifest_sha256: string;
  fly_patch_proposal_id: string | null;
  test_profile?: FlyTestProfile | null;
  stdio_plan?: FlyStdioPlan | null;
  result: SandboxExecution["result"] & {
    stdout_sha256?: string;
    stderr_sha256?: string;
    executor_contract?: string;
    test_result_verified?: boolean;
    test_evidence_trust?:
      "untrusted_framework_report" | "trusted_stdio_supervisor";
    test_runners?: Array<{ kind: string; files: string[] }>;
    repository_test?: {
      version: number;
      profile: string;
      tests_run: number;
      failures: number;
      errors: number;
      skipped: number;
      outcome: string;
      declared_cases?: number;
      case_manifest_path?: string;
      case_manifest_sha256?: string;
      plan_sha256?: string;
      snapshot_sha256?: string;
      attempt?: number;
      entrypoint?: string;
      cases?: Array<{
        id: string;
        exit_code: number;
        stdout_bytes: number;
        stdout_sha256: string;
        stderr_bytes: number;
        stderr_sha256: string;
        elapsed_ms: number;
        passed: boolean;
      }>;
    };
  };
};
export type FlyTestOptions = {
  profile: FlyTestProfile;
  case_manifest_path?: string;
};
export type FlyTestAdmission = {
  session_id: string;
  session: SandboxSession;
  execution: FlyRepositoryTest;
  idempotent: boolean;
};
