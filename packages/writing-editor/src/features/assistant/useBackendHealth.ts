import { useCallback, useEffect, useRef, useState } from "react";
import {
  clearApiBaseUrlOverride,
  getApiBaseUrl,
  getApiConfiguration,
  getHealth,
  getHealthDeep,
  getLlmDebug,
  setApiBaseUrlOverride,
  type BackendHealthResponse,
  type LlmDebugResponse,
} from "../../lib/api";

export const BACKEND_UNAVAILABLE_MESSAGE =
  "Backend is unavailable. Check backend deployment, CORS, and /health.";
const BACKEND_DEEP_HEALTH_DEGRADED_MESSAGE =
  "Backend connected, but deep health check is degraded or still warming up.";
export const DEV_LOCAL_FALLBACK_DESCRIPTION = "Dev-only browser fallback";

export type BackendMode =
  | "checking"
  | "connected"
  | "degraded"
  | "ready"
  | "unavailable"
  | "misconfigured";

interface BackendHealth {
  backendMode: BackendMode;
  backendHealth: BackendHealthResponse | null;
  shallowHealth: BackendHealthResponse | null;
  backendHealthDiagnostic: string | null;
  llmDebug: LlmDebugResponse | null;
  llmDebugDiagnostic: string | null;
}

const INITIAL_HEALTH: BackendHealth = {
  backendMode: "checking",
  backendHealth: null,
  shallowHealth: null,
  backendHealthDiagnostic: null,
  llmDebug: null,
  llmDebugDiagnostic: null,
};

export function useBackendHealth(setStatus: (status: string) => void) {
  const [health, setHealth] = useState(INITIAL_HEALTH);
  const [apiConfiguration, setApiConfiguration] = useState(getApiConfiguration);
  const [apiBaseUrlDraft, setApiBaseUrlDraft] = useState(getApiBaseUrl);
  const apiCheckReachableRef = useRef(false);
  const healthSequence = useRef(0);

  const refreshBackendHealth = useCallback(async () => {
    const sequence = ++healthSequence.current;
    const current = () => sequence === healthSequence.current;
    const update = (patch: Partial<BackendHealth>) =>
      setHealth((previous) => ({ ...previous, ...patch }));
    if (!apiConfiguration.backendAllowed) {
      update({
        ...INITIAL_HEALTH,
        backendMode: "misconfigured",
        llmDebugDiagnostic: apiConfiguration.hardWarning,
        backendHealthDiagnostic: apiConfiguration.hardWarning,
      });
      setStatus(
        apiConfiguration.localFallbackEnabled
          ? DEV_LOCAL_FALLBACK_DESCRIPTION
          : (apiConfiguration.hardWarning ?? BACKEND_UNAVAILABLE_MESSAGE),
      );
      return;
    }

    let shallow: BackendHealthResponse;
    try {
      shallow = await getHealth();
      if (!current()) return;
      if (shallow?.ok !== true)
        throw new Error("Backend health response did not report ok:true.");
      update({
        shallowHealth: shallow,
        backendMode: "connected",
        backendHealth: shallow,
        backendHealthDiagnostic: null,
      });
      setStatus("Backend connected.");
    } catch (error) {
      if (!current()) return;
      const message =
        error instanceof Error
          ? error.message
          : String(error ?? "Unknown health check error");
      update({
        ...INITIAL_HEALTH,
        backendMode: apiCheckReachableRef.current ? "connected" : "unavailable",
        backendHealthDiagnostic: message,
        llmDebugDiagnostic: message,
      });
      setStatus(
        apiCheckReachableRef.current
          ? "Backend connected through /api/check; /health diagnostics are stale or unavailable."
          : apiConfiguration.localFallbackEnabled
            ? DEV_LOCAL_FALLBACK_DESCRIPTION
            : `${BACKEND_UNAVAILABLE_MESSAGE} ${friendlyHealthFailure(message)}`,
      );
      return;
    }

    try {
      const llmDebug = await getLlmDebug();
      if (!current()) return;
      update({ llmDebug, llmDebugDiagnostic: null });
    } catch (error) {
      if (!current()) return;
      update({
        llmDebug: null,
        llmDebugDiagnostic:
          error instanceof Error
            ? error.message
            : String(error ?? "Unknown LLM debug error"),
      });
    }

    try {
      const deepHealth = await getHealthDeep();
      if (!current()) return;
      const nextMode = deriveBackendModeFromHealth(shallow, deepHealth);
      update({
        backendMode: nextMode,
        backendHealth: deepHealth,
        backendHealthDiagnostic: null,
      });
      setStatus(
        nextMode === "degraded"
          ? BACKEND_DEEP_HEALTH_DEGRADED_MESSAGE
          : nextMode === "ready"
            ? "Backend connected and engines loaded."
            : "Backend connected.",
      );
    } catch (error) {
      if (!current()) return;
      update({
        backendMode: "degraded",
        backendHealth: {
          ...shallow,
          status: "degraded",
          backend_warning: BACKEND_DEEP_HEALTH_DEGRADED_MESSAGE,
        },
        backendHealthDiagnostic:
          error instanceof Error
            ? error.message
            : String(error ?? "Unknown deep health check error"),
      });
      setStatus(BACKEND_DEEP_HEALTH_DEGRADED_MESSAGE);
    }
  }, [apiConfiguration, setStatus]);

  useEffect(() => {
    void refreshBackendHealth();
    return () => {
      healthSequence.current += 1;
    };
  }, [refreshBackendHealth]);

  async function retestBackendDiagnostics() {
    setHealth((current) => ({ ...current, backendMode: "checking" }));
    setStatus("Retesting backend diagnostics.");
    await refreshBackendHealth();
  }

  function commitApiConfiguration(
    nextBaseUrl: string,
    action: "set" | "reset",
  ) {
    healthSequence.current += 1;
    apiCheckReachableRef.current = false;
    setHealth(INITIAL_HEALTH);
    setApiConfiguration(getApiConfiguration());
    setApiBaseUrlDraft(nextBaseUrl);
    setStatus(`API base URL ${action} to ${nextBaseUrl}`);
  }

  const recordCheckSuccess = useCallback(() => {
    apiCheckReachableRef.current = true;
    setHealth((current) => {
      const checkReachableHealth = normalizeShallowHealthAfterSuccessfulCheck(
        current.shallowHealth,
      );
      return {
        ...current,
        shallowHealth: checkReachableHealth,
        backendHealthDiagnostic: null,
        backendMode: deriveBackendModeAfterSuccessfulCheck(
          checkReachableHealth,
          current.backendHealth,
        ),
      };
    });
  }, []);

  const recordCheckFailure = useCallback((offline: boolean) => {
    if (offline) apiCheckReachableRef.current = false;
    setHealth((current) => ({
      ...current,
      backendMode: offline
        ? "unavailable"
        : deriveBackendModeFromHealth(
            current.shallowHealth,
            current.backendHealth,
          ),
    }));
  }, []);

  const markMisconfigured = useCallback(() => {
    setHealth((current) => ({ ...current, backendMode: "misconfigured" }));
  }, []);

  return {
    ...health,
    apiConfiguration,
    apiBaseUrlDraft,
    setApiBaseUrlDraft,
    retestBackendDiagnostics,
    applyApiBaseUrl: () =>
      commitApiConfiguration(setApiBaseUrlOverride(apiBaseUrlDraft), "set"),
    resetApiBaseUrl: () =>
      commitApiConfiguration(clearApiBaseUrlOverride(), "reset"),
    recordCheckSuccess,
    recordCheckFailure,
    markMisconfigured,
  };
}

export function isBackendConnected(backendMode: BackendMode): boolean {
  return ["connected", "degraded", "ready"].includes(backendMode);
}

export function backendTransportForRuntime(
  backendMode: BackendMode,
): "checking" | "online" | "offline" | "misconfigured" {
  if (
    backendMode === "connected" ||
    backendMode === "degraded" ||
    backendMode === "ready"
  ) {
    return "online";
  }
  if (backendMode === "unavailable") {
    return "offline";
  }
  return backendMode;
}

function friendlyHealthFailure(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("timeout") || lower.includes("timed out")) {
    return "The backend timed out and may still be waking up on Render Free.";
  }
  if (
    lower.includes("cors") ||
    lower.includes("network") ||
    lower.includes("failed to fetch")
  ) {
    return "This looks like a CORS or network failure.";
  }
  if (lower.includes("http")) {
    return "The backend returned an HTTP error.";
  }
  if (lower.includes("json")) {
    return "The backend returned invalid JSON.";
  }
  return "";
}

export function deriveBackendModeFromHealth(
  health: Partial<BackendHealthResponse> | null,
  deepHealth: Partial<BackendHealthResponse> | null,
): BackendMode {
  if (health?.ok !== true) {
    return "unavailable";
  }
  const correctorLoaded =
    deepHealth?.corrector_loaded ?? deepHealth?.corrector?.loaded;
  const detectorLoaded =
    deepHealth?.detector_loaded ?? deepHealth?.detector?.loaded;
  if (correctorLoaded === false) {
    return "degraded";
  }
  if (correctorLoaded === true && detectorLoaded !== false) {
    return "ready";
  }
  return "connected";
}

export function normalizeShallowHealthAfterSuccessfulCheck(
  health: Partial<BackendHealthResponse> | null,
): BackendHealthResponse {
  if (health?.ok === true) {
    return health;
  }
  return { ok: true, status: "ok" };
}

export function deriveBackendModeAfterSuccessfulCheck(
  health: Partial<BackendHealthResponse> | null,
  deepHealth: Partial<BackendHealthResponse> | null,
): BackendMode {
  return deriveBackendModeFromHealth(
    normalizeShallowHealthAfterSuccessfulCheck(health),
    deepHealth,
  );
}
