import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type { ExternalAction } from "../agent-types";
import type {
  NegotiationLimit,
  NegotiationOfferTerm,
  NegotiationOffer,
  NegotiationProposal,
  NegotiationCase,
  NegotiationCaseCreate,
} from "../transaction-types";

export const negotiationsEndpoints = {
  negotiations(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      proposals_enabled?: boolean;
      proposal_promotion_enabled?: boolean;
      cases: NegotiationCase[];
    }>("/api/v1/negotiations", { signal });
  },

  negotiation(id: string, signal?: AbortSignal) {
    return this[transportKey].json<NegotiationCase>(
      `/api/v1/negotiations/${identifier(id)}`,
      { signal },
    );
  },

  createNegotiation(input: NegotiationCaseCreate, key: string) {
    return this[transportKey].json<NegotiationCase>("/api/v1/negotiations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  updateNegotiation(
    id: string,
    revision: number,
    input: {
      subject?: string;
      objective?: string;
      limits?: NegotiationLimit[];
    },
  ) {
    return this[transportKey].json<NegotiationCase>(
      `/api/v1/negotiations/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, ...input }),
      },
    );
  },

  transitionNegotiation(
    id: string,
    revision: number,
    state: "active" | "paused" | "closed" | "cancelled",
  ) {
    return this[transportKey].json<NegotiationCase>(
      `/api/v1/negotiations/${identifier(id)}/transition`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, state }),
      },
    );
  },

  appendNegotiationOffer(
    id: string,
    input: {
      direction: "ours" | "theirs";
      kind: "proposal" | "counteroffer" | "commitment" | "response";
      summary: string;
      terms: NegotiationOfferTerm[];
      external_action_id?: string | null;
      occurred_at: string;
    },
    key: string,
  ) {
    return this[transportKey].json<NegotiationOffer>(
      `/api/v1/negotiations/${identifier(id)}/offers`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(input),
      },
    );
  },

  generateNegotiationProposal(
    id: string,
    revision: number,
    kind: "proposal" | "counteroffer" | "response",
    outputLanguage: string,
    key: string,
  ) {
    return this[transportKey].json<NegotiationProposal>(
      `/api/v1/negotiations/${identifier(id)}/proposals`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({
          expected_revision: revision,
          kind,
          output_language: outputLanguage,
        }),
      },
    );
  },

  dismissNegotiationProposal(caseId: string, proposal: NegotiationProposal) {
    return this[transportKey].json<NegotiationProposal>(
      `/api/v1/negotiations/${identifier(caseId)}/proposals/${identifier(proposal.id)}/dismiss`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposal.proposal_hash }),
      },
    );
  },

  promoteNegotiationProposal(caseId: string, proposal: NegotiationProposal) {
    return this[transportKey].json<ExternalAction>(
      `/api/v1/negotiations/${identifier(caseId)}/proposals/${identifier(proposal.id)}/promote`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposal.proposal_hash }),
      },
    );
  },

  recordConfirmedNegotiationSend(
    caseId: string,
    proposal: NegotiationProposal,
  ) {
    return this[transportKey].json<NegotiationOffer>(
      `/api/v1/negotiations/${identifier(caseId)}/proposals/${identifier(proposal.id)}/record-confirmed-send`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposal_hash: proposal.proposal_hash }),
      },
    );
  },
} satisfies ThisType<EndpointContext>;
