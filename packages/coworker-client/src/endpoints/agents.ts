import { transportKey, type EndpointContext } from "../transport";
import { codeReviewRequestKey, identifier } from "../validation";
import type {
  AgentTool,
  AgentActionProposal,
  AgentContext,
  CodeReviewDecision,
  CodeProposalSummary,
  CodeProposalDetail,
  AgentRun,
  AgentRunInput,
  ExternalAction,
} from "../agent-types";

export const agentsEndpoints = {
  reviewableCodeProposals(runId: string, signal?: AbortSignal) {
    return this[transportKey].json<{
      proposals: CodeProposalSummary[];
      execution_authorized: false;
      generation_enabled: boolean;
    }>(`/api/v1/agent-runs/${identifier(runId)}/code-proposals`, { signal });
  },

  async generateModelCodeProposal(runId: string, key: string) {
    return this[transportKey].json<CodeProposalDetail>(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/generate`,
      {
        method: "POST",
        headers: { "Idempotency-Key": codeReviewRequestKey(key) },
      },
    );
  },

  codeProposal(runId: string, proposalId: string, signal?: AbortSignal) {
    return this[transportKey].json<CodeProposalDetail>(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/${identifier(proposalId)}`,
      { signal },
    );
  },

  reviewCodeProposal(
    runId: string,
    proposalId: string,
    hash: string,
    decision: "approve" | "reject",
    expiresAt: string,
  ) {
    return this[transportKey].json<CodeReviewDecision>(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/${identifier(proposalId)}/review`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          review_sha256: hash,
          decision,
          expires_at: expiresAt,
        }),
      },
    );
  },

  revokeCodeProposal(runId: string, proposalId: string, hash: string) {
    return this[transportKey].json<{
      id: string;
      state: "revoked";
      source_erased: true;
      approval_granted: false;
      code_executed: false;
    }>(
      `/api/v1/agent-runs/${identifier(runId)}/code-proposals/${identifier(proposalId)}/revoke`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review_sha256: hash }),
      },
    );
  },

  agentContext(id: string, signal?: AbortSignal) {
    return this[transportKey].json<AgentContext>(
      `/api/v1/agent-runs/${identifier(id)}/context`,
      { signal },
    );
  },

  agentTools(signal?: AbortSignal) {
    return this[transportKey].json<{ enabled: boolean; tools: AgentTool[] }>(
      "/api/v1/agent-tools",
      { signal },
    );
  },

  agentRuns(signal?: AbortSignal) {
    return this[transportKey].json<{ runs: AgentRun[] }>("/api/v1/agent-runs", {
      signal,
    });
  },

  agentRun(id: string, signal?: AbortSignal) {
    return this[transportKey].json<AgentRun>(
      `/api/v1/agent-runs/${identifier(id)}`,
      { signal },
    );
  },

  createAgentRun(input: AgentRunInput, key: string) {
    return this[transportKey].json<AgentRun>("/api/v1/agent-runs", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  cancelAgentRun(id: string) {
    return this[transportKey].json<AgentRun>(
      `/api/v1/agent-runs/${identifier(id)}/cancel`,
      { method: "POST" },
    );
  },

  promoteActionProposal(
    runId: string,
    proposalId: string,
    proposalHash: string,
    connectionId: string,
  ) {
    return this[transportKey].json<ExternalAction>(
      `/api/v1/agent-runs/${identifier(runId)}/action-proposals/${identifier(proposalId)}/promote`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          connection_id: identifier(connectionId),
          proposal_hash: proposalHash,
        }),
      },
    );
  },

  dismissActionProposal(
    runId: string,
    proposalId: string,
    proposalHash: string,
  ) {
    return this[transportKey].json<AgentActionProposal>(
      `/api/v1/agent-runs/${identifier(runId)}/action-proposals/${identifier(proposalId)}/dismiss`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposalHash }),
      },
    );
  },
} satisfies ThisType<EndpointContext>;
