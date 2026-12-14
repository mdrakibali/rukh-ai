import { useEffect, useRef, useState, type MutableRefObject } from "react";
import type {
  AssistantReply,
  ConversationMessageRecord,
  CoworkerClient,
} from "@rukh/coworker-client";

interface Options {
  client: CoworkerClient;
  selected: string;
  selectedRef: MutableRefObject<string>;
  projectId: string | null;
  onStart(): void;
  onReply(messageId: string, reply: AssistantReply): void;
}

export function useConversationReply({
  client,
  selected,
  selectedRef,
  projectId,
  onStart,
  onReply,
}: Options) {
  const [chatAvailable, setChatAvailable] = useState(false);
  const [groundedAvailable, setGroundedAvailable] = useState(false);
  const [chatMode, setChatMode] = useState(false);
  const [replyingId, setReplyingId] = useState("");
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const replyController = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    if (typeof client.runtimeManifest !== "function") return;
    client
      .runtimeManifest(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          const enabled = result.capabilities.conversation_replies === true;
          setChatAvailable(enabled);
          setChatMode(enabled);
          setGroundedAvailable(
            enabled &&
              result.capabilities.grounded_conversation_replies === true,
          );
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setChatAvailable(false);
          setChatMode(false);
          setGroundedAvailable(false);
        }
      });
    return () => controller.abort();
  }, [client]);

  useEffect(
    () => () => {
      replyController.current?.abort();
    },
    [client, projectId, selected],
  );

  async function askForReply(item: ConversationMessageRecord) {
    onStart();
    const id = item.conversation_id;
    const controller = new AbortController();
    replyController.current?.abort();
    replyController.current = controller;
    setReplyingId(item.id);
    setReplyErrors((current) => ({ ...current, [item.id]: "" }));
    const isCurrent = () =>
      replyController.current === controller &&
      !controller.signal.aborted &&
      selectedRef.current === id;
    const applyReply = (reply: AssistantReply) => {
      if (isCurrent()) onReply(item.id, reply);
    };
    try {
      const reply =
        typeof client.replyToConversationMessageStream === "function"
          ? await client.replyToConversationMessageStream(
              id,
              item.id,
              item.sequence,
              applyReply,
              controller.signal,
              projectId ?? undefined,
            )
          : await client.replyToConversationMessage(
              id,
              item.id,
              item.sequence,
              controller.signal,
              projectId ?? undefined,
            );
      applyReply(reply);
    } catch (cause) {
      if (isCurrent())
        setReplyErrors((current) => ({
          ...current,
          [item.id]:
            cause instanceof Error
              ? cause.message
              : "Could not load the AI reply.",
        }));
    } finally {
      if (replyController.current === controller) {
        replyController.current = null;
        setReplyingId("");
      }
    }
  }

  function stopReply() {
    replyController.current?.abort();
  }

  return {
    chatAvailable,
    groundedAvailable,
    chatMode,
    setChatMode,
    replyingId,
    replyErrors,
    askForReply,
    stopReply,
  };
}
