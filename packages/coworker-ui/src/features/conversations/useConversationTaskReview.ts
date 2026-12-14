import {
  useEffect,
  useState,
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import type {
  ConversationMessageRecord,
  CoworkerClient,
  MemoryFact,
  MemoryPin,
  TaskBrief,
  TaskBriefPreview,
} from "@rukh/coworker-client";
import {
  memorySelectionCurrent,
  reviewedMemoryDigest,
} from "../../taskMemoryReview";

interface Options {
  client: CoworkerClient;
  selected: string;
  selectedRef: MutableRefObject<string>;
  projectId: string | null;
  working: boolean;
  setWorking(value: boolean): void;
  setError(value: string): void;
  setNotice(value: string): void;
  reloadConversation(id: string): Promise<void>;
  memoryEnabled: boolean | null;
  selectedMemoryPins: MemoryPin[];
  memoryFacts: MemoryFact[];
  maxSelectedMemoryFacts: number;
  setSelectedMemoryPins: Dispatch<SetStateAction<MemoryPin[]>>;
}

/** The editable brief and explicit memory selection are the inputs to one validated dispatch. */
export function useConversationTaskReview({
  client,
  selected,
  selectedRef,
  projectId,
  working,
  setWorking,
  setError,
  setNotice,
  reloadConversation,
  memoryEnabled,
  selectedMemoryPins,
  memoryFacts,
  maxSelectedMemoryFacts,
  setSelectedMemoryPins,
}: Options) {
  const [briefMessageId, setBriefMessageId] = useState("");
  const [briefDraft, setBriefDraft] = useState<TaskBrief | null>(null);
  const [briefPreview, setBriefPreview] = useState<{
    response: TaskBriefPreview;
    memorySelectionEnabled: boolean;
  } | null>(null);
  const [briefQuestion, setBriefQuestion] = useState("");

  useEffect(() => {
    setBriefMessageId("");
    setBriefDraft(null);
    setBriefPreview(null);
    setBriefQuestion("");
  }, [selected, projectId]);

  async function proposeBrief(item: ConversationMessageRecord) {
    if (!selected || working) return;
    if (briefMessageId === item.id) {
      setBriefMessageId("");
      setBriefDraft(null);
      setBriefPreview(null);
      setBriefQuestion("");
      return;
    }
    setBriefMessageId(item.id);
    setBriefPreview(null);
    setBriefQuestion("");
    setBriefDraft(null);
    setWorking(true);
    setError("");
    try {
      const suggestion = await client.proposeConversationTaskBrief(
        selected,
        item.id,
        item.sequence,
        projectId,
      );
      if (selectedRef.current !== selected) return;
      if (suggestion.state === "needs_input") {
        setBriefQuestion(
          suggestion.question ?? "Please clarify the requested task.",
        );
      } else {
        setBriefDraft(suggestion.brief);
        // Proposals never bind explicit memory selection, even if it is empty.
        setBriefPreview({
          response: suggestion,
          memorySelectionEnabled: false,
        });
      }
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Task brief proposal failed.",
      );
      // Allow a manual review when the proposal provider is offline.
      setBriefDraft({
        objective: item.text.slice(0, 4000),
        deliverables: ["Requested task output"],
        constraints: [],
        source_ids: item.selected_sources.map((source) =>
          String(source.resource_id),
        ),
        relevant_message_ids: [item.id],
        output_language: "auto",
      });
    } finally {
      setWorking(false);
    }
  }

  function editBrief(patch: Partial<TaskBrief>) {
    setBriefDraft((current) => (current ? { ...current, ...patch } : null));
    setBriefPreview(null);
  }

  async function previewBrief(item: ConversationMessageRecord) {
    if (!selected || !briefDraft || working || !memorySelectionValid) return;
    setWorking(true);
    setError("");
    try {
      const preview = await client.previewConversationTaskBrief(
        selected,
        item.id,
        item.sequence,
        briefDraft,
        projectId,
        explicitMemory ? taskPins : undefined,
      );
      if (selectedRef.current === selected)
        setBriefPreview({
          response: preview,
          memorySelectionEnabled: explicitMemory,
        });
    } catch (cause) {
      setBriefPreview(null);
      setError(
        cause instanceof Error
          ? cause.message
          : "Task brief could not be validated.",
      );
    } finally {
      setWorking(false);
    }
  }

  // Pending or failed capability discovery must never opt into legacy implicit memory.
  const explicitMemory = memoryEnabled !== false;
  const taskPins = memoryEnabled === true ? selectedMemoryPins : [];
  const memorySelectionValid =
    memoryEnabled !== true ||
    memorySelectionCurrent(taskPins, memoryFacts, maxSelectedMemoryFacts);
  const reviewedDigest = memorySelectionValid
    ? reviewedMemoryDigest(
        briefPreview?.response ?? null,
        briefPreview?.memorySelectionEnabled ?? false,
        explicitMemory,
        taskPins,
      )
    : null;

  async function dispatch(item: ConversationMessageRecord) {
    if (
      !selected ||
      working ||
      !briefDraft ||
      !reviewedDigest ||
      briefMessageId !== item.id
    )
      return;
    setWorking(true);
    setError("");
    setNotice("");
    try {
      await client.dispatchConversationMessage(
        selected,
        item.id,
        item.sequence,
        projectId,
        explicitMemory ? taskPins : undefined,
        briefDraft,
        reviewedDigest,
      );
      setBriefMessageId("");
      setBriefDraft(null);
      setBriefPreview(null);
      setSelectedMemoryPins([]);
      await reloadConversation(selected);
      setNotice(
        "Reviewed task started. Follow progress below or open Agent activity.",
      );
    } catch (cause) {
      setBriefPreview(null);
      setError(
        cause instanceof Error
          ? cause.message
          : "Agent admission was not accepted.",
      );
    } finally {
      setWorking(false);
    }
  }

  return {
    briefMessageId,
    briefDraft,
    briefQuestion,
    reviewedDigest,
    memorySelectionValid,
    proposeBrief,
    editBrief,
    previewBrief,
    dispatch,
    invalidateBriefPreview: () => setBriefPreview(null),
  };
}
