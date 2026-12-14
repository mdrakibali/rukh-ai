export const DEFAULT_REQUEST_TIMEOUT_MS = 15000;
export const HEALTH_REQUEST_TIMEOUT_MS = 20000;
export const GRAMMAR_CHECK_TIMEOUT_MS = 30000;
export const AI_REVIEW_TIMEOUT_MS = 60000;

export class FetchTimeoutError extends Error {
  readonly friendly = true;
  readonly timeoutMs: number;

  constructor(timeoutMs: number) {
    super("Request timed out. Please try again or check backend deployment.");
    this.name = "FetchTimeoutError";
    this.timeoutMs = timeoutMs;
  }
}

export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
): Promise<Response> {
  return consumeResponseWithTimeout(
    url,
    options,
    timeoutMs,
    async (response) => {
      // Buffered callers need the deadline to cover the whole body and still
      // expect the original response to be available for their own decoding.
      await response.clone().arrayBuffer();
      return response;
    },
  );
}

/** Keeps the deadline active while a caller consumes the response. */
export async function consumeResponseWithTimeout<T>(
  url: string,
  options: RequestInit,
  timeoutMs: number,
  consume: (response: Response, signal: AbortSignal) => Promise<T>,
): Promise<T> {
  const timeoutController = new AbortController();
  const timeoutId = globalThis.setTimeout(
    () => timeoutController.abort(),
    timeoutMs,
  );
  const upstreamSignal = options.signal;

  if (upstreamSignal?.aborted) {
    globalThis.clearTimeout(timeoutId);
    throw new DOMException("The operation was aborted.", "AbortError");
  }

  const abortFromUpstream = () => timeoutController.abort();
  upstreamSignal?.addEventListener("abort", abortFromUpstream, { once: true });

  try {
    const response = await fetch(url, {
      ...options,
      signal: timeoutController.signal,
    });
    return await consume(response, timeoutController.signal);
  } catch (error) {
    if (timeoutController.signal.aborted && !upstreamSignal?.aborted) {
      throw new FetchTimeoutError(timeoutMs);
    }
    throw error;
  } finally {
    globalThis.clearTimeout(timeoutId);
    upstreamSignal?.removeEventListener("abort", abortFromUpstream);
  }
}
