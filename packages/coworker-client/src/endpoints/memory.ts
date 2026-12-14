import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type { MemoryFact, MemoryProposal } from "../agent-types";

export const memoryEndpoints = {
  memory(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      facts: MemoryFact[];
      max_selected_facts?: number;
    }>("/api/v1/memory", { signal });
  },

  updateMemoryFact(
    id: string,
    value: string,
    language: string,
    expectedVersion: number,
    expiresAt: string | null,
  ) {
    return this[transportKey].json<MemoryFact>(
      `/api/v1/memory/${identifier(id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          value,
          language,
          expected_version: expectedVersion,
          expires_at: expiresAt,
        }),
      },
    );
  },

  deleteMemoryFact(id: string) {
    return this[transportKey].json<{ id: string; deleted: boolean }>(
      `/api/v1/memory/${identifier(id)}`,
      { method: "DELETE" },
    );
  },

  memoryProposals(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      proposals: MemoryProposal[];
    }>("/api/v1/memory-proposals", { signal });
  },

  acceptMemoryProposal(id: string) {
    return this[transportKey].json<{
      proposal: MemoryProposal;
      fact: MemoryFact | null;
    }>(`/api/v1/memory-proposals/${identifier(id)}/accept`, { method: "POST" });
  },

  rejectMemoryProposal(id: string) {
    return this[transportKey].json<MemoryProposal>(
      `/api/v1/memory-proposals/${identifier(id)}/reject`,
      { method: "POST" },
    );
  },
} satisfies ThisType<EndpointContext>;
