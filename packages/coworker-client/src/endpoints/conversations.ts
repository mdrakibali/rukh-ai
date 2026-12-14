import { readConversationReply } from "./conversation-reply-stream";
import {
  transportKey,
  WorkspaceError,
  type EndpointContext,
} from "../transport";
import { identifier } from "../validation";
import type { MemoryPin } from "../agent-types";
import type {
  ConversationRecord,
  AssistantReply,
  TaskBrief,
  TaskBriefPreview,
  ConversationMessageRecord,
  ConversationActivityRecord,
} from "../conversation-types";

type ConversationActivityPage = {
  items: ConversationActivityRecord[];
  message_sequence: number;
  next_cursor: string;
  has_more: boolean;
};

export const conversationsEndpoints = {
  async replyToConversationMessageStream(
    id: string,
    messageId: string,
    sequence: number,
    onUpdate: (reply: AssistantReply) => void,
    signal?: AbortSignal,
    projectId?: string,
  ): Promise<AssistantReply> {
    return this[transportKey].stream(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/reply/stream`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        signal,
        body: JSON.stringify({
          expected_sequence: sequence,
          ...(projectId ? { project_id: identifier(projectId) } : {}),
        }),
      },
      75000,
      (response, streamSignal) =>
        readConversationReply(response, onUpdate, streamSignal),
    );
  },

  async replyToConversationMessage(
    id: string,
    messageId: string,
    sequence: number,
    signal?: AbortSignal,
    projectId?: string,
  ) {
    return (
      await this[transportKey].response(
        `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/reply`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal,
          body: JSON.stringify({
            expected_sequence: sequence,
            ...(projectId ? { project_id: identifier(projectId) } : {}),
          }),
        },
        75000,
      )
    ).json() as Promise<AssistantReply>;
  },

  conversations(signal?: AbortSignal) {
    return this[transportKey].json<{ items: ConversationRecord[] }>(
      "/api/v1/conversations",
      { signal },
    );
  },

  conversation(id: string, signal?: AbortSignal) {
    return this[transportKey].json<ConversationRecord>(
      `/api/v1/conversations/${identifier(id)}`,
      { signal },
    );
  },

  createConversation(title: string, key: string) {
    return this[transportKey].json<ConversationRecord>(
      "/api/v1/conversations",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({ title }),
      },
    );
  },

  renameConversation(id: string, title: string, expectedUpdatedAt: string) {
    return this[transportKey].json<ConversationRecord>(
      `/api/v1/conversations/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, expected_updated_at: expectedUpdatedAt }),
      },
    );
  },

  conversationMessages(id: string, signal?: AbortSignal) {
    return this[transportKey].json<{
      items: ConversationMessageRecord[];
      next_cursor: number;
    }>(`/api/v1/conversations/${identifier(id)}/messages`, { signal });
  },

  async conversationHistory(id: string, signal?: AbortSignal) {
    // Existing API is cursor-paginated; never silently hide recent messages
    // once the first page reaches 50 items.
    const items: ConversationMessageRecord[] = [];
    let cursor = 0;
    for (let page = 0; page < 20; page += 1) {
      const batch = await this[transportKey].json<{
        items: ConversationMessageRecord[];
        next_cursor: number;
      }>(
        `/api/v1/conversations/${identifier(id)}/messages?after=${cursor}&limit=100`,
        { signal },
      );
      items.push(...batch.items);
      if (batch.items.length < 100)
        return { items, next_cursor: batch.next_cursor };
      if (batch.next_cursor <= cursor)
        throw new WorkspaceError("Conversation pagination did not advance.");
      cursor = batch.next_cursor;
    }
    return { items, next_cursor: cursor };
  },

  appendConversationMessage(
    id: string,
    text: string,
    key: string,
    selectedResourceIds: string[] = [],
  ) {
    return this[transportKey].json<ConversationMessageRecord>(
      `/api/v1/conversations/${identifier(id)}/messages`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          client_request_key: key,
          selected_resource_ids: selectedResourceIds,
        }),
      },
    );
  },

  proposeConversationTaskBrief(
    id: string,
    messageId: string,
    sequence: number,
    projectId?: string | null,
  ) {
    return this[transportKey].json<TaskBriefPreview>(
      "/api/v1/conversations/" +
        identifier(id) +
        "/messages/" +
        identifier(messageId) +
        "/task-brief/propose",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          ...(projectId ? { project_id: identifier(projectId) } : {}),
        }),
      },
    );
  },

  previewConversationTaskBrief(
    id: string,
    messageId: string,
    sequence: number,
    brief: TaskBrief,
    projectId?: string | null,
    memoryPins?: MemoryPin[],
  ) {
    return this[transportKey].json<TaskBriefPreview>(
      "/api/v1/conversations/" +
        identifier(id) +
        "/messages/" +
        identifier(messageId) +
        "/task-brief/preview",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          brief,
          ...(projectId ? { project_id: identifier(projectId) } : {}),
          ...(memoryPins !== undefined ? { memory_pins: memoryPins } : {}),
        }),
      },
    );
  },

  dispatchConversationMessage(
    id: string,
    messageId: string,
    sequence: number,
    projectId?: string | null,
    memoryPins?: MemoryPin[],
    reviewedBrief?: TaskBrief,
    canonicalDigest?: string,
  ) {
    return this[transportKey].json<{
      run_id: string;
      state: string;
      replayed: boolean;
    }>(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/dispatch`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          output_language: reviewedBrief?.output_language ?? "auto",
          ...(projectId ? { project_id: identifier(projectId) } : {}),
          ...(memoryPins !== undefined ? { memory_pins: memoryPins } : {}),
          ...(reviewedBrief && canonicalDigest
            ? {
                reviewed_brief: reviewedBrief,
                expected_digest: canonicalDigest,
              }
            : {}),
        }),
      },
    );
  },

  steerConversationAgent(
    id: string,
    messageId: string,
    sequence: number,
    expectedSteeringRevision: number,
    instruction: string,
  ) {
    return this[transportKey].json<{
      run_id: string;
      state: string;
      steering_revision: number;
      event_sequence: number;
    }>(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/steer`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          expected_steering_revision: expectedSteeringRevision,
          instruction,
        }),
      },
    );
  },

  cancelConversationAgent(
    id: string,
    messageId: string,
    sequence: number,
    eventSequence: number,
  ) {
    return this[transportKey].json<{
      run_id: string;
      state: string;
      event_sequence: number;
    }>(
      `/api/v1/conversations/${identifier(id)}/messages/${identifier(messageId)}/cancel`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expected_sequence: sequence,
          expected_event_sequence: eventSequence,
        }),
      },
    );
  },

  conversationActivity(
    id: string,
    signal?: AbortSignal,
    after?: string,
    limit = 50,
  ) {
    const query =
      after === undefined
        ? ""
        : `?after=${encodeURIComponent(after)}&limit=${limit}`;
    return this[transportKey].json<ConversationActivityPage>(
      `/api/v1/conversations/${identifier(id)}/activity${query}`,
      { signal },
    );
  },

  async conversationActivityHistory(id: string, signal?: AbortSignal) {
    // Keyset-replay all activity cards (including older than the latest 50).
    // Re-fetching is intentionally read-only: run states may change without
    // a new message, so a message cursor is not a run-event subscription.
    const items: ConversationActivityRecord[] = [];
    let cursor = "start";
    for (let page = 0; page < 20; page += 1) {
      const result = await this.conversationActivity(id, signal, cursor, 100);
      items.push(...result.items);
      if (!result.has_more)
        return { items, message_sequence: result.message_sequence };
      if (result.next_cursor === cursor) {
        throw new WorkspaceError(
          "Conversation activity pagination did not advance.",
        );
      }
      cursor = result.next_cursor;
    }
    throw new WorkspaceError(
      "Conversation activity exceeds the supported page limit.",
    );
  },

  deleteConversation(id: string) {
    return this[transportKey].json<{ id: string; deleted: boolean }>(
      `/api/v1/conversations/${identifier(id)}`,
      { method: "DELETE" },
    );
  },
} satisfies ThisType<
  EndpointContext & {
    conversationActivity(
      id: string,
      signal?: AbortSignal,
      after?: string,
      limit?: number,
    ): Promise<ConversationActivityPage>;
  }
>;
