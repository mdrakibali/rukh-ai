import type { HealthDeepResponse } from "@shared/schemas/contracts";
import { fetchWithTimeout, HEALTH_REQUEST_TIMEOUT_MS } from "@rukh/http";
import { getApiBaseUrl, getApiConfiguration } from "./configuration";
import { describeRequestFailure, request, safeJson } from "./transport";

export type BackendHealthResponse = Partial<HealthDeepResponse> & {
  ok?: boolean;
  service?: string;
  provider?: string;
};

export type LlmDebugResponse = {
  enabled?: boolean;
  configured?: boolean;
  provider?: string;
  model?: string;
  status?: string;
  warnings?: string[];
  api_key_present?: boolean;
  on_check?: string;
  timeout_settings?: Record<string, unknown>;
  circuit_state?: string;
  circuit_open?: boolean;
  [key: string]: unknown;
};

export function getHealth(): Promise<BackendHealthResponse> {
  return request<BackendHealthResponse>(
    "/health",
    {
      method: "GET",
    },
    HEALTH_REQUEST_TIMEOUT_MS,
  );
}

export function getHealthDeep(): Promise<BackendHealthResponse> {
  return request<BackendHealthResponse>(
    "/health/deep",
    {
      method: "GET",
    },
    HEALTH_REQUEST_TIMEOUT_MS,
  );
}

export function getLlmDebug(): Promise<LlmDebugResponse> {
  return request<LlmDebugResponse>(
    "/api/llm/debug",
    {
      method: "GET",
    },
    HEALTH_REQUEST_TIMEOUT_MS,
  );
}

export async function checkBackendHealth(): Promise<{
  ok: boolean;
  message?: string;
}> {
  const apiConfiguration = getApiConfiguration();
  if (!apiConfiguration.backendAllowed) {
    return {
      ok: false,
      message:
        apiConfiguration.hardWarning ??
        "Backend health checks are disabled by frontend API configuration.",
    };
  }

  try {
    const response = await fetchWithTimeout(
      `${getApiBaseUrl()}/health`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
      HEALTH_REQUEST_TIMEOUT_MS,
    );

    if (!response.ok) {
      return {
        ok: false,
        message: `Backend health check failed with status ${response.status}`,
      };
    }

    const health = (await safeJson(response)) as BackendHealthResponse | null;
    if (health?.ok === true) {
      return { ok: true };
    }

    return {
      ok: false,
      message: health
        ? "Backend health response did not report ok:true."
        : "Backend health response was not valid JSON.",
    };
  } catch (error) {
    return {
      ok: false,
      message: describeRequestFailure(error, `${getApiBaseUrl()}/health`),
    };
  }
}
