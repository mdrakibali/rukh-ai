import type { AnalyzeMode, AnalyzeResponse } from "@shared/schemas/contracts";
import {
  analyzeText,
  friendlyLlmWarning,
  type ApiConfigurationState,
} from "../../lib/api";
import {
  createEmptyAnalysis,
  normalizeAnalyzeResponse,
} from "../../lib/analysis";
import { analyzeTextLocally } from "../../lib/localAnalysis";
import {
  BACKEND_UNAVAILABLE_MESSAGE,
  DEV_LOCAL_FALLBACK_DESCRIPTION,
} from "./useBackendHealth";

const REQUEST_TIMEOUT_MESSAGE =
  "Request timed out. Please try again or check backend deployment.";

export type AnalysisRequestState =
  "idle" | "queued" | "checking" | "success" | "empty" | "error" | "cancelled";

export interface AnalysisSnapshot {
  requestId: number;
  text: string;
  mode: AnalyzeMode;
  personalDictionary: string[];
  userId: string;
  includeLLM: boolean;
  asyncLLM: false;
  configuration: ApiConfigurationState;
}

export interface ApiCheckDiagnostic {
  responseReceived: "yes" | "no";
  httpStatus: number | null;
  requestId: number | null;
  accepted: boolean | null;
  discardReason: string | null;
  responseSuggestionCount: number | null;
  durationMs: number | null;
  responseShape: string | null;
  rejectionReason: string | null;
}

export const EMPTY_API_CHECK_DIAGNOSTIC: ApiCheckDiagnostic = {
  responseReceived: "no",
  httpStatus: null,
  requestId: null,
  accepted: null,
  discardReason: null,
  responseSuggestionCount: null,
  durationMs: null,
  responseShape: null,
  rejectionReason: null,
};

export interface AnalysisUpdates {
  isCurrent: () => boolean;
  setAnalysis: (result: AnalyzeResponse) => void;
  setStatus: (message: string) => void;
  setAnalysisState: (state: AnalysisRequestState) => void;
  setDiagnostic: (patch: Partial<ApiCheckDiagnostic>) => void;
  recordCheckSuccess: () => void;
  recordCheckFailure: (offline: boolean) => void;
  markMisconfigured: () => void;
}

export async function runAnalysis(
  snapshot: AnalysisSnapshot,
  signal: AbortSignal,
  updates: AnalysisUpdates,
) {
  const { configuration, includeLLM } = snapshot;
  const { isCurrent, setAnalysis, setStatus, setAnalysisState, setDiagnostic } =
    updates;
  if (!snapshot.text.trim()) {
    setAnalysis(createEmptyAnalysis(snapshot.text, snapshot.mode));
    setAnalysisState("empty");
    setStatus("Analysis complete — no issues found.");
    return;
  }
  if (!configuration.backendAllowed) {
    setAnalysis(
      fallbackAnalysis(snapshot, "backend_misconfigured_contextual_disabled"),
    );
    updates.markMisconfigured();
    setStatus(
      configuration.localFallbackEnabled
        ? DEV_LOCAL_FALLBACK_DESCRIPTION
        : (configuration.hardWarning ?? BACKEND_UNAVAILABLE_MESSAGE),
    );
    setAnalysisState("error");
    return;
  }

  try {
    const response = await analyzeText(
      {
        text: snapshot.text,
        mode: snapshot.mode,
        personal_dictionary: snapshot.personalDictionary,
        user_id: snapshot.userId,
      },
      {
        includeLLM,
        asyncLLM: snapshot.asyncLLM,
        llmMode: includeLLM ? "review_candidates" : "none",
        mode: includeLLM ? "smart" : "fast",
        signal,
      },
    );
    if (!isCurrent()) {
      setDiagnostic({
        accepted: false,
        discardReason: "stale_request_or_text",
      });
      return;
    }
    const normalizedResponse = normalizeAnalyzeResponse(
      response,
      snapshot.text,
      snapshot.mode,
    );
    const count = normalizedResponse.suggestions.length;
    setDiagnostic({
      responseReceived: "yes",
      httpStatus: readDiagnosticNumber(
        normalizedResponse.diagnostics,
        "http_status",
      ),
      responseShape: describeResponseShape(response),
      responseSuggestionCount: count,
      accepted: true,
      discardReason: null,
    });
    setAnalysis(normalizedResponse);
    updates.recordCheckSuccess();
    const warnings = normalizedResponse.runtime_warnings?.filter(Boolean) ?? [];
    if (!count && warnings.length) {
      setStatus(
        `Analysis complete — no issues found. Backend warnings: ${warnings.join(", ")}`,
      );
    } else if (!count) {
      setStatus("Analysis complete — no issues found by the available checks.");
    } else {
      const llmWarning = friendlyLlmWarning({
        llm_status: normalizedResponse.llm_status ?? undefined,
        llm_provider: normalizedResponse.llm_provider ?? undefined,
        llm_requested: normalizedResponse.llm_requested,
        rejected_ai_suggestion_count:
          normalizedResponse.rejected_ai_suggestion_count,
        warnings: normalizedResponse.warnings,
        llm: normalizedResponse.llm,
      });
      setStatus(
        includeLLM
          ? (llmWarning ?? "AI review complete.")
          : `${count} local suggestions ready`,
      );
    }
    setAnalysisState(count ? "success" : "empty");
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (
      signal.aborted ||
      message.includes("Request aborted") ||
      (error instanceof DOMException && error.name === "AbortError")
    ) {
      if (isCurrent()) {
        setAnalysisState("cancelled");
        setStatus("Analysis cancelled.");
      }
      setDiagnostic({
        accepted: false,
        discardReason: "cancelled",
        rejectionReason: "request_aborted",
      });
      return;
    }
    const checkError = describeAnalyzeTextError(message, includeLLM);
    setDiagnostic({
      accepted: false,
      discardReason: "error",
      rejectionReason: sanitizeDiagnosticError(checkError),
    });
    if (!isCurrent()) return;
    const offline = checkError.startsWith("Browser could not reach backend");
    if (
      message.includes("HTTP 422") ||
      message.includes("Backend validation failed:")
    ) {
      setStatus(
        "Backend validation failed. Request payload does not match /api/check schema.",
      );
      setAnalysisState("error");
      return;
    }
    setAnalysis(
      fallbackAnalysis(snapshot, "backend_offline_contextual_disabled"),
    );
    updates.recordCheckFailure(offline);
    setStatus(
      configuration.localFallbackEnabled && offline
        ? DEV_LOCAL_FALLBACK_DESCRIPTION
        : checkError,
    );
    setAnalysisState("error");
  }
}

function fallbackAnalysis(
  snapshot: AnalysisSnapshot,
  warning: string,
): AnalyzeResponse {
  if (!snapshot.configuration.localFallbackEnabled) {
    return createUnavailableAnalysis(snapshot, warning);
  }
  const fallback = analyzeTextLocally({
    text: snapshot.text,
    mode: snapshot.mode,
    personal_dictionary: snapshot.personalDictionary,
  });
  return {
    ...fallback,
    runtime_warnings: [
      ...new Set([
        ...(fallback.runtime_warnings ?? []),
        "frontend_local_fallback_enabled",
      ]),
    ],
  };
}

function createUnavailableAnalysis(
  snapshot: AnalysisSnapshot,
  warning: string,
): AnalyzeResponse {
  return {
    ...createEmptyAnalysis(
      snapshot.text,
      snapshot.mode,
      "frontend_local_fallback",
    ),
    runtime_warnings: [warning],
    backend_warning:
      "Suggestions are disabled because the backend is unavailable and browser fallback is off.",
  };
}

function describeResponseShape(response: unknown): string {
  if (!response || typeof response !== "object") {
    return typeof response;
  }
  const record = response as Record<string, unknown>;
  return Object.keys(record)
    .filter(
      (key) => !["text", "normalized_text", "corrected_text"].includes(key),
    )
    .sort()
    .join(",");
}

function readDiagnosticNumber(
  diagnostics: Record<string, unknown> | undefined,
  key: string,
): number | null {
  const value = diagnostics?.[key];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function sanitizeDiagnosticError(message: string): string {
  return message.replace(
    /(authorization|api[_-]?key|token)=([^\s&]+)/gi,
    "$1=[redacted]",
  );
}

export function describeAnalyzeTextError(
  message: string,
  includeLLM: boolean,
): string {
  const lower = message.toLowerCase();
  if (lower.includes("timed out") || lower.includes("timeout")) {
    return includeLLM
      ? "AI review timed out. Showing local suggestions."
      : REQUEST_TIMEOUT_MESSAGE;
  }
  if (message.includes("HTTP 404") || /with 404[:;]/.test(message)) {
    return "Backend route /api/check was not found.";
  }
  if (message.includes("HTTP 422") || /with 422[:;]/.test(message)) {
    return "Backend validation failed. Request payload does not match /api/check schema.";
  }
  if (message.includes("HTTP 500") || /with 500[:;]/.test(message)) {
    return "Backend crashed during analysis. Check Render logs.";
  }
  if (
    lower.includes("backend json invalid") ||
    lower.includes("invalid json")
  ) {
    return "Backend returned invalid JSON. Check /api/check response and Render logs.";
  }
  if (
    lower.includes("gemma") ||
    lower.includes("deepseek") ||
    lower.includes("provider_error")
  ) {
    return `AI provider error while reviewing. ${message}`.slice(0, 240);
  }
  if (
    lower.includes("network request failed") ||
    lower.includes("failed to fetch") ||
    lower.includes("cors") ||
    lower.includes("network failure")
  ) {
    return "Browser could not reach backend. Check CORS and VITE_API_BASE_URL.";
  }
  return (
    message ||
    "Backend analysis failed. Check /api/check response and Render logs."
  );
}
