import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import type {
  AssistantReply,
  ConversationActivityRecord,
  ConversationMessageRecord,
  ConversationRecord,
  CoworkerClient,
} from "@rukh/coworker-client";
import { RefreshOrder } from "../../refreshOrder";

interface Options {
  client: CoworkerClient;
  selected: string;
  selectedRef: MutableRefObject<string>;
  followLatest: MutableRefObject<boolean>;
  setConversations: Dispatch<SetStateAction<ConversationRecord[]>>;
  setError(value: string): void;
}

export function useConversationHistory({
  client,
  selected,
  selectedRef,
  followLatest,
  setConversations,
  setError,
}: Options) {
  const [messages, setMessages] = useState<ConversationMessageRecord[]>([]);
  const [activity, setActivity] = useState<ConversationActivityRecord[]>([]);
  const refreshOrder = useRef(new RefreshOrder());

  function clearHistory() {
    setMessages([]);
    setActivity([]);
  }

  function updateReply(messageId: string, reply: AssistantReply) {
    refreshOrder.current.invalidate();
    setMessages((current) =>
      current.map((message) =>
        message.id === messageId
          ? { ...message, assistant_reply: reply }
          : message,
      ),
    );
  }

  async function reloadConversation(id: string) {
    if (selectedRef.current !== id) return;
    const revision = refreshOrder.current.start();
    const [messagesResponse, activityResponse, listResponse] =
      await Promise.all([
        client.conversationHistory(id),
        client.conversationActivityHistory(id),
        client.conversations(),
      ]);
    if (selectedRef.current !== id || !refreshOrder.current.isCurrent(revision))
      return;
    setMessages(messagesResponse.items);
    setActivity(activityResponse.items);
    setConversations(listResponse.items);
  }

  useEffect(() => {
    // A response from an old conversation or refresh must not roll back newer
    // run progress, especially after a user-initiated dispatch/cancellation.
    refreshOrder.current.invalidate();
    followLatest.current = true;
    clearHistory();
    if (!selected) return;
    const controller = new AbortController();
    let polling = false;
    const reload = async () => {
      if (polling || controller.signal.aborted) return;
      polling = true;
      const revision = refreshOrder.current.start();
      try {
        const [chat, projection, latestList] = await Promise.all([
          client.conversationHistory(selected, controller.signal),
          client.conversationActivityHistory(selected, controller.signal),
          client.conversations(controller.signal),
        ]);
        if (
          !controller.signal.aborted &&
          selectedRef.current === selected &&
          refreshOrder.current.isCurrent(revision)
        ) {
          setMessages(chat.items);
          setActivity(projection.items);
          setConversations(latestList.items);
        }
      } catch (cause) {
        if (
          !controller.signal.aborted &&
          refreshOrder.current.isCurrent(revision)
        )
          setError(
            cause instanceof Error
              ? cause.message
              : "Could not refresh conversation.",
          );
      } finally {
        polling = false;
      }
    };
    void reload();
    const timer = window.setInterval(() => {
      void reload();
    }, 5000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      refreshOrder.current.invalidate();
    };
  }, [client, selected]);

  return { messages, activity, clearHistory, updateReply, reloadConversation };
}
