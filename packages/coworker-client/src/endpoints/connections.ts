import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type { ConnectedAccount } from "../work-types";
import type {
  ConnectorReadGrant,
  ConnectorReadSubscription,
} from "../agent-types";

export const connectionsEndpoints = {
  connections(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      reads_enabled: boolean;
      reminders_enabled: boolean;
      document_sharing_enabled: boolean;
      threading_enabled: boolean;
      social_publishing_enabled: boolean;
      personal_transactions_enabled: boolean;
      restaurant_reservations_enabled: boolean;
      transaction_operations?: string[];
      connections: ConnectedAccount[];
    }>("/api/v1/connections", { signal });
  },

  connectGoogle(
    capability: "email" | "calendar" | "drive" | "email_read" | "calendar_read",
  ) {
    return this[transportKey].json<{
      authorization_url: string;
      state: string;
    }>("/api/v1/connections/google/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability }),
    });
  },

  finishGoogle(code: string, state: string) {
    return this[transportKey]
      .response(
        "/api/v1/connections/google/finish",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, state }),
        },
        45000,
      )
      .then((response) => response.json() as Promise<ConnectedAccount>);
  },

  connectMicrosoft(
    capability: "email" | "calendar" | "email_read" | "calendar_read",
  ) {
    return this[transportKey].json<{
      authorization_url: string;
      state: string;
    }>("/api/v1/connections/microsoft/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability }),
    });
  },

  finishMicrosoft(code: string, state: string) {
    return this[transportKey]
      .response(
        "/api/v1/connections/microsoft/finish",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, state }),
        },
        45000,
      )
      .then((response) => response.json() as Promise<ConnectedAccount>);
  },

  connectLinkedIn() {
    return this[transportKey].json<{
      authorization_url: string;
      state: string;
    }>("/api/v1/connections/linkedin/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability: "social" }),
    });
  },

  finishLinkedIn(code: string, state: string) {
    return this[transportKey]
      .response(
        "/api/v1/connections/linkedin/finish",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, state }),
        },
        45000,
      )
      .then((response) => response.json() as Promise<ConnectedAccount>);
  },

  disconnect(id: string) {
    return this[transportKey].json<{ message: string }>(
      `/api/v1/connections/${identifier(id)}`,
      { method: "DELETE" },
    );
  },

  connectorReadGrants(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      grants: ConnectorReadGrant[];
    }>("/api/v1/connector-read-grants", { signal });
  },

  createConnectorReadGrant(
    connectionId: string,
    expiresAt: string,
    key: string,
  ) {
    return this[transportKey].json<ConnectorReadGrant>(
      "/api/v1/connector-read-grants",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({
          connection_id: identifier(connectionId),
          purpose: "agent_context",
          destination: "planner_context",
          expires_at: expiresAt,
        }),
      },
    );
  },

  revokeConnectorReadGrant(id: string) {
    return this[transportKey].json<ConnectorReadGrant>(
      `/api/v1/connector-read-grants/${identifier(id)}`,
      { method: "DELETE" },
    );
  },

  syncConnectorReadGrant(id: string, forceFull = false) {
    return this[transportKey]
      .response(
        `/api/v1/connector-read-grants/${identifier(id)}/sync`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ force_full: forceFull, max_items: 30 }),
        },
        65000,
      )
      .then(
        (response) =>
          response.json() as Promise<{
            grant_id: string;
            inserted: number;
            updated: number;
            deleted: number;
            ignored: number;
            cursor_recovered: boolean;
          }>,
      );
  },

  subscribeConnectorReadGrant(id: string) {
    return this[transportKey].json<ConnectorReadSubscription>(
      `/api/v1/connector-read-grants/${identifier(id)}/subscribe`,
      { method: "POST" },
    );
  },

  connectorReadSubscription(id: string, signal?: AbortSignal) {
    return this[transportKey].json<{
      subscription: ConnectorReadSubscription | null;
    }>(`/api/v1/connector-read-grants/${identifier(id)}/subscription`, {
      signal,
    });
  },
} satisfies ThisType<EndpointContext>;
