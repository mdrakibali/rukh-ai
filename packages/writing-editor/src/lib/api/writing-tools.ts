import type {
  FeedbackRequest,
  RewriteRequest,
  RewriteResponse,
  ToneAnalysisRequest,
  ToneAnalysisResponse,
} from "@shared/schemas/contracts";
import { AI_REVIEW_TIMEOUT_MS } from "@rukh/http";
import { request } from "./transport";

export function sendFeedback(payload: FeedbackRequest): Promise<void> {
  return request<void>("/api/feedback", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

async function requestWritingResult<T extends object>(
  path: string,
  payload: RewriteRequest | ToneAnalysisRequest,
  signal?: AbortSignal,
): Promise<T> {
  const response = await request<{ result?: T } | T>(
    path,
    { method: "POST", signal, body: JSON.stringify(payload) },
    AI_REVIEW_TIMEOUT_MS,
  ).catch((error: unknown) => {
    signal?.throwIfAborted();
    throw error;
  });
  signal?.throwIfAborted();
  return (
    "result" in response && response.result ? response.result : response
  ) as T;
}

export function rewriteText(
  payload: RewriteRequest,
  { signal }: { signal?: AbortSignal } = {},
): Promise<RewriteResponse> {
  return requestWritingResult("/api/rewrite", payload, signal);
}

export function analyzeTone(
  payload: ToneAnalysisRequest,
  { signal }: { signal?: AbortSignal } = {},
): Promise<ToneAnalysisResponse> {
  return requestWritingResult("/api/tone", payload, signal);
}
