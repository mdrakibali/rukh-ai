import type { ExternalAction } from "./agent-types";

export type NegotiationLimit = {
  name: string;
  comparison: "at_most" | "at_least" | "exact" | "avoid";
  value: string;
};
export type NegotiationOfferTerm = { name: string; value: string };
export type TransactionState =
  | "draft"
  | "terms_ready"
  | "awaiting_review"
  | "awaiting_approval"
  | "approved"
  | "executing"
  | "confirmed"
  | "cancelled"
  | "expired"
  | "failed"
  | "outcome_unknown";
export type TransactionPrice = {
  currency: string;
  subtotal_minor: number;
  tax_minor: number;
  fees_minor: number;
  shipping_minor: number;
  discount_minor: number;
  total_minor: number;
};
export type TransactionTerm = { name: string; value: string };
export type TransactionRecord = {
  id: string;
  transaction_kind: string;
  provider: "internal" | string;
  connection_id: string | null;
  provider_account_ref: string | null;
  state: TransactionState;
  revision: number;
  current_terms_revision: number | null;
  currency: string | null;
  counterparty: string | null;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
};
export type TransactionTermsSnapshot = {
  transaction_id: string;
  revision: number;
  terms: TransactionTerm[];
  price: TransactionPrice;
  currency: string;
  total_minor: number;
  terms_sha256: string;
  provider_quote_id: string | null;
  quoted_at: string;
  quote_expires_at: string;
  created_at: string;
};
export type TransactionEvent = {
  sequence: number;
  revision: number;
  state: TransactionState;
  event_type: string;
  details: Record<string, unknown>;
  created_at: string;
};
export type TransactionSurface = {
  transaction: TransactionRecord;
  terms: TransactionTermsSnapshot | null;
  events: TransactionEvent[];
  execution: { available: false; boundary: "external_action_only" };
};
export type TransactionExecutionLink = {
  id: string;
  transaction_id: string;
  transaction_revision: number;
  terms_revision: number;
  terms_sha256: string;
  external_action_id: string;
  preview_hash: string;
  provider: string;
  action_kind: string;
  created_at: string;
};
export type TransactionReconciliationEvidence = {
  id: string;
  sequence: number;
  transaction_revision: number;
  external_action_id: string;
  action_state: ExternalAction["state"];
  provider: string;
  action_kind: string;
  preview_hash: string;
  receipt: Record<string, unknown> | null;
  receipt_sha256: string | null;
  error_code: string | null;
  evidence_sha256: string;
  action_finished_at: string | null;
  observed_at: string;
};
export type TransactionExecutionSurface = {
  transaction: TransactionRecord;
  link: TransactionExecutionLink | null;
  evidence: TransactionReconciliationEvidence[];
  reconciliation: {
    available: boolean;
    mode?: "read_only_provider_receipt" | null;
  };
};
export type TransactionCreate = {
  transaction_kind: string;
  counterparty: string;
  currency?: string | null;
  expires_at?: string | null;
};
export type TransactionTermsInput = {
  terms: TransactionTerm[];
  price: TransactionPrice;
  provider_quote_id?: string | null;
  quoted_at: string;
  quote_expires_at: string;
};

export type RestaurantReservationRequest = {
  restaurant_id: number;
  restaurant_name: string;
  date_time: string;
  time_zone: string;
  party_size: number;
  reservation_attribute: "default" | "hightop" | "bar" | "counter" | "outdoor";
  dining_area_id?: number | null;
  environment?: "Indoor" | "Outdoor" | null;
  guest_first_name: string;
  guest_last_name: string;
  guest_email: string;
  guest_phone_number: string;
  guest_phone_country_code: string;
  special_request?: string;
  opentable_terms_accepted: true;
  opentable_terms_version?: "2026-07-22";
  guest_contact_sharing_approved: true;
};
export type RestaurantReservationSurface = TransactionSurface & {
  reservation: {
    transaction_id: string;
    request: RestaurantReservationRequest;
    request_sha256: string;
    availability: Record<string, unknown>;
    availability_sha256: string;
    observed_at: string;
    created_at: string;
  };
};

export type NegotiationOffer = {
  id: string;
  sequence: number;
  direction: "ours" | "theirs";
  kind: "proposal" | "counteroffer" | "commitment" | "response";
  summary: string;
  terms: NegotiationOfferTerm[];
  external_action_id: string | null;
  occurred_at: string;
  created_at: string;
};
export type NegotiationProposal = {
  id: string;
  case_id: string;
  case_revision: number;
  history_sequence: number;
  kind: "proposal" | "counteroffer" | "response";
  output_language: string;
  summary: string;
  terms: NegotiationOfferTerm[];
  message: string;
  rationale: string;
  risk_notes: string[];
  proposal_hash: string;
  state: "suggested" | "promoted" | "dismissed" | "expired" | "stale";
  promoted_action_id: string | null;
  promoted_at: string | null;
  model: string;
  prompt_sha256: string;
  created_at: string;
  expires_at: string;
  reviewed_at: string | null;
};
export type NegotiationCase = {
  id: string;
  connection_id: string;
  provider: "google" | "microsoft";
  counterparty_name: string;
  counterparty_address: string;
  subject: string;
  objective: string;
  limits: NegotiationLimit[];
  revision: number;
  state: "active" | "paused" | "closed" | "cancelled";
  created_at: string;
  updated_at: string;
  offers: NegotiationOffer[];
  proposals: NegotiationProposal[];
};
export type NegotiationCaseCreate = {
  connection_id: string;
  counterparty_name: string;
  counterparty_address: string;
  subject: string;
  objective: string;
  limits: NegotiationLimit[];
};
