import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type {
  SandboxPurpose,
  SandboxExecution,
  SandboxSession,
  SandboxPreview,
} from "../agent-types";

export const sandboxEndpoints = {
  sandboxSessions(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      sessions: SandboxSession[];
    }>("/api/v1/sandbox-sessions", { signal });
  },

  sandboxSession(id: string, signal?: AbortSignal) {
    return this[transportKey].json<SandboxSession>(
      `/api/v1/sandbox-sessions/${identifier(id)}`,
      { signal },
    );
  },

  createSandboxSession(purpose: SandboxPurpose, key: string) {
    return this[transportKey].json<SandboxSession>("/api/v1/sandbox-sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ purpose, runtime: "python311" }),
    });
  },

  sandboxExecutions(id: string, signal?: AbortSignal) {
    return this[transportKey].json<{ executions: SandboxExecution[] }>(
      `/api/v1/sandbox-sessions/${identifier(id)}/executions`,
      { signal },
    );
  },

  runSandbox(id: string, source: string) {
    return this[transportKey].json<SandboxExecution>(
      `/api/v1/sandbox-sessions/${identifier(id)}/executions`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source }),
      },
    );
  },

  cancelSandbox(id: string) {
    return this[transportKey].json<SandboxSession>(
      `/api/v1/sandbox-sessions/${identifier(id)}`,
      { method: "DELETE" },
    );
  },

  sandboxPreview(id: string) {
    return this[transportKey].json<SandboxPreview>(
      `/api/v1/sandbox-artifacts/${identifier(id)}/preview-url`,
    );
  },
} satisfies ThisType<EndpointContext>;
