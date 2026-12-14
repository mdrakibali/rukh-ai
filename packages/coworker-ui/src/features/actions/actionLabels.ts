import type { ExternalAction } from "@rukh/coworker-client";

export const labels: Record<ExternalAction["state"], string> = {
  awaiting_approval: "Needs your approval",
  queued: "Approved · queued",
  executing: "Executing",
  succeeded: "Confirmed",
  failed: "Not completed",
  cancelled: "Cancelled",
  expired: "Expired",
  outcome_unknown: "Result uncertain",
};
export const isCalendar = (kind: ExternalAction["kind"]) =>
  kind === "calendar_create" || kind === "calendar_create_with_reminder";
export const isDocumentShare = (kind: ExternalAction["kind"]) =>
  kind === "document_share";
export const isNegotiation = (kind: ExternalAction["kind"]) =>
  kind === "negotiation_commitment_email";
export const isEmail = (kind: ExternalAction["kind"]) =>
  kind === "email_send" ||
  kind === "email_send_with_attachments" ||
  kind === "email_thread_reply" ||
  isNegotiation(kind);
export const isSocial = (kind: ExternalAction["kind"]) =>
  kind === "social_publish_linkedin";
export const isReservation = (kind: ExternalAction["kind"]) =>
  kind === "restaurant_reservation_create";
export const title = (item: ExternalAction) =>
  item.preview.payload.kind === "document_share"
    ? (item.preview.shared_artifact?.filename ?? "Shared document")
    : item.preview.payload.kind === "social_publish_linkedin"
      ? "LinkedIn post"
      : item.preview.payload.kind === "restaurant_reservation_create"
        ? item.preview.payload.restaurant_name
        : "title" in item.preview.payload
          ? item.preview.payload.title
          : item.preview.payload.subject;
