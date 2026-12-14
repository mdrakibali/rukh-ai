import { consumeResponseWithTimeout, fetchWithTimeout } from "@rukh/http";

export const transportKey = Symbol("Coworker API transport");
export type EndpointContext = { readonly [transportKey]: WorkspaceTransport };

export class WorkspaceError extends Error {
  constructor(
    message: string,
    readonly status = 0,
    readonly code?: string,
  ) {
    super(message);
  }
}

export function trustedBase(base: string): string {
  if (base === "" || base === "/backend") return base;
  const value = new URL(base);
  if (
    (value.protocol !== "https:" &&
      !(
        value.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(value.hostname)
      )) ||
    value.username ||
    value.password ||
    value.search ||
    value.hash
  ) {
    throw new Error("Workspace API must use a configured HTTPS origin.");
  }
  return value.href.replace(/\/$/, "");
}

export class WorkspaceTransport {
  private readonly base: string;

  constructor(
    base: string,
    private readonly getToken: () => Promise<string | null>,
  ) {
    // Build configuration only. Never use the writing editor's localStorage
    // API override for authenticated workspace traffic.
    this.base = trustedBase(base);
  }

  private async headers(extra?: HeadersInit) {
    const token = await this.getToken();
    if (!token)
      throw new WorkspaceError("Please sign in again to continue.", 401);
    const headers = new Headers(extra);
    headers.set("Authorization", "Bearer " + token);
    return headers;
  }

  async request(path: string, options: RequestInit) {
    if (
      !path.startsWith("/api/v1/") ||
      path.includes("..") ||
      path.includes("\\")
    )
      throw new WorkspaceError("Invalid workspace route.");
    return {
      url: this.base + path,
      options: {
        ...options,
        headers: await this.headers(options.headers),
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
      } satisfies RequestInit,
    };
  }

  async response(path: string, options: RequestInit = {}, timeout = 20000) {
    const request = await this.request(path, options);
    const response = await fetchWithTimeout(
      request.url,
      request.options,
      timeout,
    );
    await assertSuccessfulResponse(response);
    return response;
  }

  async json<T>(path: string, options: RequestInit = {}): Promise<T> {
    return (await this.response(path, options)).json() as Promise<T>;
  }

  async stream<T>(
    path: string,
    options: RequestInit,
    timeout: number,
    consume: (response: Response, signal: AbortSignal) => Promise<T>,
  ): Promise<T> {
    const request = await this.request(path, options);
    return consumeResponseWithTimeout(
      request.url,
      request.options,
      timeout,
      async (response, signal) => {
        await assertSuccessfulResponse(response, signal);
        return consume(response, signal);
      },
    );
  }
}

async function assertSuccessfulResponse(
  response: Response,
  signal?: AbortSignal,
) {
  if (response.ok) return;
  const body = await response.json().catch(() => null);
  signal?.throwIfAborted();
  throw new WorkspaceError(
    typeof body?.error?.message === "string"
      ? body.error.message
      : "Your workspace could not be reached. Please try again.",
    response.status,
    typeof body?.error?.code === "string" ? body.error.code : undefined,
  );
}
