import type {
  AnalyzeRequest,
  AnalyzeResponse,
} from "@shared/schemas/contracts";
import {
  AI_REVIEW_TIMEOUT_MS,
  DEFAULT_REQUEST_TIMEOUT_MS,
  fetchWithTimeout,
  GRAMMAR_CHECK_TIMEOUT_MS,
} from "@rukh/http";
import { normalizeAnalyzeResponse } from "../analysis";
import { getApiBaseUrl, readViteBoolean } from "./configuration";
import { gatewayCheckToAnalyzeResponse } from "./check-response";
import type {
  AiCheckApiResponse,
  AnalyzeGatewayOptions,
  AnalyzeOptions,
  GatewayCheckResponse,
  LlmReviewJobResponse,
} from "./check-types";
import { describeRequestFailure, request, safeJson } from "./transport";

export async function analyzeText(
  payload: AnalyzeRequest,
  options: AnalyzeGatewayOptions = {},
): Promise<AnalyzeResponse> {
  const useGateway = readViteBoolean("VITE_USE_GATEWAY", true);
  const path = useGateway ? "/api/check" : "/analyze";

  if (!useGateway) {
    const response = await request<Partial<AnalyzeResponse>>(
      path,
      {
        method: "POST",
        signal: options.signal,
        body: JSON.stringify(payload),
      },
      GRAMMAR_CHECK_TIMEOUT_MS,
    );
    return normalizeAnalyzeResponse(
      response,
      payload.text,
      payload.mode ?? "standard",
    );
  }

  const body = buildCheckRequestBody(payload.text, options, payload);
  if ((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) {
    console.info("SHUDDHO_API_CHECK_REQUEST", {
      url: `${getApiBaseUrl()}${path}`,
      includeLLM: body.options.includeLLM,
      llmMode: body.options.llmMode,
      mode: body.options.mode,
    });
  }

  const startedAt = performance.now();
  const url = `${getApiBaseUrl()}${path}`;
  let httpResponse: Response;
  try {
    httpResponse = await fetchWithTimeout(
      url,
      {
        method: "POST",
        signal: options.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      },
      options.includeLLM ? AI_REVIEW_TIMEOUT_MS : GRAMMAR_CHECK_TIMEOUT_MS,
    );
  } catch (error) {
    throw new Error(describeRequestFailure(error, url));
  }

  const httpStatus = httpResponse.status;
  const json = await safeJson(httpResponse);
  if (!httpResponse.ok) {
    throw new Error(
      `Backend failed: HTTP ${httpStatus}; backend HTTP status error for ${url}; check response validation failed. ${sanitizeApiErrorDetail(json ?? httpResponse.statusText)}`,
    );
  }
  if (json === null) {
    throw new Error(
      `Backend JSON invalid for ${url}: response was not valid JSON.`,
    );
  }

  const validation = validateGatewayCheckResponse(json);
  if (!validation.ok) {
    throw new Error(`Backend response validation failed: ${validation.reason}`);
  }

  const response = json as GatewayCheckResponse;
  return gatewayCheckToAnalyzeResponse(
    {
      ...response,
      diagnostics: {
        ...(response.diagnostics ?? {}),
        http_status: httpStatus,
        duration_ms: Math.round(performance.now() - startedAt),
      },
    },
    payload,
  );
}

export function buildCheckRequestBody(
  text: string,
  options: AnalyzeOptions = {},
  context?: Pick<AnalyzeRequest, "user_id" | "personal_dictionary" | "mode">,
) {
  const includeLLM = Boolean(options.includeLLM);
  const asyncLLM = Boolean(options.asyncLLM);
  return {
    text: String(text ?? ""),
    language: "bn",
    ...(context
      ? {
          userId: context.user_id,
          personalDictionary: context.personal_dictionary ?? [],
          writingMode: context.mode ?? "standard",
        }
      : {}),
    options: {
      includeLLM,
      asyncLLM,
      llmMode: options.llmMode ?? (includeLLM ? "review_candidates" : "none"),
      mode: options.mode ?? (includeLLM ? "smart" : "fast"),
    },
  };
}

export function getLlmReviewJob(
  jobId: string,
  options: { signal?: AbortSignal } = {},
): Promise<LlmReviewJobResponse> {
  return request<LlmReviewJobResponse>(
    `/api/llm/review/${encodeURIComponent(jobId)}`,
    { method: "GET", signal: options.signal },
    DEFAULT_REQUEST_TIMEOUT_MS,
  );
}

export async function runAiCheck(
  text: string,
  options: { signal?: AbortSignal } = {},
): Promise<AiCheckApiResponse> {
  return request<AiCheckApiResponse>(
    "/api/ai/check",
    {
      method: "POST",
      signal: options.signal,
      body: JSON.stringify({ text, language: "bn" }),
    },
    AI_REVIEW_TIMEOUT_MS,
  );
}

function validateGatewayCheckResponse(
  input: unknown,
): { ok: true } | { ok: false; reason: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, reason: "response_body_not_object" };
  }
  const record = input as Record<string, unknown>;
  if (!("suggestions" in record)) {
    return { ok: false, reason: "missing_suggestions_array" };
  }
  if (!Array.isArray(record.suggestions)) {
    return { ok: false, reason: "suggestions_not_array" };
  }
  return { ok: true };
}

function sanitizeApiErrorDetail(detail: unknown): string {
  return String(typeof detail === "string" ? detail : JSON.stringify(detail))
    .replace(
      /(authorization|api[_-]?key|token)["'=:\s]+[^,"'\s}]+/gi,
      "$1=[redacted]",
    )
    .slice(0, 500);
}
