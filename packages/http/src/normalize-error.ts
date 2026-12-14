import { FetchTimeoutError } from "./fetchWithTimeout";
import type { ActionErrorCode, ActionFailure } from "./action-result";
import { publicMessage } from "./public-message";

export type NormalizedFieldDetail = {
  loc: readonly (string | number)[];
  message: string;
  type?: string;
};

const fallback = "The request could not be completed.";

function codeForStatus(status: number): ActionErrorCode {
  if (status === 400 || status === 413) return "invalid_request";
  if (status === 401) return "authentication";
  if (status === 403) return "authorization";
  if (status === 404) return "not_found";
  if (status === 408) return "timeout";
  if (status === 409) return "conflict";
  if (status === 422) return "validation";
  if (status === 429) return "rate_limited";
  if (status >= 500) return "server";
  return "unexpected";
}

function fieldKey(loc: readonly (string | number)[]): string {
  return loc
    .filter((part) => part !== "body" && part !== "query" && part !== "header")
    .map((part) => String(part))
    .join(".");
}

function fieldErrorsFromDetails(
  details: readonly NormalizedFieldDetail[] | undefined,
): Record<string, string[]> | undefined {
  if (!details?.length) return undefined;
  const fieldErrors: Record<string, string[]> = {};
  for (const detail of details) {
    const key = fieldKey(detail.loc);
    if (!key) continue;
    const message = publicMessage(detail.message, "This value is not valid.");
    const current = fieldErrors[key] ?? [];
    current.push(message);
    fieldErrors[key] = current;
  }
  return Object.keys(fieldErrors).length ? fieldErrors : undefined;
}

function failure(
  code: ActionErrorCode,
  message: string,
  extra: Pick<ActionFailure, "status" | "fieldErrors" | "outcomeUnknown"> = {},
): ActionFailure {
  return { success: false, code, message, ...extra, retryable: false };
}

export function normalizeActionError(error: unknown): ActionFailure {
  if (error instanceof FetchTimeoutError) {
    return failure(
      "timeout",
      "The request timed out. It may already have been received, so it was not sent again.",
      { outcomeUnknown: true },
    );
  }
  if (error instanceof DOMException && error.name === "AbortError") {
    return failure("cancelled", "", { outcomeUnknown: true });
  }
  if (error instanceof Error && error.name === "AbortError") {
    return failure("cancelled", "", { outcomeUnknown: true });
  }
  if (error instanceof TypeError) {
    return failure(
      "network",
      "The connection is unavailable. The request may already have reached the server, so it was not sent again.",
      { outcomeUnknown: true },
    );
  }
  if (error instanceof Error && error.name === "WorkspaceError") {
    const status =
      "status" in error && typeof error.status === "number" ? error.status : 0;
    const code = codeForStatus(status);
    const details =
      "details" in error && Array.isArray(error.details)
        ? (error.details as NormalizedFieldDetail[])
        : undefined;
    const known = code === "timeout" || code === "network";
    return failure(code, publicMessage(error.message, fallback), {
      status: status || undefined,
      fieldErrors: fieldErrorsFromDetails(details),
      outcomeUnknown: known || undefined,
    });
  }
  return failure("unexpected", fallback);
}
