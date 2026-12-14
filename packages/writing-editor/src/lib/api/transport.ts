import {
  DEFAULT_REQUEST_TIMEOUT_MS,
  FetchTimeoutError,
  fetchWithTimeout,
} from "@rukh/http";
import { getApiBaseUrl, getApiConfiguration } from "./configuration";

export async function request<TResponse>(
  path: string,
  init: RequestInit,
  timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
): Promise<TResponse> {
  const apiConfiguration = getApiConfiguration();
  if (!apiConfiguration.backendAllowed) {
    throw new Error(
      apiConfiguration.hardWarning ??
        "Backend analysis is disabled by frontend API configuration.",
    );
  }

  const url = `${getApiBaseUrl()}${path}`;
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  const method = (init.method ?? "GET").toUpperCase();
  const hasBody = init.body !== undefined && init.body !== null;
  const isFormData =
    typeof FormData !== "undefined" && init.body instanceof FormData;
  if (
    hasBody &&
    !isFormData &&
    method !== "GET" &&
    method !== "HEAD" &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetchWithTimeout(
      url,
      {
        ...init,
        headers,
      },
      timeoutMs,
    );
  } catch (error) {
    throw new Error(describeRequestFailure(error, url));
  }

  if (response.status === 422 || response.status === 500) {
    const detailJson = await safeJson(response);
    const detail = detailJson ?? response.statusText;
    throw new Error(
      `Backend failed: HTTP ${response.status}; backend HTTP status error for ${url}; check response validation failed. ${typeof detail === "string" ? detail : JSON.stringify(detail)}`,
    );
  }

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    const detail = responseText.trim() || response.statusText;
    throw new Error(
      `Backend HTTP status error for ${url}: HTTP ${response.status}; ${detail}`,
    );
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  const json = await safeJson(response);
  if (json === null) {
    throw new Error(
      `Backend JSON invalid for ${url}: response was not valid JSON.`,
    );
  }
  return json as TResponse;
}

export function describeRequestFailure(error: unknown, url: string): string {
  if (
    error instanceof FetchTimeoutError ||
    (error instanceof Error && error.name === "FetchTimeoutError")
  ) {
    const timeoutMs =
      typeof (error as { timeoutMs?: unknown }).timeoutMs === "number"
        ? (error as unknown as { timeoutMs: number }).timeoutMs
        : "the configured timeout";
    return `Backend timeout for ${url} after ${timeoutMs}ms. Render may still be cold-starting; try again shortly.`;
  }
  if (error instanceof DOMException && error.name === "AbortError") {
    return `Request aborted for ${url}.`;
  }
  const message =
    error instanceof Error
      ? error.message
      : String(error ?? "Unknown network error");
  const lower = message.toLowerCase();
  if (
    error instanceof TypeError ||
    lower.includes("failed to fetch") ||
    lower.includes("networkerror")
  ) {
    return `CORS/network failure for ${url}. Check VITE_API_BASE_URL, backend deployment, and SHUDDHO_ALLOWED_ORIGINS. ${message}`;
  }
  return `Network request failed for ${url}: ${message}`;
}

export async function safeJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}
