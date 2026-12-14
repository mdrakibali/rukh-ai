import type {
  AnalyzeRequest,
  AnalyzeResponse,
} from "@shared/schemas/contracts";
import {
  approximateSentenceCount,
  normalizeAnalyzeResponse,
} from "../analysis";
import { normalizeGatewaySuggestions } from "../suggestionAdapter";
import type { GatewayCheckResponse } from "./check-types";

export function gatewayCheckToAnalyzeResponse(
  response: GatewayCheckResponse,
  payload: AnalyzeRequest,
): AnalyzeResponse {
  const normalizedText =
    response.normalizedText ?? response.normalized_text ?? payload.text;
  const correctedText =
    response.correctedText ?? response.corrected_text ?? normalizedText;
  const suggestions = Array.isArray(response.suggestions)
    ? response.suggestions
    : [];
  const mode = payload.mode ?? "standard";

  const mapped = {
    text: payload.text,
    corrected_text: correctedText,
    normalized_text: normalizedText,
    analysis_profile: "gateway",
    runtime_source: "gateway",
    runtime_warnings: Array.isArray(response.warnings) ? response.warnings : [],
    warnings: Array.isArray(response.warnings) ? response.warnings : [],
    used_detector: false,
    used_corrector: false,
    backend_warning: friendlyLlmWarning(response),
    lexicon_source: "gateway",
    lexicon_version: null,
    backend_version: null,
    sentence_count: approximateSentenceCount(payload.text),
    request_mode_applied: mode,
    llm_requested: response.llm_requested,
    llm_attempted: response.llm_attempted,
    llm_used: response.llm_used,
    llm_status: response.llm_status,
    llm_provider: response.llm_provider,
    llm_model: response.llm_model,
    llm_response_mode: response.llm_response_mode,
    usage: response.usage,
    provider_attempts: response.provider_attempts,
    local_suggestion_count: response.local_suggestion_count,
    ai_suggestion_count: response.ai_suggestion_count,
    rejected_ai_suggestion_count: response.rejected_ai_suggestion_count,
    diagnostics: {
      ...(response.diagnostics ?? {}),
      llm:
        response.llm ??
        (response.diagnostics as { llm?: unknown } | undefined)?.llm,
    },
    llm: response.llm ?? null,
    suggestions: normalizeGatewaySuggestions(suggestions, payload.text),
  };

  return normalizeAnalyzeResponse(
    mapped as Partial<AnalyzeResponse>,
    payload.text,
    mode,
  );
}

export function friendlyLlmWarning(
  response: GatewayCheckResponse,
): string | null {
  const status = response.llm_status;
  const llm = (response.llm ?? {}) as Record<string, unknown>;
  const rawProvider = String(
    response.llm_provider ?? llm.provider ?? "",
  ).toLowerCase();
  const skipReason = String(llm.skip_reason ?? "");
  const warnings = [
    ...(Array.isArray(response.warnings) ? response.warnings.map(String) : []),
    ...(Array.isArray(llm.warnings) ? llm.warnings.map(String) : []),
  ];
  const providerLabel =
    rawProvider === "gemma"
      ? "Gemma"
      : rawProvider === "deepseek"
        ? "DeepSeek"
        : "AI";
  const httpStatus = Number(llm.http_status ?? 0);
  const rejectedCount = Number(
    response.rejected_ai_suggestion_count ??
      llm.rejected_ai_suggestion_count ??
      0,
  );
  if (!status) return null;
  if (status === "completed") {
    return null;
  }
  if (rejectedCount > 0 || status === "completed_rejected") {
    return "AI reviewed the text, but its suggestions were rejected by validation. Showing local suggestions.";
  }
  if (status === "completed_empty")
    return "AI reviewed the text but found no extra high-confidence suggestions.";
  if (status === "skipped") {
    if (
      response.llm_requested === false ||
      skipReason === "include_llm_false"
    ) {
      return "AI review was not requested. Showing local suggestions.";
    }
    return `AI review skipped: ${skipReason || "not requested"}.`;
  }
  if (status === "missing_key")
    return "AI review is not configured yet. You can keep using local suggestions.";
  if (status === "unsupported_provider")
    return "AI review configuration needs attention. You can keep using local suggestions.";
  if (status === "timeout")
    return "AI review timed out; showing local suggestions.";
  if (status === "rate_limited")
    return "AI provider rate limit/quota hit; showing local suggestions.";
  if (
    [
      "auth_or_forbidden",
      "credits_or_payment_required",
      "model_not_found",
    ].includes(status)
  )
    return `${providerLabel} configuration error; showing local suggestions.`;
  if (
    status === "provider_error" &&
    (httpStatus === 401 ||
      httpStatus === 403 ||
      warnings.some((w) => w.includes("401") || w.includes("403")))
  )
    return `${providerLabel} authentication failed. Check backend API key.`;
  if (status === "invalid_json")
    return `${providerLabel} returned malformed JSON, so Shuddho safely ignored it and kept local suggestions.`;
  if (status === "invalid_schema")
    return `${providerLabel} returned a response in the wrong format, so Shuddho safely kept local suggestions.`;
  if (status === "queued" || status === "attempted")
    return `Reviewing with ${providerLabel}.`;
  if (["provider_error", "network_error", "failed"].includes(status))
    return `${providerLabel} is unavailable. Showing local suggestions.`;
  if (status === "truncated")
    return "AI review was incomplete. Please try a shorter passage; local suggestions are still available.";
  if (status === "circuit_open")
    return "AI review is temporarily paused after repeated errors. You can keep using local suggestions.";
  if (status === "content_filter")
    return `${providerLabel} could not review this content. Showing local suggestions.`;
  return `LLM status: ${status}`;
}
