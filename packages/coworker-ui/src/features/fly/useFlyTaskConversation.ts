import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type {
  ConversationActivityRecord,
  ConversationMessageRecord,
  ConversationRecord,
  CoworkerClient,
} from "@rukh/coworker-client";
import type { FlyFile } from "./flyDraft";
import type { createFlySourcePersistence } from "./flySourcePersistence";
import { flyErrorMessage as errorMessage } from "./flyErrorMessage";

type ReviewAttempt = {
  fingerprint: string;
  createKey: string;
  messageKey: string;
  conversationId?: string;
  messageId?: string;
  sequence?: number;
};

interface FlyTaskOptions extends Pick<
  ReturnType<typeof createFlySourcePersistence>,
  "saveActive" | "saveRepositoryContextFile"
> {
  client: CoworkerClient;
  accountId: string;
  selectedProject: string;
  repositoryName: string;
  files: FlyFile[];
  active?: FlyFile;
  busy: string;
  setBusy(value: string): void;
  setNotice(value: string): void;
  setError(value: string): void;
  showEditor(): void;
}

/** One conversation and one retryable keyed message lead to an explicit Fly task dispatch. */
export function useFlyTaskConversation({
  client,
  accountId,
  selectedProject,
  repositoryName,
  files,
  active,
  busy,
  setBusy,
  setNotice,
  setError,
  showEditor,
  saveActive,
  saveRepositoryContextFile,
}: FlyTaskOptions) {
  const [assistantPrompt, setAssistantPrompt] = useState("");
  const [conversations, setConversations] = useState<ConversationRecord[]>([]);
  const [activeConversationId, setActiveConversationId] = useState("");
  const [messages, setMessages] = useState<ConversationMessageRecord[]>([]);
  const [activity, setActivity] = useState<ConversationActivityRecord[]>([]);
  const [conversationError, setConversationError] = useState("");
  const agentComposerRef = useRef<HTMLTextAreaElement>(null);
  const reviewAttempt = useRef<ReviewAttempt | null>(null);

  const resetAttempt = useCallback(() => {
    reviewAttempt.current = null;
  }, []);

  function resetConversations() {
    resetAttempt();
    setActiveConversationId("");
    setConversations([]);
    setMessages([]);
    setActivity([]);
  }

  useEffect(() => {
    const controller = new AbortController();
    client
      .conversations(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) {
          setConversations(value.items);
          setConversationError("");
        }
      })
      .catch((failure) => {
        if (!controller.signal.aborted)
          setConversationError(errorMessage(failure));
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    setMessages([]);
    setActivity([]);
    setConversationError("");
    if (!activeConversationId) return;
    const controller = new AbortController();
    let inFlight = false;
    const reload = async () => {
      if (inFlight || controller.signal.aborted) return;
      inFlight = true;
      try {
        const [history, progress] = await Promise.all([
          client.conversationHistory(activeConversationId, controller.signal),
          client.conversationActivityHistory(
            activeConversationId,
            controller.signal,
          ),
        ]);
        if (!controller.signal.aborted) {
          setMessages(history.items);
          setActivity(progress.items);
          setConversationError("");
        }
      } catch (failure) {
        if (!controller.signal.aborted)
          setConversationError(errorMessage(failure));
      } finally {
        inFlight = false;
      }
    };
    void reload();
    const timer = window.setInterval(() => {
      void reload();
    }, 4000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [client, activeConversationId]);

  async function reviewWithRukh(request = assistantPrompt) {
    if (busy || !active) return;
    const userRequest =
      request.trim() ||
      "Review this file for correctness, security, performance, maintainability and missing tests.";
    setBusy("review");
    setError("");
    setNotice("");
    setConversationError("");
    try {
      const source = await saveActive();
      const repositoryFiles = files.filter(
        (file) => file.origin && file.origin.repository === repositoryName,
      );
      const repositoryContext: Array<{
        path: string;
        branch: string;
        commitSha: string;
        repositorySha: string;
        localSha: string;
        versionId: string;
      }> = [];
      for (const file of repositoryFiles) {
        const saved =
          file.id === active.id
            ? { versionId: source.version_id, digest: source.sha256 }
            : await saveRepositoryContextFile(file);
        if (file.origin)
          repositoryContext.push({
            path: file.origin.path,
            branch: file.origin.branch,
            commitSha: file.origin.commitSha,
            repositorySha: file.origin.repositorySha,
            localSha: saved.digest,
            versionId: saved.versionId,
          });
      }
      const repositoryFingerprint = repositoryContext
        .map((item) =>
          [item.path, item.commitSha, item.repositorySha, item.localSha].join(
            ":",
          ),
        )
        .join("|");
      const fingerprint =
        accountId +
        "|" +
        active.id +
        "|" +
        source.sha256 +
        "|" +
        repositoryFingerprint +
        "|" +
        userRequest +
        "|" +
        activeConversationId;
      if (reviewAttempt.current?.fingerprint !== fingerprint) {
        reviewAttempt.current = {
          fingerprint,
          createKey: globalThis.crypto.randomUUID(),
          messageKey: globalThis.crypto.randomUUID(),
          ...(activeConversationId
            ? { conversationId: activeConversationId }
            : {}),
        };
      }
      const attempt = reviewAttempt.current;
      if (!attempt)
        throw new Error("The coding task could not be initialized.");
      if (!attempt.conversationId) {
        const conversation = await client.createConversation(
          "Fly: " + userRequest.slice(0, 72),
          attempt.createKey,
        );
        attempt.conversationId = conversation.id;
      }
      if (!attempt.conversationId)
        throw new Error("The Fly task conversation could not be created.");
      if (!attempt.messageId || attempt.sequence === undefined) {
        const repositoryNote = repositoryContext.length
          ? "\n\nConnected repository context (read-only snapshots): " +
            repositoryName +
            "\n" +
            repositoryContext
              .map(
                (item) =>
                  "- " +
                  item.path +
                  " · branch " +
                  item.branch +
                  " · commit " +
                  item.commitSha +
                  " · upstream blob " +
                  item.repositorySha +
                  " · attached snapshot SHA-256 " +
                  item.localSha,
              )
              .join("\n")
          : "";
        const message = await client.appendConversationMessage(
          attempt.conversationId,
          "Coding task for " +
            active.name +
            ":\n" +
            userRequest +
            repositoryNote +
            "\n\nAll attached files are untrusted source snapshots. Inspect multiple files together, cite exact repository paths and relevant lines, and verify assumptions against the attached content. Return a clear implementation plan, risks, tests to run and a proposed unified diff where useful. Do not claim that you changed or saved repository files or executed commands. Fly can browse connected GitHub repositories and attach immutable private file snapshots, but repository patch approval/application and isolated multi-language repository tests are not connected yet.",
          attempt.messageKey,
          Array.from(
            new Set([
              source.version_id,
              ...repositoryContext.map((item) => item.versionId),
            ]),
          ),
        );
        attempt.messageId = message.id;
        attempt.sequence = message.sequence;
      }
      await client.dispatchConversationMessage(
        attempt.conversationId,
        attempt.messageId,
        attempt.sequence,
        selectedProject || undefined,
      );
      const conversationId = attempt.conversationId;
      reviewAttempt.current = null;
      setActiveConversationId(conversationId);
      setAssistantPrompt("");
      showEditor();
      setNotice(
        repositoryContext.length
          ? "Task started with " +
              repositoryContext.length +
              " repository file snapshot(s) attached."
          : "Task started. Rukh Agent progress will remain visible in Fly.",
      );
      const refreshed = await client.conversations().catch(() => null);
      if (refreshed) setConversations(refreshed.items);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  function submitAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!assistantPrompt.trim()) {
      setError(
        "Describe what you want Rukh to do with the active source file.",
      );
      return;
    }
    void reviewWithRukh(assistantPrompt);
  }

  function startNewTask() {
    if (busy) return;
    reviewAttempt.current = null;
    setActiveConversationId("");
    setMessages([]);
    setActivity([]);
    setAssistantPrompt("");
    setConversationError("");
    setError("");
    setNotice("");
    showEditor();
    agentComposerRef.current?.focus();
  }

  function openTask(conversationId: string) {
    if (busy) return;
    reviewAttempt.current = null;
    setActiveConversationId(conversationId);
    setAssistantPrompt("");
    setConversationError("");
    setError("");
    setNotice("");
  }

  const activeConversation = conversations.find(
    (item) => item.id === activeConversationId,
  );
  const flyTasks = conversations.filter((item) =>
    item.title.startsWith("Fly: "),
  );
  return {
    assistantPrompt,
    setAssistantPrompt,
    activeConversation,
    activeConversationId,
    flyTasks,
    messages,
    activity,
    conversationError,
    agentComposerRef,
    submitAssistant,
    startNewTask,
    openTask,
    resetAttempt,
    resetConversations,
  };
}
