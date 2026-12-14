import { transportKey, type EndpointContext } from "../transport";
import { identifier, digestIdentifier } from "../validation";
import type { ExternalAction } from "../agent-types";
import type {
  TransactionRecord,
  TransactionTermsSnapshot,
  TransactionSurface,
  TransactionExecutionLink,
  TransactionReconciliationEvidence,
  TransactionExecutionSurface,
  TransactionCreate,
  TransactionTermsInput,
  RestaurantReservationRequest,
  RestaurantReservationSurface,
} from "../transaction-types";

export const transactionsEndpoints = {
  createRestaurantReservation(
    input: RestaurantReservationRequest,
    key: string,
  ) {
    return this[transportKey].json<RestaurantReservationSurface>(
      "/api/v1/restaurant-reservations",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify(input),
      },
    );
  },

  restaurantReservation(id: string, signal?: AbortSignal) {
    return this[transportKey].json<RestaurantReservationSurface>(
      `/api/v1/restaurant-reservations/${identifier(id)}`,
      { signal },
    );
  },

  prepareRestaurantReservationAction(
    id: string,
    revision: number,
    termsSha256: string,
  ) {
    return this[transportKey].json<{
      transaction: TransactionRecord;
      reservation: RestaurantReservationSurface["reservation"];
      action: ExternalAction;
      link: TransactionExecutionLink;
    }>(`/api/v1/restaurant-reservations/${identifier(id)}/prepare-action`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        expected_revision: revision,
        terms_sha256: digestIdentifier(termsSha256),
      }),
    });
  },

  transactions(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      execution_available?: boolean;
      transactions: TransactionRecord[];
    }>("/api/v1/transactions", { signal });
  },

  transaction(id: string, signal?: AbortSignal) {
    return this[transportKey].json<TransactionSurface>(
      `/api/v1/transactions/${identifier(id)}`,
      { signal },
    );
  },

  createTransaction(input: TransactionCreate, key: string) {
    return this[transportKey].json<TransactionRecord>("/api/v1/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  replaceTransactionTerms(
    id: string,
    revision: number,
    input: TransactionTermsInput,
  ) {
    return this[transportKey].json<{
      transaction: TransactionRecord;
      terms: TransactionTermsSnapshot;
    }>(`/api/v1/transactions/${identifier(id)}/terms`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expected_revision: revision, ...input }),
    });
  },

  startTransactionReview(id: string, revision: number) {
    return this[transportKey].json<TransactionRecord>(
      `/api/v1/transactions/${identifier(id)}/review`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision }),
      },
    );
  },

  confirmTransactionReview(id: string, revision: number, termsSha256: string) {
    return this[transportKey].json<{
      transaction: TransactionRecord;
      review_binding: {
        transaction_id: string;
        transaction_revision: number;
        terms_revision: number;
        terms_sha256: string;
        currency: string;
        total_minor: number;
        provider_quote_id: string | null;
        quoted_at: string;
        quote_expires_at: string;
      };
      execution: { available: false; boundary: "external_action_only" };
    }>(`/api/v1/transactions/${identifier(id)}/review/confirm`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        expected_revision: revision,
        terms_sha256: digestIdentifier(termsSha256),
      }),
    });
  },

  cancelTransaction(id: string, revision: number) {
    return this[transportKey].json<TransactionRecord>(
      `/api/v1/transactions/${identifier(id)}/cancel`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision }),
      },
    );
  },

  transactionExecution(id: string, signal?: AbortSignal) {
    return this[transportKey].json<TransactionExecutionSurface>(
      `/api/v1/transactions/${identifier(id)}/execution`,
      { signal },
    );
  },

  syncTransactionExecution(id: string) {
    return this[transportKey].json<{
      transaction: TransactionRecord;
      link: TransactionExecutionLink;
      evidence: TransactionReconciliationEvidence;
    }>(`/api/v1/transactions/${identifier(id)}/execution/sync`, {
      method: "POST",
    });
  },

  reconcileTransaction(id: string) {
    return this[transportKey]
      .response(
        `/api/v1/transactions/${identifier(id)}/reconcile`,
        { method: "POST" },
        65000,
      )
      .then(
        (response) =>
          response.json() as Promise<{
            transaction: TransactionRecord;
            link: TransactionExecutionLink;
            evidence: TransactionReconciliationEvidence;
          }>,
      );
  },
} satisfies ThisType<EndpointContext>;
