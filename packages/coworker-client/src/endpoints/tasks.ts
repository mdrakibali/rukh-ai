import {
  transportKey,
  WorkspaceError,
  type EndpointContext,
  type WorkspaceTransport,
} from "../transport";
import { identifier } from "../validation";
import type {
  TaskState,
  CoworkerTask,
  TaskInput,
  ProgressEvent,
} from "../work-types";

export const terminal = (state: TaskState) =>
  ["completed", "needs_input", "failed", "cancelled"].includes(state);

export function parseProgress(frame: string): ProgressEvent | null {
  const data = frame
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trim())
    .join("\n");
  if (!data) return null;
  const value = JSON.parse(data) as ProgressEvent;
  if (
    !Number.isSafeInteger(value.sequence) ||
    value.sequence < 1 ||
    typeof value.message !== "string" ||
    typeof value.phase !== "string" ||
    ![
      "queued",
      "running",
      "cancelling",
      "completed",
      "needs_input",
      "failed",
      "cancelled",
    ].includes(value.state)
  ) {
    throw new WorkspaceError("The progress connection was interrupted.");
  }
  return value;
}

export function pause(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const done = () => {
      signal.removeEventListener("abort", cancel);
      resolve();
    };
    const timer = setTimeout(done, ms);
    const cancel = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      reject(new DOMException("Aborted", "AbortError"));
    };
    signal.addEventListener("abort", cancel, { once: true });
  });
}

async function streamTaskProgress(
  transport: WorkspaceTransport,
  id: string,
  after: number,
  signal: AbortSignal,
  receive: (event: ProgressEvent) => void,
) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal.addEventListener("abort", abort, { once: true });
  if (signal.aborted) controller.abort();
  const timer = setTimeout(abort, 30000);
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  try {
    const request = await transport.request(
      `/api/v1/tasks/${identifier(id)}/events?stream=true&after=${after}`,
      { headers: { Accept: "text/event-stream" }, signal: controller.signal },
    );
    const response = await fetch(request.url, request.options);
    if (
      !response.ok ||
      !response.headers.get("Content-Type")?.includes("text/event-stream") ||
      !response.body
    ) {
      throw new WorkspaceError("Reconnecting to your task…", response.status);
    }
    reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      if (buffer.length > 65536)
        throw new WorkspaceError("Progress response was too large.");
      let boundary: number;
      while ((boundary = buffer.indexOf("\n\n")) >= 0) {
        const event = parseProgress(buffer.slice(0, boundary));
        buffer = buffer.slice(boundary + 2);
        if (event) receive(event);
      }
    }
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
    await reader?.cancel().catch(() => undefined);
  }
}

export const tasksEndpoints = {
  list(signal?: AbortSignal) {
    return this[transportKey].json<{ tasks: CoworkerTask[] }>("/api/v1/tasks", {
      signal,
    });
  },

  task(id: string, signal?: AbortSignal) {
    return this[transportKey].json<CoworkerTask>(
      `/api/v1/tasks/${identifier(id)}`,
      { signal },
    );
  },

  cancel(id: string) {
    return this[transportKey].json<CoworkerTask>(
      `/api/v1/tasks/${identifier(id)}/cancel`,
      { method: "POST" },
    );
  },

  create(input: TaskInput, key: string) {
    return this[transportKey].json<CoworkerTask>("/api/v1/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  async watch(
    id: string,
    signal: AbortSignal,
    snapshot: (task: CoworkerTask) => void,
    progress: (event: ProgressEvent) => void,
    connection: (message: string) => void,
  ) {
    let cursor = 0;
    while (!signal.aborted) {
      try {
        const task = await this.task(id, signal);
        if (signal.aborted) return;
        cursor = Math.max(cursor, task.event_sequence);
        snapshot(task);
        connection("");
        if (terminal(task.state)) return;
        await streamTaskProgress(
          this[transportKey],
          id,
          cursor,
          signal,
          (event) => {
            if (signal.aborted || event.sequence <= cursor) return;
            cursor = event.sequence;
            progress(event);
          },
        );
        await pause(700, signal);
      } catch (error) {
        if (signal.aborted) return;
        if (
          error instanceof WorkspaceError &&
          [401, 404].includes(error.status)
        ) {
          connection(error.message);
          return;
        }
        connection("Reconnecting. Your task continues in the background.");
        // Fetching the snapshot at the top of the loop is the polling fallback.
        await pause(4000, signal).catch(() => undefined);
      }
    }
  },
} satisfies ThisType<
  EndpointContext & {
    task(id: string, signal?: AbortSignal): Promise<CoworkerTask>;
  }
>;
