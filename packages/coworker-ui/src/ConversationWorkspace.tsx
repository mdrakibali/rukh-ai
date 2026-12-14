import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import type { CoworkerClient, CoworkerView } from "@rukh/coworker-client";
import {
  WorkspaceError,
  type ConversationRecord,
  type ConversationMessageRecord,
  type ConversationActivityRecord,
  type WorkspaceManifest,
  type MemoryFact,
  type MemoryPin,
  type ProjectDetail,
} from "@rukh/coworker-client";
import ConversationReply from "./ConversationReply";
import ConversationRunStatus from "./ConversationRunStatus";
import NavigationIcon from "./WorkspaceNavigationIcon";
import CoworkerWelcome from "./CoworkerWelcome";
import {
  buildConversationJson,
  buildConversationMarkdown,
  conversationExportFilename,
} from "./conversationExport";
import { useConversationHistory } from "./features/conversations/useConversationHistory";
import { useConversationTaskReview } from "./features/conversations/useConversationTaskReview";
import { useConversationPanels } from "./features/conversations/useConversationPanels";
import { useConversationReply } from "./features/conversations/useConversationReply";
import {
  chatSupportsSource,
  sourceLabel,
} from "./features/conversations/conversationSources";
import { ConversationHistoryPanel } from "./features/conversations/ConversationHistoryPanel";
import { ConversationContextPanel } from "./features/conversations/ConversationContextPanel";
import { ConversationComposer } from "./features/conversations/ConversationComposer";
import {
  ConversationTaskBrief,
  ConversationTaskMemoryPreview,
} from "./features/conversations/ConversationTaskReview";
import { memorySelectionLimit } from "./taskMemoryReview";
import { getInitialConversationId } from "./navigation.mjs";
import { Button } from "@rukh/design-system";
import {
  cwErrorClass,
  cwMutedClass,
  cwNoticeClass,
  cwTextareaClass,
  cwTextBtnClass,
} from "./uiClasses";
/** CW-07: messages are not run authorizations; explicit dispatch is a separate click. */
export default function ConversationWorkspace({
  client,
  openAgent,
  initialDraft = "",
  onInitialDraftChange,
  onNavigate,
  email,
  signOut,
  startEmpty = false,
}: {
  startEmpty?: boolean;
  email?: string;
  signOut?: () => void;
  client: CoworkerClient;
  openAgent: (runId: string) => void;
  initialDraft?: string;
  onInitialDraftChange?: (draft: string) => void;
  onNavigate?: (view: CoworkerView) => void;
}) {
  const projectId =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("project")
      : null;
  const projectNewChat = useRef(
    Boolean(
      projectId &&
      !getInitialConversationId(
        typeof window !== "undefined" ? window.location.search : "",
      ),
    ),
  );
  const [conversations, setConversations] = useState<ConversationRecord[]>([]);
  const [projectContext, setProjectContext] = useState<ProjectDetail | null>(
    null,
  );
  const [projectContextLoading, setProjectContextLoading] = useState(
    Boolean(projectId),
  );
  const [projectContextError, setProjectContextError] = useState("");
  const [selected, setSelected] = useState(() =>
    startEmpty
      ? ""
      : typeof window !== "undefined"
        ? (getInitialConversationId(window.location.search) ?? "")
        : "",
  );
  const [manifest, setManifest] = useState<WorkspaceManifest | null>(null);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [editingTitle, setEditingTitle] = useState(false);
  const [renameDraft, setRenameDraft] = useState("");
  const [uploadingSource, setUploadingSource] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [manifestError, setManifestError] = useState("");
  const [memoryFacts, setMemoryFacts] = useState<MemoryFact[]>([]);
  const [selectedMemoryPins, setSelectedMemoryPins] = useState<MemoryPin[]>([]);
  const [memoryEnabled, setMemoryEnabled] = useState<boolean | null>(null);
  const [maxSelectedMemoryFacts, setMaxSelectedMemoryFacts] = useState(
    memorySelectionLimit(),
  );
  const [memoryError, setMemoryError] = useState("");
  const [editingMemory, setEditingMemory] = useState("");
  const [memoryDraft, setMemoryDraft] = useState("");
  const [dictating, setDictating] = useState(false);
  const [listRevision, setListRevision] = useState(0);
  const [listReady, setListReady] = useState(false);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);
  const messageListRef = useRef<HTMLOListElement | null>(null);
  const followLatest = useRef(true);
  const firstMessage = useRef<{
    fingerprint: string;
    key: string;
    conversation: ConversationRecord | null;
  } | null>(null);
  const [title, setTitle] = useState("");
  const [draft, setDraft] = useState(initialDraft);
  const [working, setWorking] = useState(false);
  const [steeringMessageId, setSteeringMessageId] = useState("");
  const [steeringDraft, setSteeringDraft] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [disabled, setDisabled] = useState(false);
  const createKey = useRef<{ fingerprint: string; key: string } | null>(null);
  const messageKey = useRef<{ fingerprint: string; key: string } | null>(null);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const { messages, activity, clearHistory, updateReply, reloadConversation } =
    useConversationHistory({
      client,
      selected,
      selectedRef,
      followLatest,
      setConversations,
      setError,
    });
  const {
    briefMessageId,
    briefDraft,
    briefQuestion,
    reviewedDigest,
    memorySelectionValid,
    proposeBrief,
    editBrief,
    previewBrief,
    dispatch,
    invalidateBriefPreview,
  } = useConversationTaskReview({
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
  });
  const {
    mobilePanel,
    contextOpen,
    mobilePanelCloseRef,
    conversationPanelRef,
    contextPanelRef,
    openMobilePanel,
    closeMobilePanel,
    toggleContext,
  } = useConversationPanels();
  const {
    chatAvailable,
    groundedAvailable,
    chatMode,
    setChatMode,
    replyingId,
    replyErrors,
    askForReply,
    stopReply,
  } = useConversationReply({
    client,
    selected,
    selectedRef,
    projectId,
    onStart: () => {
      followLatest.current = true;
    },
    onReply: updateReply,
  });
  useEffect(() => {
    const controller = new AbortController();
    setListReady(false);
    setError("");
    client
      .conversations(controller.signal)
      .then(({ items }) => {
        if (controller.signal.aborted) return;
        setDisabled(false);
        setListReady(true);
        setConversations(items);
        setSelected((current) =>
          items.some((item) => item.id === current)
            ? current
            : startEmpty || projectId || projectNewChat.current
              ? ""
              : (items[0]?.id ?? ""),
        );
      })
      .catch((cause) => {
        if (controller.signal.aborted) return;
        setDisabled(
          cause instanceof WorkspaceError &&
            [403, 404, 409].includes(cause.status),
        );
        setError(
          cause instanceof Error
            ? cause.message
            : "Could not load conversations.",
        );
      });
    return () => controller.abort();
  }, [client, listRevision]);

  useEffect(() => {
    if (!projectId) {
      setProjectContext(null);
      setProjectContextLoading(false);
      setProjectContextError("");
      return;
    }
    const controller = new AbortController();
    setProjectContext(null);
    setProjectContextLoading(true);
    setProjectContextError("");
    client
      .project(projectId, controller.signal)
      .then((detail) => {
        if (!controller.signal.aborted) setProjectContext(detail);
      })
      .catch((cause) => {
        if (!controller.signal.aborted) {
          setProjectContextError(
            cause instanceof Error
              ? cause.message
              : "This project is unavailable.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setProjectContextLoading(false);
      });
    return () => controller.abort();
  }, [client, projectId]);

  useEffect(() => {
    if (!projectId || !projectContext || !selected) return;
    const linked = projectContext.resources.some(
      (item) =>
        item.resource_type === "conversation" && item.resource_id === selected,
    );
    if (linked) return;
    selectedRef.current = "";
    setSelected("");
    clearHistory();
    setError("This conversation is not linked to the selected project.");
  }, [projectId, projectContext, selected]);

  useEffect(() => {
    const controller = new AbortController();
    client
      .workspaceManifest(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setManifest(result);
          setManifestError("");
        }
      })
      .catch((cause) => {
        if (!controller.signal.aborted)
          setManifestError(
            cause instanceof Error
              ? cause.message
              : "Workspace sources are unavailable.",
          );
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    const controller = new AbortController();
    setMemoryEnabled(null);
    setMemoryFacts([]);
    setSelectedMemoryPins([]);
    setMemoryError("");
    client
      .memory(controller.signal)
      .then((reply) => {
        if (!controller.signal.aborted) {
          setMemoryEnabled(reply.enabled);
          setMemoryFacts(reply.enabled ? reply.facts : []);
          setMaxSelectedMemoryFacts(
            memorySelectionLimit(reply.max_selected_facts),
          );
          setSelectedMemoryPins((current) =>
            current.filter(
              (pin) =>
                reply.enabled &&
                reply.facts.some(
                  (fact) =>
                    fact.id === pin.fact_id &&
                    fact.version === pin.expected_version &&
                    fact.active,
                ),
            ),
          );
        }
      })
      .catch((cause) => {
        if (!controller.signal.aborted)
          setMemoryError(
            cause instanceof Error
              ? cause.message
              : "Memory review is unavailable.",
          );
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    setEditingTitle(false);
    setRenameDraft("");
  }, [selected]);

  const lastReply = messages[messages.length - 1]?.assistant_reply;
  useEffect(() => {
    const list = messageListRef.current;
    if (list && followLatest.current) list.scrollTop = list.scrollHeight;
  }, [messages.length, lastReply?.state, lastReply?.text, replyingId]);

  async function refreshMemory() {
    const reply = await client.memory();
    setMemoryEnabled(reply.enabled);
    setMemoryFacts(reply.enabled ? reply.facts : []);
    setMaxSelectedMemoryFacts(memorySelectionLimit(reply.max_selected_facts));
    // A corrected or deleted version cannot remain silently selected.
    setSelectedMemoryPins((current) =>
      current.filter(
        (pin) =>
          reply.enabled &&
          reply.facts.some(
            (fact) =>
              fact.id === pin.fact_id &&
              fact.version === pin.expected_version &&
              fact.active,
          ),
      ),
    );
  }

  async function saveMemory(fact: MemoryFact) {
    if (working || !memoryDraft.trim()) return;
    setWorking(true);
    setMemoryError("");
    try {
      await client.updateMemoryFact(
        fact.id,
        memoryDraft.trim(),
        fact.language,
        fact.version,
        fact.expires_at ?? null,
      );
      await refreshMemory();
      setEditingMemory("");
      setMemoryDraft("");
      setNotice("Memory updated with version check.");
    } catch (cause) {
      setMemoryError(
        cause instanceof Error ? cause.message : "Memory update failed.",
      );
      await refreshMemory().catch(() => undefined);
    } finally {
      setWorking(false);
    }
  }

  async function removeMemory(fact: MemoryFact) {
    if (working || !window.confirm("Delete this saved memory fact?")) return;
    setWorking(true);
    setMemoryError("");
    try {
      await client.deleteMemoryFact(fact.id);
      await refreshMemory();
      setEditingMemory("");
      setMemoryDraft("");
      setNotice("Selected memory fact deleted.");
    } catch (cause) {
      setMemoryError(
        cause instanceof Error ? cause.message : "Memory deletion failed.",
      );
    } finally {
      setWorking(false);
    }
  }

  async function linkProjectConversation(conversationId: string) {
    if (!projectId) return;
    const project = await client.project(projectId);
    const linked = await client.linkProjectResource(
      project.id,
      "conversation",
      conversationId,
      project.revision,
    );
    setProjectContext(linked);
  }

  async function create(event: FormEvent) {
    event.preventDefault();
    if (!listReady || disabled || working || !title.trim()) return;
    setWorking(true);
    setError("");
    setNotice("");
    try {
      const normalizedTitle = title.trim();
      if (createKey.current?.fingerprint !== normalizedTitle)
        createKey.current = {
          fingerprint: normalizedTitle,
          key: crypto.randomUUID(),
        };
      const record = await client.createConversation(
        normalizedTitle,
        createKey.current.key,
      );
      await linkProjectConversation(record.id);
      const response = await client.conversations();
      setConversations(response.items);
      setSelected(record.id);
      firstMessage.current = null;
      closeMobilePanel();
      setTitle("");
      setEditingTitle(false);
      setRenameDraft("");
      createKey.current = null;
      setNotice("Private conversation created.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Conversation creation failed.",
      );
    } finally {
      setWorking(false);
    }
  }

  function startNew() {
    if (working) return;
    setSelected("");
    setDraft("");
    onInitialDraftChange?.("");
    setSelectedSources([]);
    setSelectedMemoryPins([]);
    setError("");
    setNotice("");
    setEditingTitle(false);
    setRenameDraft("");
    closeMobilePanel();
    messageKey.current = null;
    firstMessage.current = null;
    composerRef.current?.focus();
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    if (!listReady || disabled || working || dictating || !draft.trim()) return;
    setWorking(true);
    setError("");
    setNotice("");
    try {
      const text = draft.trim();
      const sources = [...selectedSources];
      let conversationId = selected;
      if (!conversationId) {
        const fingerprint = JSON.stringify({ text, sources });
        if (firstMessage.current?.fingerprint !== fingerprint)
          firstMessage.current = {
            fingerprint,
            key: crypto.randomUUID(),
            conversation: null,
          };
        const pending = firstMessage.current;
        if (!pending.conversation) {
          const record = await client.createConversation(
            Array.from(text).slice(0, 80).join(""),
            pending.key,
          );
          pending.conversation = record;
        }
        conversationId = pending.conversation.id;
      }
      if (!selected) await linkProjectConversation(conversationId);
      const fingerprint = JSON.stringify({
        conversation: conversationId,
        text,
        sources,
      });
      if (messageKey.current?.fingerprint !== fingerprint)
        messageKey.current = { fingerprint, key: crypto.randomUUID() };
      const savedMessage = await client.appendConversationMessage(
        conversationId,
        text,
        messageKey.current.key,
        sources,
      );
      // Admission succeeded. Keep this thread reachable even if a subsequent read fails.
      if (!selected) {
        const created = firstMessage.current!.conversation!;
        setConversations((current) =>
          current.some((item) => item.id === conversationId)
            ? current
            : [created, ...current],
        );
        selectedRef.current = conversationId;
        setSelected(conversationId);
      }
      firstMessage.current = null;
      setDraft("");
      onInitialDraftChange?.("");
      setSelectedSources([]);
      messageKey.current = null;
      const currentManifest = await client
        .workspaceManifest()
        .catch(() => null);
      if (currentManifest) setManifest(currentManifest);
      await reloadConversation(conversationId);
      if (
        chatMode &&
        (sources.length === 0 ||
          (groundedAvailable &&
            sources.every((resource_id) =>
              chatSupportsSource({ resource_id }, manifest),
            )))
      ) {
        setNotice("");
        await askForReply(savedMessage);
      } else
        setNotice(
          sources.length
            ? "Message saved with attachments. Ask Rukh can read supported PDF, TXT, DOCX, CSV, XLSX and PPTX files; for other files use Start task."
            : "Message saved. Choose Start task when you are ready.",
        );
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Message could not be saved.",
      );
    } finally {
      setWorking(false);
    }
  }

  async function cancel(
    item: ConversationMessageRecord,
    run: ConversationActivityRecord,
  ) {
    if (!selected || !selectedConversation || working) return;
    setWorking(true);
    setError("");
    setNotice("");
    try {
      await client.cancelConversationAgent(
        selected,
        item.id,
        selectedConversation.message_sequence,
        run.event_sequence,
      );
      await reloadConversation(selected);
      setNotice(
        "Agent cancellation recorded. Continue with a new reviewed message.",
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Agent cancellation was not accepted.",
      );
    } finally {
      setWorking(false);
    }
  }

  async function steer(
    item: ConversationMessageRecord,
    run: ConversationActivityRecord,
  ) {
    if (!selected || !selectedConversation || working || !steeringDraft.trim())
      return;
    setWorking(true);
    setError("");
    setNotice("");
    try {
      await client.steerConversationAgent(
        selected,
        item.id,
        selectedConversation.message_sequence,
        run.steering_revision,
        steeringDraft.trim(),
      );
      setSteeringMessageId("");
      setSteeringDraft("");
      await reloadConversation(selected);
      setNotice(
        "Instruction added. Rukh will apply it at the next planning checkpoint.",
      );
    } catch (cause) {
      await reloadConversation(selected).catch(() => undefined);
      setError(
        cause instanceof Error
          ? cause.message
          : "Agent steering was not accepted.",
      );
    } finally {
      setWorking(false);
    }
  }

  async function remove() {
    if (
      !selected ||
      working ||
      !window.confirm("Delete and redact this conversation?")
    )
      return;
    setWorking(true);
    setError("");
    try {
      await client.deleteConversation(selected);
      const response = await client.conversations();
      setConversations(response.items);
      setSelected(response.items[0]?.id ?? "");
      setEditingTitle(false);
      setRenameDraft("");
      setNotice("Conversation deleted.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Deletion failed.");
    } finally {
      setWorking(false);
    }
  }

  const projectConversationIds =
    projectId && projectContext
      ? new Set(
          projectContext.resources
            .filter((item) => item.resource_type === "conversation")
            .map((item) => item.resource_id),
        )
      : null;
  const visibleConversations = projectId
    ? conversations.filter((item) => projectConversationIds?.has(item.id))
    : conversations;
  const hasGeneratingReply = messages.some(
    (item) => item.assistant_reply?.state === "generating",
  );
  const replyDisabled =
    working ||
    uploadingSource ||
    Boolean(replyingId) ||
    disabled ||
    !listReady ||
    projectContextLoading ||
    Boolean(projectContextError);
  const composerDisabled = replyDisabled || hasGeneratingReply;
  // Load the newest result eagerly; older histories may contain thousands of runs.
  const latestRunMessageId = [...messages]
    .reverse()
    .find((item) =>
      item.resource_links.some((link) => link.resource_type === "agent_run"),
    )?.id;
  const statusByMessage = new Map(
    activity.map((item) => [item.message_id, item]),
  );
  const selectedConversation = visibleConversations.find(
    (item) => item.id === selected,
  );

  function beginRename() {
    if (!selectedConversation || working) return;
    setRenameDraft(selectedConversation.title);
    setEditingTitle(true);
    setError("");
    setNotice("");
  }

  function cancelRename() {
    setEditingTitle(false);
    setRenameDraft("");
  }

  async function saveConversationTitle(event: FormEvent) {
    event.preventDefault();
    if (!selectedConversation || working || !renameDraft.trim()) return;
    setWorking(true);
    setError("");
    setNotice("");
    try {
      const updated = await client.renameConversation(
        selectedConversation.id,
        renameDraft.trim(),
        selectedConversation.updated_at,
      );
      setConversations((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
      setEditingTitle(false);
      setRenameDraft("");
      setNotice("Conversation renamed.");
    } catch (cause) {
      if (cause instanceof WorkspaceError && cause.status === 409) {
        const latest = await client.conversations().catch(() => null);
        if (latest) setConversations(latest.items);
        setEditingTitle(false);
        setRenameDraft("");
        setError(
          "This conversation changed in another tab. Its latest version has been reloaded; review it before renaming again.",
        );
      } else {
        setError(
          cause instanceof Error
            ? cause.message
            : "Conversation rename failed.",
        );
      }
    } finally {
      setWorking(false);
    }
  }

  async function uploadSource(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setUploadingSource(true);
    setUploadError("");
    try {
      const uploaded = await client.upload(file);
      const refreshed = await client.workspaceManifest();
      setManifest(refreshed);
      const source = refreshed.documents.find(
        (item) => item.document_id === uploaded.id && item.available,
      );
      if (!source) {
        setNotice(
          "Uploaded " +
            uploaded.filename +
            ". It is not available as a source yet; refresh the context panel and try again.",
        );
        return;
      }
      if (
        selectedSources.includes(source.version_id) ||
        selectedSources.length < 5
      ) {
        setSelectedSources((current) =>
          current.includes(source.version_id)
            ? current
            : current.length < 5
              ? [...current, source.version_id]
              : current,
        );
        setNotice(
          "Uploaded " +
            uploaded.filename +
            ". Ask Rukh can answer questions from supported files. Start task is separate for Agent actions.",
        );
      } else {
        setNotice(
          "Uploaded " +
            uploaded.filename +
            ". Remove a selected source before attaching another; the limit is five.",
        );
      }
    } catch (cause) {
      setUploadError(
        cause instanceof Error ? cause.message : "File upload failed.",
      );
    } finally {
      setUploadingSource(false);
      input.value = "";
    }
  }

  function toggleSource(resourceId: string, checked: boolean) {
    setSelectedSources((current) =>
      checked
        ? current.includes(resourceId)
          ? current
          : current.length < 5
            ? [...current, resourceId]
            : current
        : current.filter((id) => id !== resourceId),
    );
  }

  function selectConversation(id: string) {
    setSelected(id);
    setDraft("");
    onInitialDraftChange?.("");
    setSelectedSources([]);
    setSelectedMemoryPins([]);
    setEditingTitle(false);
    setRenameDraft("");
    messageKey.current = null;
    closeMobilePanel();
    firstMessage.current = null;
  }

  function toggleMemory(fact: MemoryFact, checked: boolean) {
    invalidateBriefPreview();
    setSelectedMemoryPins((current) => {
      if (!checked) return current.filter((pin) => pin.fact_id !== fact.id);
      const others = current.filter((pin) => pin.fact_id !== fact.id);
      if (!fact.active || others.length >= maxSelectedMemoryFacts)
        return current;
      return [...others, { fact_id: fact.id, expected_version: fact.version }];
    });
  }

  function downloadConversation(format: "markdown" | "json") {
    if (!selectedConversation) return;
    const exportedAt = new Date().toISOString();
    const body =
      format === "markdown"
        ? buildConversationMarkdown(
            selectedConversation,
            messages,
            (source) => sourceLabel(source, manifest),
            exportedAt,
          )
        : buildConversationJson(selectedConversation, messages, exportedAt);
    const extension = format === "markdown" ? "md" : "json";
    const mime =
      format === "markdown"
        ? "text/markdown;charset=utf-8"
        : "application/json;charset=utf-8";
    const url = URL.createObjectURL(new Blob([body], { type: mime }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = conversationExportFilename(
      selectedConversation.title,
      extension,
    );
    anchor.style.display = "none";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section
      className={
        "rukh-conversation-workspace min-h-0 gap-0 grid h-full w-full overflow-hidden bg-background max-[900px]:flex max-[900px]:flex-col " +
        (contextOpen
          ? "rukh-context-open grid-cols-[248px_minmax(0,1fr)_300px] max-[900px]:grid-cols-1"
          : "grid-cols-[248px_minmax(0,1fr)] max-[900px]:grid-cols-1")
      }
      aria-label="Coworker workspace"
    >
      <div
        className="rukh-mobile-workspace-tools gap-2 px-3 py-2 max-[900px]:top-0 hidden min-h-[64px] flex-none items-center border-b border-border bg-background max-[900px]:sticky max-[900px]:z-20 max-[900px]:flex"
        aria-label="Workspace panels"
        aria-hidden={mobilePanel !== null ? true : undefined}
      >
        <Button
          type="button"
          className="px-2 py-2 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-[7px] border-0 bg-transparent text-[13px] text-foreground [&_svg]:size-[18px]"
          aria-label="Open navigation"
          aria-controls="rukh-conversation-list"
          aria-expanded={mobilePanel === "conversations"}
          onClick={(event) =>
            openMobilePanel("conversations", event.currentTarget)
          }
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M3 4.5h14M3 9.9h14M3 15.3h9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <strong>Coworker</strong>
        </Button>
        <Button
          type="button"
          className="px-2 py-2 ml-auto inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-[7px] border-0 bg-transparent text-[13px] text-muted-foreground [&_svg]:size-[18px]"
          aria-label="Open workspace context"
          aria-controls="rukh-context-panel"
          aria-expanded={mobilePanel === "context"}
          onClick={(event) => openMobilePanel("context", event.currentTarget)}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M4 5h12M4 10h8M4 15h10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle
              cx="15"
              cy="10"
              r="2"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          <span className="sr-only">Activity &amp; context</span>
        </Button>
      </div>
      <ConversationHistoryPanel
        panelRef={conversationPanelRef}
        closeRef={mobilePanelCloseRef}
        mobilePanel={mobilePanel}
        closeMobilePanel={closeMobilePanel}
        visibleConversations={visibleConversations}
        projectId={projectId}
        selected={selected}
        composerDisabled={composerDisabled}
        title={title}
        setTitle={setTitle}
        startNew={startNew}
        create={create}
        selectConversation={selectConversation}
        onNavigate={(view) => {
          onNavigate?.(view);
          closeMobilePanel();
        }}
        disabled={disabled}
        working={working}
        error={error}
        email={email}
        signOut={signOut}
      />

      <section
        aria-hidden={mobilePanel !== null ? true : undefined}
        className="min-h-0 min-w-0 pb-6 flex h-full w-full flex-col overflow-hidden bg-background max-[900px]:h-auto max-[900px]:flex-1 max-[900px]:pb-[calc(12px+env(safe-area-inset-bottom))]"
        aria-label="Conversation"
      >
        <header
          className={
            "gap-3 px-8 py-4 max-[900px]:min-h-0 max-[900px]:px-4 max-[900px]:py-1.5 flex min-h-[83px] flex-none flex-wrap items-start justify-between border-b border-border bg-background " +
            (!selectedConversation ? "max-[900px]:hidden" : "")
          }
        >
          {editingTitle && selectedConversation ? (
            <form
              className="min-w-0 gap-2 flex flex-[1_1_280px] flex-wrap items-center max-[720px]:w-full"
              aria-label="Rename conversation form"
              onSubmit={saveConversationTitle}
            >
              <label className="sr-only" htmlFor="cw-conversation-rename">
                Conversation title
              </label>
              <input
                id="cw-conversation-rename"
                className="min-w-0 px-3 py-2.5 min-h-[44px] flex-[1_1_180px] rounded-[10px] border border-border bg-surface-raised text-[13px] text-foreground max-[900px]:text-[16px] max-[720px]:basis-full"
                aria-label="Conversation title"
                value={renameDraft}
                maxLength={160}
                disabled={working}
                autoFocus
                onChange={(event) => setRenameDraft(event.target.value)}
              />
              <div className="gap-1.5 flex flex-wrap">
                <Button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-full border border-primary bg-primary px-[13px] text-[12px] text-primary-foreground disabled:opacity-55"
                  aria-label="Save conversation name"
                  disabled={working || !renameDraft.trim()}
                >
                  Save
                </Button>
                <Button
                  type="button"
                  className="min-h-[44px] cursor-pointer rounded-full border border-border bg-card px-[13px] text-[12px] text-foreground disabled:opacity-55"
                  aria-label="Cancel conversation rename"
                  disabled={working}
                  onClick={cancelRename}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="min-w-0 flex-[1_1_220px] max-[900px]:hidden">
              <h2 className="m-0 tracking-normal max-w-full text-[15px] break-words text-foreground">
                {selectedConversation?.title ?? "Coworker"}
              </h2>
            </div>
          )}
          <div className="gap-2 max-[720px]:gap-1 flex flex-wrap items-center justify-end max-[720px]:justify-start [&_button]:min-h-[44px]">
            <Button
              type="button"
              className={`${cwTextBtnClass} hidden`}
              aria-label="New conversation"
              disabled={composerDisabled}
              onClick={startNew}
            >
              + New chat
            </Button>
            {selectedConversation && !editingTitle && (
              <Button
                type="button"
                className={cwTextBtnClass}
                aria-label="Rename conversation"
                onClick={beginRename}
                disabled={working}
              >
                Rename
              </Button>
            )}
            {selectedConversation && (
              <details className="relative">
                <summary
                  className="inline-flex min-h-[44px] cursor-pointer list-none items-center justify-center rounded-full border border-border bg-card px-[13px] text-[12px] text-foreground [&::-webkit-details-marker]:hidden"
                  aria-label="Export conversation"
                >
                  Export
                </summary>
                <div className="right-0 p-1.5 max-[720px]:left-0 absolute top-[calc(100%+6px)] z-40 grid min-w-[176px] gap-[3px] rounded-xl border border-border bg-surface-raised shadow-md max-[720px]:right-auto">
                  <Button
                    type="button"
                    className="px-2.5 py-2 min-h-[40px] cursor-pointer rounded-lg border-0 bg-transparent text-left text-[12px] text-foreground hover:bg-primary-soft"
                    onClick={() => downloadConversation("markdown")}
                  >
                    Markdown (.md)
                  </Button>
                  <Button
                    type="button"
                    className="px-2.5 py-2 min-h-[40px] cursor-pointer rounded-lg border-0 bg-transparent text-left text-[12px] text-foreground hover:bg-primary-soft"
                    onClick={() => downloadConversation("json")}
                  >
                    JSON (.json)
                  </Button>
                </div>
              </details>
            )}
            <Button
              type="button"
              className={`${cwTextBtnClass} px-3 py-2 rounded-[10px] border border-border bg-card text-[12px] text-foreground max-[900px]:hidden`}
              aria-label="Activity and context"
              aria-expanded={contextOpen || mobilePanel === "context"}
              onClick={toggleContext}
            >
              Activity &amp; context
            </Button>
            {selectedConversation && (
              <Button
                type="button"
                className={cwTextBtnClass}
                onClick={() => {
                  void remove();
                }}
                disabled={working}
              >
                Delete conversation
              </Button>
            )}
          </div>
        </header>
        {projectId && (
          <section
            className="mx-8 mb-3.5 mt-2 gap-3 px-3.5 py-3 max-[720px]:mx-4 flex items-start rounded-[13px] border border-border bg-card max-[720px]:flex-wrap"
            aria-label="Project context"
            aria-busy={projectContextLoading}
          >
            <span className="grid size-[34px] shrink-0 place-items-center rounded-[9px] bg-muted text-primary [&_svg]:size-[18px]">
              <NavigationIcon name="folder" />
            </span>
            <div className="min-w-0 gap-1 grid flex-1 max-[720px]:basis-[calc(100%-48px)]">
              <span className="font-bold text-[9px] tracking-[0.09em] text-muted-foreground">
                PROJECT CHAT
              </span>
              <strong className="font-semibold text-[13px] break-words text-foreground">
                {projectContext?.name ??
                  (projectContextLoading
                    ? "Loading project…"
                    : "Project unavailable")}
              </strong>
              {projectContext?.description && (
                <p className="mt-0.5 mb-0 text-[11px] leading-[1.5] break-words whitespace-pre-wrap text-foreground">
                  {projectContext.description}
                </p>
              )}
              <small className="text-[10px] leading-[1.5] text-muted-foreground">
                {projectContext?.description
                  ? "Saved project instructions are applied to Rukh’s replies."
                  : "No custom instructions saved. Edit this project to guide Rukh’s replies."}{" "}
                Linked files are not read automatically; select a supported file
                to Ask Rukh, or choose Start task for Agent work.
              </small>
              {projectContextError && (
                <span className={cwErrorClass} role="alert">
                  {projectContextError}
                </span>
              )}
            </div>
            <Button
              type="button"
              className={`${cwTextBtnClass} shrink-0 self-center whitespace-nowrap max-[720px]:ml-[46px]`}
              onClick={() => onNavigate?.("projects")}
            >
              All projects
            </Button>
          </section>
        )}
        {error && (
          <div className="mx-6 mt-2.5">
            <p className={cwErrorClass} role="alert">
              {error}
            </p>
            {!listReady && (
              <Button
                type="button"
                className={cwTextBtnClass}
                aria-label="Retry conversations"
                onClick={() => setListRevision((value) => value + 1)}
              >
                Retry loading conversations
              </Button>
            )}
          </div>
        )}
        {notice && (
          <p className={`${cwNoticeClass} mx-6 mt-2.5`} role="status">
            {notice}
          </p>
        )}
        {disabled && (
          <p className={`${cwMutedClass} mx-6 mt-2.5`} role="status">
            Conversations are not enabled for this workspace. Contact your
            workspace administrator.
          </p>
        )}
        {messages.length === 0 ? (
          <CoworkerWelcome
            disabled={composerDisabled}
            onChoose={(prompt) => {
              setDraft(prompt);
              onInitialDraftChange?.(prompt);
              composerRef.current?.focus();
            }}
          />
        ) : (
          <ol
            ref={messageListRef}
            className="rukh-message-list my-0 min-h-0 gap-3 pb-5 mx-auto grid w-[min(calc(100%-64px),970px)] flex-1 [scrollbar-width:thin] list-none content-start overflow-y-auto overscroll-contain px-[3px] pt-[18px] max-[900px]:w-[calc(100%-32px)]"
            aria-label="Conversation messages"
            onScroll={(event) => {
              const list = event.currentTarget;
              followLatest.current =
                list.scrollHeight - list.scrollTop - list.clientHeight < 96;
            }}
          >
            {messages.map((item) => {
              const run = statusByMessage.get(item.id);
              const linked = item.resource_links.find(
                (link) => link.resource_type === "agent_run",
              );
              const activeRun =
                run &&
                ![
                  "completed",
                  "failed",
                  "cancelled",
                  "needs_input",
                  "blocked",
                ].includes(run.state);
              const canSteer = Boolean(
                activeRun &&
                run?.runtime_version === 3 &&
                ["queued", "planning", "running"].includes(run.state) &&
                !run.cancel_requested,
              );
              const canDispatch =
                !linked &&
                item.sequence === selectedConversation?.message_sequence;
              return (
                <li
                  className="p-0 w-full max-w-full border-0 bg-transparent"
                  key={item.id}
                >
                  <div className="py-3.5 max-[720px]:px-3.5 max-[720px]:py-3 ml-auto w-fit max-w-[88%] rounded-[18px_18px_5px_18px] bg-muted px-[18px] max-[720px]:max-w-[94%]">
                    <span className="mb-2 font-semibold block text-[11px] text-muted-foreground">
                      You
                    </span>
                    <p
                      className="m-0 text-[14px] leading-[1.75] break-words whitespace-pre-wrap text-foreground"
                      dir="auto"
                    >
                      {item.text}
                    </p>
                    {item.selected_sources.length > 0 && (
                      <ul
                        className="rukh-message-sources mt-2 gap-1.5 p-0 flex list-none flex-wrap"
                        aria-label="Attached sources"
                      >
                        {item.selected_sources.map((source, sourceIndex) => (
                          <li
                            className="py-1 max-w-full rounded-full border border-border bg-card px-[9px] text-[10px] break-words text-muted-foreground"
                            key={String(source.resource_id ?? sourceIndex)}
                          >
                            {sourceLabel(source, manifest)}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-[9px] grid gap-[5px] text-[9px] text-muted-foreground">
                      <small>
                        Message {item.sequence} ·{" "}
                        {new Date(item.created_at).toLocaleString()}
                      </small>
                      {run && (
                        <span
                          className="leading-[1.5] text-muted-foreground"
                          role="status"
                        >
                          Agent {run.state}: {run.detail}
                        </span>
                      )}
                    </div>
                  </div>
                  {(activeRun || canDispatch || linked || chatAvailable) && (
                    <div className="mt-[9px] flex flex-wrap justify-end gap-[7px]">
                      {chatAvailable &&
                        !item.assistant_reply &&
                        item.sequence ===
                          selectedConversation?.message_sequence && (
                          <Button
                            type="button"
                            className="min-h-[44px] cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary disabled:opacity-55"
                            disabled={
                              composerDisabled ||
                              (item.selected_sources.length > 0 &&
                                (!groundedAvailable ||
                                  !item.selected_sources.every((source) =>
                                    chatSupportsSource(source, manifest),
                                  )))
                            }
                            title={
                              item.selected_sources.length &&
                              (!groundedAvailable ||
                                !item.selected_sources.every((source) =>
                                  chatSupportsSource(source, manifest),
                                ))
                                ? "These attached sources are unavailable or unsupported for chat. Select a supported file again."
                                : undefined
                            }
                            onClick={() => {
                              void askForReply(item);
                            }}
                          >
                            Ask Rukh
                          </Button>
                        )}
                      {canSteer && (
                        <Button
                          type="button"
                          className="min-h-[44px] cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary disabled:opacity-55"
                          aria-label="Steer Agent task"
                          disabled={working}
                          onClick={() => {
                            setSteeringMessageId((current) =>
                              current === item.id ? "" : item.id,
                            );
                            setSteeringDraft("");
                          }}
                        >
                          {steeringMessageId === item.id
                            ? "Close steering"
                            : "Steer"}
                        </Button>
                      )}
                      {activeRun && run && (
                        <Button
                          type="button"
                          className="min-h-[44px] cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary disabled:opacity-55"
                          disabled={working}
                          onClick={() => {
                            void cancel(item, run);
                          }}
                        >
                          Cancel Agent work
                        </Button>
                      )}
                      {canDispatch && (
                        <Button
                          type="button"
                          className="min-h-[44px] cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary disabled:opacity-55"
                          disabled={working}
                          onClick={() => {
                            void proposeBrief(item);
                          }}
                        >
                          {briefMessageId === item.id
                            ? "Close task brief"
                            : "Start task"}
                        </Button>
                      )}
                      {linked && (
                        <Button
                          type="button"
                          className="min-h-[44px] cursor-pointer rounded-[7px] border border-border bg-card px-[9px] py-[7px] text-[10px] text-foreground hover:border-primary hover:text-primary"
                          onClick={() => openAgent(linked.resource_id)}
                        >
                          View Agent run
                        </Button>
                      )}
                    </div>
                  )}
                  {canDispatch && memoryEnabled && (
                    <ConversationTaskMemoryPreview
                      selectedMemoryPins={selectedMemoryPins}
                      memoryFacts={memoryFacts}
                      maxSelectedMemoryFacts={maxSelectedMemoryFacts}
                      memorySelectionValid={memorySelectionValid}
                    />
                  )}
                  {canDispatch && briefMessageId === item.id && (
                    <ConversationTaskBrief
                      item={item}
                      briefQuestion={briefQuestion}
                      briefDraft={briefDraft}
                      memoryEnabled={memoryEnabled}
                      reviewedDigest={reviewedDigest}
                      memorySelectionValid={memorySelectionValid}
                      messages={messages}
                      manifest={manifest}
                      working={working}
                      editBrief={editBrief}
                      onSubmit={() => {
                        if (reviewedDigest) void dispatch(item);
                        else void previewBrief(item);
                      }}
                    />
                  )}
                  {canSteer && steeringMessageId === item.id && run && (
                    <form
                      className="my-2.5 mb-3 p-3 grid gap-[9px] rounded-xl border border-border bg-card"
                      aria-label="Steer Agent form"
                      onSubmit={(event) => {
                        event.preventDefault();
                        void steer(item, run);
                      }}
                    >
                      <label
                        className="sr-only"
                        htmlFor={`cw-steer-${item.id}`}
                      >
                        Instruction for Agent
                      </label>
                      <textarea
                        id={`cw-steer-${item.id}`}
                        className={`${cwTextareaClass} min-h-[68px] bg-muted text-[12px]`}
                        aria-label="Instruction for Agent"
                        dir="auto"
                        rows={2}
                        maxLength={4000}
                        value={steeringDraft}
                        disabled={working}
                        onChange={(event) =>
                          setSteeringDraft(event.target.value)
                        }
                        placeholder="Add an instruction for the next planning checkpoint…"
                      />
                      <div className="gap-2 flex flex-wrap items-center justify-between">
                        <small className="flex-[1_1_180px] text-[10px] leading-[1.4] text-muted-foreground">
                          Applies to this Agent run only. It does not approve
                          external actions.
                        </small>
                        <Button
                          type="submit"
                          className="min-h-9 font-semibold cursor-pointer rounded-full border border-border bg-primary px-[13px] text-[11px] text-primary-foreground disabled:opacity-55"
                          disabled={working || !steeringDraft.trim()}
                        >
                          Send instruction
                        </Button>
                      </div>
                    </form>
                  )}
                  {(item.assistant_reply ||
                    replyingId === item.id ||
                    replyErrors[item.id]) && (
                    <ConversationReply
                      reply={item.assistant_reply}
                      pending={replyingId === item.id}
                      error={replyErrors[item.id]}
                      disabled={composerDisabled}
                      retryDisabled={replyDisabled}
                      retry={() => {
                        void askForReply(item);
                      }}
                    />
                  )}
                  {linked && (
                    <ConversationRunStatus
                      client={client}
                      runId={linked.resource_id}
                      eager={
                        Boolean(activeRun) || item.id === latestRunMessageId
                      }
                    />
                  )}
                </li>
              );
            })}
          </ol>
        )}
        <ConversationComposer
          composerRef={composerRef}
          draft={draft}
          composerDisabled={composerDisabled}
          dictating={dictating}
          toggleContext={toggleContext}
          selectedSources={selectedSources}
          chatAvailable={chatAvailable}
          chatMode={chatMode}
          setChatMode={setChatMode}
          groundedAvailable={groundedAvailable}
          manifest={manifest}
          selected={selected}
          setDictating={setDictating}
          replyingId={replyingId}
          working={working}
          send={send}
          onStopReply={() => {
            stopReply();
            setNotice(
              "Stopped receiving the response. A saved reply may still finish; reopen this conversation to recover it.",
            );
          }}
          onTypedDraftChange={(value) => {
            setDraft(value);
            onInitialDraftChange?.(value);
          }}
          onDictatedDraftChange={setDraft}
        />
      </section>

      <ConversationContextPanel
        panelRef={contextPanelRef}
        closeRef={mobilePanelCloseRef}
        contextOpen={contextOpen}
        mobilePanel={mobilePanel}
        closeMobilePanel={closeMobilePanel}
        working={working}
        activity={activity}
        sources={{
          manifest,
          manifestError,
          uploadSource,
          uploadingSource,
          uploadError,
          selectedSources,
          toggleSource,
        }}
        memory={{
          memoryEnabled,
          memoryFacts,
          memoryError,
          selectedMemoryPins,
          maxSelectedMemoryFacts,
          toggleMemory,
          editingMemory,
          memoryDraft,
          setMemoryDraft,
          beginMemoryEdit: (fact) => {
            setEditingMemory(fact.id);
            setMemoryDraft(fact.value);
          },
          cancelMemoryEdit: () => {
            setEditingMemory("");
            setMemoryDraft("");
          },
          saveMemory,
          removeMemory,
        }}
      />
      {mobilePanel && (
        <Button
          className="rukh-mobile-backdrop inset-0 p-0 fixed z-[70] hidden border-0 bg-scrim max-[900px]:block"
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={closeMobilePanel}
        />
      )}
    </section>
  );
}
