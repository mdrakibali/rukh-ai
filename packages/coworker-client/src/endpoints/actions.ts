import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type { Artifact, ActionRecipient, ActionInput } from "../work-types";
import type { ExternalAction } from "../agent-types";

export const actionsEndpoints = {
  actionRecipients(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      recipients: ActionRecipient[];
    }>("/api/v1/action-recipients", { signal });
  },

  createActionRecipient(name: string, email: string) {
    return this[transportKey].json<ActionRecipient>(
      "/api/v1/action-recipients",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      },
    );
  },

  updateActionRecipient(id: string, name: string, email: string) {
    return this[transportKey].json<ActionRecipient>(
      `/api/v1/action-recipients/${identifier(id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      },
    );
  },

  deleteActionRecipient(id: string) {
    return this[transportKey].json<{ deleted: boolean; id: string }>(
      `/api/v1/action-recipients/${identifier(id)}`,
      { method: "DELETE" },
    );
  },

  actionArtifacts(signal?: AbortSignal) {
    return this[transportKey].json<{
      attachments_enabled: boolean;
      document_sharing_enabled: boolean;
      artifacts: Artifact[];
    }>("/api/v1/artifacts", { signal });
  },

  actions(signal?: AbortSignal) {
    return this[transportKey].json<{ actions: ExternalAction[] }>(
      "/api/v1/actions",
      { signal },
    );
  },

  action(id: string, signal?: AbortSignal) {
    return this[transportKey].json<ExternalAction>(
      `/api/v1/actions/${identifier(id)}`,
      { signal },
    );
  },

  prepareAction(input: ActionInput, key: string) {
    return this[transportKey].json<ExternalAction>("/api/v1/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  approveAction(action: ExternalAction) {
    return this[transportKey].json<ExternalAction>(
      `/api/v1/actions/${identifier(action.id)}/approve`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preview_hash: action.preview_hash }),
      },
    );
  },

  cancelAction(id: string) {
    return this[transportKey].json<ExternalAction>(
      `/api/v1/actions/${identifier(id)}/cancel`,
      { method: "POST" },
    );
  },

  reconcileAction(id: string) {
    return this[transportKey]
      .response(
        `/api/v1/actions/${identifier(id)}/reconcile`,
        { method: "POST" },
        65000,
      )
      .then((response) => response.json() as Promise<ExternalAction>);
  },
} satisfies ThisType<EndpointContext>;
