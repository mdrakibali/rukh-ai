import { transportKey, type EndpointContext } from "../transport";
import {
  codeReviewRequestKey,
  digestIdentifier,
  identifier,
} from "../validation";
import type {
  FlyCodeStatus,
  FlyWorkspaceFile,
  FlyWorkspaceManifest,
  FlyWorkspaceSync,
  FlyPatchProposal,
  FlyRepositoryTest,
  FlyTestOptions,
  FlyTestAdmission,
} from "../fly-types";

export const flyEndpoints = {
  flyCodeStatus(signal?: AbortSignal) {
    return this[transportKey].json<FlyCodeStatus>("/api/v1/fly/code/status", {
      signal,
    });
  },

  flyWorkspace(projectId: string, signal?: AbortSignal) {
    return this[transportKey].json<FlyWorkspaceManifest>(
      `/api/v1/projects/${identifier(projectId)}/fly/workspace`,
      { signal },
    );
  },

  syncFlyWorkspace(projectId: string, payload: FlyWorkspaceSync) {
    return this[transportKey].json<
      Omit<FlyWorkspaceManifest, "files"> & {
        files: Array<
          Pick<FlyWorkspaceFile, "path" | "sha256" | "byte_size" | "origin">
        >;
      }
    >(`/api/v1/projects/${identifier(projectId)}/fly/workspace`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  },

  flyPatchProposals(projectId: string, signal?: AbortSignal) {
    return this[transportKey].json<FlyPatchProposal[]>(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals`,
      { signal },
    );
  },

  generateFlyPatch(
    projectId: string,
    revision: number,
    instruction: string,
    key: string,
  ) {
    return this[transportKey]
      .response(
        `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Idempotency-Key": codeReviewRequestKey(key),
          },
          body: JSON.stringify({ expected_revision: revision, instruction }),
        },
        75000,
      )
      .then((response) => response.json() as Promise<FlyPatchProposal>);
  },

  flyPatchProposal(
    projectId: string,
    proposalId: string,
    signal?: AbortSignal,
  ) {
    return this[transportKey].json<FlyPatchProposal>(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/${identifier(proposalId)}`,
      { signal },
    );
  },

  reviewFlyPatch(
    projectId: string,
    proposalId: string,
    digest: string,
    decision: "approve" | "reject",
  ) {
    return this[transportKey].json<FlyPatchProposal>(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/${identifier(proposalId)}/review`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          review_sha256: digestIdentifier(digest),
          decision,
        }),
      },
    );
  },

  applyFlyPatch(projectId: string, proposalId: string, digest: string) {
    return this[transportKey].json<FlyWorkspaceManifest>(
      `/api/v1/projects/${identifier(projectId)}/fly/patch-proposals/${identifier(proposalId)}/apply`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review_sha256: digestIdentifier(digest) }),
      },
    );
  },

  flyRepositoryTests(projectId: string, signal?: AbortSignal) {
    return this[transportKey].json<{ items: FlyRepositoryTest[] }>(
      `/api/v1/projects/${identifier(projectId)}/fly/tests`,
      { signal },
    );
  },

  flyRepositoryTest(
    projectId: string,
    executionId: string,
    signal?: AbortSignal,
  ) {
    return this[transportKey].json<FlyRepositoryTest>(
      `/api/v1/projects/${identifier(projectId)}/fly/tests/${identifier(executionId)}`,
      { signal },
    );
  },

  runFlyRepositoryTests(
    projectId: string,
    revision: number,
    key: string,
    proposalId?: string,
    options?: FlyTestOptions,
  ) {
    return this[transportKey].json<FlyTestAdmission>(
      `/api/v1/projects/${identifier(projectId)}/fly/tests`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": codeReviewRequestKey(key),
        },
        body: JSON.stringify({
          expected_revision: revision,
          ...(proposalId ? { patch_proposal_id: identifier(proposalId) } : {}),
          ...(options
            ? {
                profile: options.profile,
                ...(options.case_manifest_path
                  ? { case_manifest_path: options.case_manifest_path }
                  : {}),
              }
            : {}),
        }),
      },
    );
  },

  cancelFlyRepositoryTest(projectId: string, executionId: string) {
    return this[transportKey].json<FlyRepositoryTest>(
      `/api/v1/projects/${identifier(projectId)}/fly/tests/${identifier(executionId)}`,
      { method: "DELETE" },
    );
  },

  generateFlyRepair(projectId: string, executionId: string, key: string) {
    return this[transportKey]
      .response(
        `/api/v1/projects/${identifier(projectId)}/fly/tests/${identifier(executionId)}/repair`,
        {
          method: "POST",
          headers: { "Idempotency-Key": codeReviewRequestKey(key) },
        },
        75000,
      )
      .then((response) => response.json() as Promise<FlyPatchProposal>);
  },
} satisfies ThisType<EndpointContext>;
