import { transportKey, type EndpointContext } from "../transport";
import { identifier, digestIdentifier } from "../validation";
import type {
  AgentNotification,
  NotificationPreferences,
  BrowserPushConfig,
  BrowserPushSubscriptionInput,
  NotificationDigest,
} from "../agent-types";

export const notificationsEndpoints = {
  notificationPreferences(signal?: AbortSignal) {
    return this[transportKey].json<NotificationPreferences>(
      "/api/v1/notification-preferences",
      { signal },
    );
  },

  saveNotificationPreferences(value: NotificationPreferences) {
    return this[transportKey].json<NotificationPreferences>(
      "/api/v1/notification-preferences",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value),
      },
    );
  },

  browserPushConfig(signal?: AbortSignal) {
    return this[transportKey].json<BrowserPushConfig>(
      "/api/v1/browser-push/config",
      { signal },
    );
  },

  saveBrowserPushSubscription(value: BrowserPushSubscriptionInput) {
    return this[transportKey].json<{
      id: string;
      active: boolean;
      expires_at: string | null;
    }>("/api/v1/browser-push/subscriptions", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });
  },

  browserPushSubscriptionStatus(endpoint: string, signal?: AbortSignal) {
    return this[transportKey].json<{ active: boolean }>(
      "/api/v1/browser-push/subscriptions/status",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint }),
        signal,
      },
    );
  },

  deactivateBrowserPushSubscription(endpoint: string) {
    return this[transportKey].json<{ id: string; active: false }>(
      "/api/v1/browser-push/subscriptions/deactivate",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint }),
      },
    );
  },

  notifications(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      notifications: AgentNotification[];
    }>("/api/v1/notifications", { signal });
  },

  notificationDigests(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      digests: NotificationDigest[];
    }>("/api/v1/notification-digests", { signal });
  },

  readNotificationDigest(id: string, notificationIds: string[]) {
    return this[transportKey].json<{
      id: string;
      notifications: { id: string; state: "read"; read_at: string | null }[];
    }>(`/api/v1/notification-digests/${digestIdentifier(id)}/read`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notification_ids: notificationIds }),
    });
  },

  readNotification(id: string) {
    return this[transportKey].json<{
      id: string;
      state: "read";
      read_at: string;
    }>(`/api/v1/notifications/${identifier(id)}/read`, { method: "POST" });
  },
} satisfies ThisType<EndpointContext>;
