import { WorkspaceError } from "../transport";
import type { AssistantReply } from "../conversation-types";

export async function readConversationReply(
  response: Response,
  onUpdate: (reply: AssistantReply) => void,
  signal: AbortSignal,
): Promise<AssistantReply> {
  signal.throwIfAborted();
  if (
    !response.headers
      .get("content-type")
      ?.toLowerCase()
      .includes("text/event-stream") ||
    !response.body
  ) {
    throw new WorkspaceError(
      "The AI reply stream is unavailable. Check the reply again.",
    );
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let current: AssistantReply | null = null;
  let final: AssistantReply | null = null;
  let replyBytes = 0;

  const processFrame = (frame: string) => {
    let event = "message";
    const data: string[] = [];
    for (const line of frame.split("\n")) {
      if (line.startsWith(":")) continue;
      if (line.startsWith("event:")) event = line.slice(6).trim();
      else if (line.startsWith("data:"))
        data.push(line.slice(5).replace(/^ /, ""));
    }
    if (!data.length || event === "keepalive") return;
    let value: unknown;
    try {
      value = JSON.parse(data.join("\n"));
    } catch {
      throw new WorkspaceError(
        "The AI reply stream contained an invalid event.",
      );
    }

    if (event === "snapshot" || event === "final") {
      if (!value || typeof value !== "object")
        throw new WorkspaceError(
          "The AI reply stream contained an invalid reply.",
        );
      const reply = value as AssistantReply;
      if (
        !["generating", "completed", "failed", "interrupted"].includes(
          reply.state,
        ) ||
        typeof reply.text !== "string" ||
        (reply.error !== undefined &&
          reply.error !== null &&
          typeof reply.error !== "string")
      ) {
        throw new WorkspaceError(
          "The AI reply stream contained an invalid reply.",
        );
      }
      if (
        reply.sources !== undefined &&
        (!Array.isArray(reply.sources) ||
          reply.sources.length > 5 ||
          reply.sources.some(
            (source) =>
              !source ||
              typeof source !== "object" ||
              !/^src-[1-5]$/.test(source.source_id) ||
              typeof source.label !== "string" ||
              source.label.length > 160 ||
              !["document_version", "artifact"].includes(source.resource_type),
          ) ||
          new Set(reply.sources.map((source) => source.source_id)).size !==
            reply.sources.length)
      )
        throw new WorkspaceError(
          "The AI reply contains invalid source references.",
        );
      replyBytes = new TextEncoder().encode(reply.text).length;
      if (replyBytes > 16000)
        throw new WorkspaceError("The AI reply exceeded the allowed size.");
      if (event === "final" && reply.state === "generating") {
        throw new WorkspaceError(
          "The AI reply stream ended before completion.",
        );
      }
      current = reply;
      if (event === "final") final = reply;
      onUpdate(reply);
      return;
    }
    if (event === "delta") {
      if (
        !value ||
        typeof value !== "object" ||
        typeof (value as { delta?: unknown }).delta !== "string" ||
        !current ||
        current.state !== "generating"
      ) {
        throw new WorkspaceError(
          "The AI reply stream contained an unexpected text delta.",
        );
      }
      const delta = (value as { delta: string }).delta;
      replyBytes += new TextEncoder().encode(delta).length;
      if (replyBytes > 16000)
        throw new WorkspaceError("The AI reply exceeded the allowed size.");
      current = { ...current, text: current.text + delta };
      onUpdate(current);
      return;
    }
    if (event === "error") {
      const message =
        value &&
        typeof value === "object" &&
        typeof (value as { error?: unknown }).error === "string"
          ? (value as { error: string }).error
          : "The AI reply could not be completed.";
      throw new WorkspaceError(message);
    }
  };

  try {
    for (;;) {
      const { value, done } = await reader.read();
      signal.throwIfAborted();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      buffer = buffer.replace(/\r\n/g, "\n");
      let boundary: number;
      while ((boundary = buffer.indexOf("\n\n")) >= 0) {
        signal.throwIfAborted();
        const frame = buffer.slice(0, boundary);
        if (frame.length > 65536)
          throw new WorkspaceError("The AI reply stream event was too large.");
        processFrame(frame);
        buffer = buffer.slice(boundary + 2);
      }
      if (buffer.length > 65536)
        throw new WorkspaceError("The AI reply stream event was too large.");
    }
    buffer += decoder.decode();
    if (buffer.trim()) processFrame(buffer);
    if (!current)
      throw new WorkspaceError("The AI reply stream ended without a reply.");
    return final ?? current;
  } finally {
    try {
      await reader.cancel();
    } catch {
      /* The stream may already be closed. */
    }
    reader.releaseLock();
  }
}
