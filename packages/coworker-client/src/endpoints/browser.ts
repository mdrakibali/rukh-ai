import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type {
  BrowserSession,
  BrowserCommand,
  BrowserFormField,
} from "../agent-types";

export const browserEndpoints = {
  browserSessions(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      sessions: BrowserSession[];
    }>("/api/v1/browser-sessions", { signal });
  },

  browserSession(id: string, signal?: AbortSignal) {
    return this[transportKey].json<BrowserSession>(
      `/api/v1/browser-sessions/${identifier(id)}`,
      { signal },
    );
  },

  createBrowserSession(
    purpose: "research" | "form_prepare",
    startUrl: string,
    key: string,
  ) {
    return this[transportKey].json<BrowserSession>("/api/v1/browser-sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ purpose, start_url: startUrl }),
    });
  },

  browserCommands(id: string, signal?: AbortSignal) {
    return this[transportKey].json<{ commands: BrowserCommand[] }>(
      `/api/v1/browser-sessions/${identifier(id)}/commands`,
      { signal },
    );
  },

  navigateBrowser(id: string, url: string) {
    return this[transportKey].json<BrowserCommand>(
      `/api/v1/browser-sessions/${identifier(id)}/navigate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      },
    );
  },

  prepareBrowserForm(id: string, url: string, fields: BrowserFormField[]) {
    return this[transportKey].json<BrowserCommand>(
      `/api/v1/browser-sessions/${identifier(id)}/prepare-form`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, fields }),
      },
    );
  },

  requestBrowserTakeover(
    id: string,
    reason: "login" | "mfa" | "captcha" | "webauthn" | "sensitive_input",
  ) {
    return this[transportKey].json<BrowserSession>(
      `/api/v1/browser-sessions/${identifier(id)}/takeover`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      },
    );
  },

  prepareBrowserTakeoverInput(
    id: string,
    input: {
      by: "label" | "name";
      field: string;
      value: string;
      submit: boolean;
    },
  ) {
    return this[transportKey].json<BrowserCommand>(
      `/api/v1/browser-sessions/${identifier(id)}/takeover-input`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      },
    );
  },

  requestBrowserTakeoverFrame(id: string) {
    return this[transportKey].json<BrowserCommand>(
      `/api/v1/browser-sessions/${identifier(id)}/takeover-frame`,
      { method: "POST" },
    );
  },

  browserTakeoverFrame(id: string, signal?: AbortSignal) {
    return this[transportKey]
      .response(`/api/v1/browser-sessions/${identifier(id)}/takeover-frame`, {
        signal,
      })
      .then((response) => response.blob());
  },

  interactBrowserTakeover(
    id: string,
    input: {
      frame_version: number;
      kind: "click" | "key";
      x?: number;
      y?: number;
      key?:
        "Tab" | "Escape" | "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";
    },
  ) {
    return this[transportKey].json<BrowserCommand>(
      `/api/v1/browser-sessions/${identifier(id)}/takeover-interaction`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      },
    );
  },

  resumeBrowser(id: string) {
    return this[transportKey].json<BrowserSession>(
      `/api/v1/browser-sessions/${identifier(id)}/resume`,
      { method: "POST" },
    );
  },

  cancelBrowser(id: string) {
    return this[transportKey].json<BrowserSession>(
      `/api/v1/browser-sessions/${identifier(id)}`,
      { method: "DELETE" },
    );
  },
} satisfies ThisType<EndpointContext>;
