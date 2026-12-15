import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import "./workspace.css";
import WritingAssistant from "./WritingAssistant";
import { Button, ErrorBoundary } from "@rukh/design-system";
import { Sheet } from "@rukh/design-system/ui";
import {
  AppLink,
  followAppHref,
  publishCoworkerLocation,
} from "@rukh/coworker-ui/router";
import { isTextArtifact, type SourceDocument } from "@rukh/coworker-client";
import {
  clearEditorDraft,
  clearEditorOperations,
  readEditorDraft,
  verifyEditorCopy,
  writeEditorDraft,
  type EditorDraftRecord,
  type SavedEditorCopy,
} from "./persistence.mjs";
import { editorCopyFilename } from "./handoff";
import { DocumentDashboard } from "./features/workspace/DocumentDashboard";
import { EditorLibrarySidebar } from "./features/workspace/EditorLibrarySidebar";
import {
  isEditableSourceDocument,
  type ArtifactItem,
} from "./features/workspace/libraryItems";
import { useEditorAccount } from "./features/workspace/useEditorAccount";
import { useEditorCopyAttempts } from "./features/workspace/useEditorCopyAttempts";
import { useEditorLibrary } from "./features/workspace/useEditorLibrary";
import { useMobileLibrary } from "./features/workspace/useMobileLibrary";
type SavedEditorRecord = SavedEditorCopy & { text: string; verified: boolean };
type PendingSavedDocument = {
  id: string;
  versionId?: string | null;
  sha256: string;
  text: string;
  name: string;
};
export default function App() {
  const coworkerEnabled = import.meta.env.VITE_COWORKER_ENABLED !== "false";
  const [editorOpen, setEditorOpen] = useState(!coworkerEnabled);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [initialText, setInitialText] = useState<string | undefined>("");
  const [documentRevision, setDocumentRevision] = useState(0);
  const [openedArtifact, setOpenedArtifact] = useState("");
  const [editorContextOpen, setEditorContextOpen] = useState(false);
  const [editorText, setEditorText] = useState("");
  const [openedArtifactId, setOpenedArtifactId] = useState("");
  const [originConversationId, setOriginConversationId] = useState<
    string | null
  >(() =>
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("conversation")
      : null,
  );
  const [originProjectId, setOriginProjectId] = useState<string | null>(() =>
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("project")
      : null,
  );
  const [originArtifactId, setOriginArtifactId] = useState<string | null>(null);
  const [restoredUserId, setRestoredUserId] = useState<string | null>(null);
  const [savedDocumentId, setSavedDocumentId] = useState("");
  const [savedVersionId, setSavedVersionId] = useState("");
  const [savedSha256, setSavedSha256] = useState("");
  const [savedDocumentName, setSavedDocumentName] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [saveError, setSaveError] = useState("");
  const [handoffError, setHandoffError] = useState("");
  const [pendingSavedDocument, setPendingSavedDocument] =
    useState<PendingSavedDocument | null>(null);
  const { clearCopyAttempts, saveCopy, handoffCopy } = useEditorCopyAttempts();
  const draftGeneration = useRef(0);
  const currentEditorText = useRef("");
  const artifactQueryHandled = useRef(false);
  const lastSavedRecord = useRef<SavedEditorRecord | null>(null);
  const pendingSavedDocumentRef = useRef<PendingSavedDocument | null>(null);
  const onTextChange = useCallback((value: string) => {
    if (currentEditorText.current !== value) {
      currentEditorText.current = value;
      draftGeneration.current++;
      setHandoffError("");
    }
    setEditorText(value);
    if (pendingSavedDocumentRef.current?.text === value) return;
    const saved = lastSavedRecord.current;
    if (saved && saved.text === value) {
      setSavedDocumentId(saved.documentId);
      setSavedVersionId(saved.versionId);
      setSavedSha256(saved.sha256);
      setSavedDocumentName(saved.name);
      setSaveStatus(
        saved.verified ? "Saved to workspace" : "Save status unavailable",
      );
    } else {
      pendingSavedDocumentRef.current = null;
      setPendingSavedDocument(null);
      setSavedDocumentId("");
      setSavedVersionId("");
      setSavedSha256("");
      setSavedDocumentName("");
      setSaveStatus(value.trim() ? "Unsaved changes" : "");
    }
    setSaveError("");
  }, []);
  const resetOwner = useCallback(
    ({ userId }: { userId: string | null }) => {
      if (userId && typeof window !== "undefined") {
        try {
          clearEditorDraft(window.sessionStorage, userId);
          clearEditorOperations(window.sessionStorage, userId);
        } catch {
          /* Storage may be unavailable. */
        }
      }
      draftGeneration.current++;
      currentEditorText.current = "";
      lastSavedRecord.current = null;
      pendingSavedDocumentRef.current = null;
      clearCopyAttempts();
      artifactQueryHandled.current = false;
      setPendingSavedDocument(null);
      setEditorText("");
      setInitialText("");
      setEditorOpen(!coworkerEnabled);
      setRestoredUserId(null);
      setBusy("");
      setNotice("");
      setSaveError("");
      setHandoffError("");
    },
    [clearCopyAttempts, coworkerEnabled],
  );
  const {
    authConfigured,
    session,
    owner,
    activeOwner,
    authLoading,
    authError,
    client,
  } = useEditorAccount(coworkerEnabled, resetOwner);
  const draftRestored = Boolean(
    owner.userId && restoredUserId === owner.userId,
  );
  const isCurrentOwner = useCallback(
    () => activeOwner.current === owner,
    [activeOwner, owner],
  );
  const library = useEditorLibrary(client, isCurrentOwner);
  const {
    artifacts,
    libraryView,
    recentConversations,
    libraryLoading,
    libraryError,
    setLibraryView,
    setSourceDocuments,
    setDocumentsError,
    setLibraryError,
    setReload,
  } = library;
  const { mobileLibraryOpen, setMobileLibraryOpen } = useMobileLibrary();
  useEffect(() => {
    const { userId } = owner;
    draftGeneration.current++;
    setHandoffError("");
    if (!userId || typeof window === "undefined") {
      setRestoredUserId(null);
      currentEditorText.current = "";
      setEditorText("");
      setInitialText("");
      setOpenedArtifact("");
      setOpenedArtifactId("");
      setSavedDocumentId("");
      setSavedVersionId("");
      setSavedSha256("");
      setSavedDocumentName("");
      setSaveStatus("");
      setSaveError("");
      setPendingSavedDocument(null);
      pendingSavedDocumentRef.current = null;
      lastSavedRecord.current = null;
      if (!userId) {
        setOriginConversationId(null);
        setOriginProjectId(null);
        setOriginArtifactId(null);
      }
      return;
    }
    const params = new URLSearchParams(window.location.search);
    try {
      const restored = readEditorDraft(window.sessionStorage, userId);
      if (restored) {
        currentEditorText.current = restored.text;
        setEditorText(restored.text);
        setInitialText(restored.text);
        setOpenedArtifact(restored.openedArtifact);
        setOpenedArtifactId(restored.openedArtifactId);
        setOriginConversationId(
          params.get("conversation") ?? restored.originConversationId,
        );
        setOriginProjectId(params.get("project") ?? restored.originProjectId);
        setOriginArtifactId(
          params.get("artifact_id") ?? restored.originArtifactId ?? null,
        );
        if (restored.savedDocumentId && restored.savedSha256) {
          const pending = {
            id: restored.savedDocumentId,
            versionId: restored.savedVersionId,
            sha256: restored.savedSha256,
            text: restored.text,
            name: restored.savedDocumentName,
          };
          // Keep the identity even if later verification fails: a deleted or
          // expired copy must not become an implicit request for another upload.
          lastSavedRecord.current = {
            text: restored.text,
            documentId: pending.id,
            versionId: pending.versionId ?? "",
            sha256: pending.sha256,
            name: pending.name,
            verified: false,
          };
          pendingSavedDocumentRef.current = pending;
          setPendingSavedDocument(pending);
          setSavedDocumentId(restored.savedDocumentId);
          setSavedVersionId(restored.savedVersionId ?? "");
          setSavedSha256(restored.savedSha256);
          setSavedDocumentName(restored.savedDocumentName);
          setSaveStatus("Verifying saved copy…");
        } else {
          setSavedDocumentId("");
          setSavedVersionId("");
          setSavedSha256("");
          setSavedDocumentName("");
          setSaveStatus(restored.text.trim() ? "Unsaved changes" : "");
        }
      } else {
        currentEditorText.current = "";
        setEditorText("");
        setInitialText("");
        setOpenedArtifact("");
        setOpenedArtifactId("");
        setSavedDocumentId("");
        setSavedVersionId("");
        setSavedSha256("");
        setSavedDocumentName("");
        setPendingSavedDocument(null);
        pendingSavedDocumentRef.current = null;
        setSaveStatus("");
        setSaveError("");
        setOriginConversationId(params.get("conversation"));
        setOriginProjectId(params.get("project"));
        setOriginArtifactId(params.get("artifact_id"));
      }
    } catch {
      setSaveError("The editor draft could not be restored in this tab.");
    }
    setRestoredUserId(userId);
  }, [owner]);

  useEffect(() => {
    if (
      !session ||
      !draftRestored ||
      !isCurrentOwner() ||
      typeof window === "undefined"
    )
      return;
    const record: EditorDraftRecord = {
      text: editorText,
      openedArtifact,
      openedArtifactId,
      originConversationId,
      originProjectId,
      originArtifactId,
      savedDocumentId: savedDocumentId || null,
      savedVersionId: savedVersionId || null,
      savedSha256: savedSha256 || null,
      savedDocumentName,
    };
    try {
      writeEditorDraft(window.sessionStorage, session.user.id, record);
    } catch {
      setSaveError(
        "This browser could not preserve the editor draft in this tab.",
      );
    }
  }, [
    session?.user.id,
    draftRestored,
    isCurrentOwner,
    editorText,
    openedArtifact,
    openedArtifactId,
    originConversationId,
    originProjectId,
    originArtifactId,
    savedDocumentId,
    savedVersionId,
    savedSha256,
    savedDocumentName,
  ]);

  useEffect(() => {
    if (!editorContextOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setEditorContextOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [editorContextOpen]);

  useEffect(() => {
    if (
      !client ||
      !pendingSavedDocument ||
      editorText !== pendingSavedDocument.text
    )
      return;
    let active = true;
    const generation = draftGeneration.current;
    void (async () => {
      try {
        const verified = await verifyEditorCopy(
          client,
          {
            documentId: pendingSavedDocument.id,
            versionId: pendingSavedDocument.versionId,
            sha256: pendingSavedDocument.sha256,
            name: pendingSavedDocument.name,
          },
          pendingSavedDocument.text,
        );
        if (
          !active ||
          !isCurrentOwner() ||
          draftGeneration.current !== generation
        )
          return;
        const record: SavedEditorRecord = {
          text: pendingSavedDocument.text,
          verified: true,
          ...verified,
        };
        lastSavedRecord.current = record;
        setSavedDocumentId(record.documentId);
        setSavedVersionId(record.versionId);
        setSavedSha256(record.sha256);
        setSavedDocumentName(record.name);
        setSaveStatus("Saved to workspace");
        setSaveError("");
      } catch (error) {
        if (
          active &&
          isCurrentOwner() &&
          draftGeneration.current === generation
        ) {
          setSaveStatus("Save status unavailable");
          setSaveError(
            error instanceof Error
              ? error.message
              : "The saved copy could not be verified.",
          );
        }
      } finally {
        if (
          active &&
          isCurrentOwner() &&
          draftGeneration.current === generation
        ) {
          pendingSavedDocumentRef.current = null;
          setPendingSavedDocument(null);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [client, pendingSavedDocument, editorText]);

  const coworkerUrl = import.meta.env.VITE_COWORKER_APP_URL ?? "/coworker";
  const coworkerReturnUrl = useMemo(() => {
    if (typeof window === "undefined") return coworkerUrl;
    const destination = new URL(coworkerUrl, window.location.origin);
    if (originConversationId)
      destination.searchParams.set("conversation", originConversationId);
    if (originProjectId)
      destination.searchParams.set("project", originProjectId);
    return destination.toString();
  }, [coworkerUrl, originConversationId, originProjectId]);

  function activateDocument(
    content: string,
    filename = "",
    documentId = "",
    artifactId: string | null = null,
  ) {
    draftGeneration.current++;
    currentEditorText.current = content;
    lastSavedRecord.current = null;
    pendingSavedDocumentRef.current = null;
    clearCopyAttempts();
    setPendingSavedDocument(null);
    setSavedDocumentId("");
    setSavedVersionId("");
    setSavedSha256("");
    setSavedDocumentName("");
    setSaveStatus(content.trim() ? "Unsaved changes" : "");
    setInitialText(content);
    setDocumentRevision((value) => value + 1);
    setEditorText(content);
    setOpenedArtifact(filename);
    setOpenedArtifactId(documentId);
    setOriginArtifactId(artifactId);
    setEditorOpen(true);
    setLibraryView("documents");
    setEditorContextOpen(false);
    setMobileLibraryOpen(false);
  }

  async function openArtifact(
    artifactId: string,
    hints?: { conversationId: string | null; projectId: string | null },
  ): Promise<boolean> {
    if (!client || busy) return false;
    if (
      editorText.trim() &&
      saveStatus !== "Saved to workspace" &&
      !window.confirm(
        "Replace the text currently in the editor with this saved file?",
      )
    )
      return false;
    const generation = draftGeneration.current;
    setBusy(artifactId);
    setLibraryError("");
    setNotice("");
    setSaveError("");
    setHandoffError("");
    try {
      const detail = await client.artifact(artifactId, owner.controller.signal);
      if (!isCurrentOwner()) return false;
      if (
        (hints?.conversationId &&
          hints.conversationId !== detail.origin.conversation_id) ||
        (hints?.projectId && hints.projectId !== detail.origin.project_id)
      ) {
        throw new Error(
          "The requested conversation or project does not match this artifact's verified origin.",
        );
      }
      const artifact = detail.artifact;
      if (isTextArtifact(artifact)) {
        const content = await client.readTextArtifact(
          artifact,
          owner.controller.signal,
        );
        if (!isCurrentOwner() || draftGeneration.current !== generation)
          return false;
        activateDocument(content, artifact.filename, artifact.id, artifact.id);
        setOriginConversationId(detail.origin.conversation_id);
        setOriginProjectId(detail.origin.project_id);
        const next = new URL(window.location.href);
        next.searchParams.delete("artifact_id");
        for (const [key, value] of [
          ["conversation", detail.origin.conversation_id],
          ["project", detail.origin.project_id],
        ]) {
          if (value) next.searchParams.set(key!, value);
          else next.searchParams.delete(key!);
        }
        publishCoworkerLocation(next.pathname + next.search + next.hash, true);
        setNotice(
          `Opened ${artifact.filename}. Save a new workspace copy to keep your edits; the original artifact is unchanged.`,
        );
      } else {
        await client.download(artifact, owner.controller.signal);
        if (!isCurrentOwner()) return false;
        setMobileLibraryOpen(false);
        setNotice(`Download started for ${artifact.filename}.`);
      }
      return true;
    } catch (error) {
      if (isCurrentOwner())
        setLibraryError(
          error instanceof Error
            ? error.message
            : "The file could not be opened.",
        );
      return false;
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  function createNewDocument() {
    if (
      editorText.trim() &&
      saveStatus !== "Saved to workspace" &&
      !window.confirm(
        "Start a new document? Your current unsaved editor draft will be replaced in this tab.",
      )
    )
      return;
    if (session) {
      try {
        clearEditorOperations(window.sessionStorage, session.user.id);
      } catch {
        /* New attempt will report unavailable storage. */
      }
    }
    activateDocument("");
    setSaveError("");
    setHandoffError("");
    setNotice("");
    setDocumentsError("");
  }

  function backToDocuments() {
    setEditorOpen(false);
    setEditorContextOpen(false);
    setMobileLibraryOpen(false);
    setLibraryView("documents");
  }

  async function openSourceDocument(source: SourceDocument): Promise<boolean> {
    if (!client || busy) return false;
    if (!isEditableSourceDocument(source)) {
      await downloadSourceDocument(source);
      return false;
    }
    if (
      editorText.trim() &&
      saveStatus !== "Saved to workspace" &&
      !window.confirm(
        "Replace the text currently in the editor with this uploaded file?",
      )
    )
      return false;
    const generation = draftGeneration.current;
    setBusy(source.id);
    setDocumentsError("");
    setNotice("");
    setSaveError("");
    setHandoffError("");
    try {
      const content = await client.readTextDocument(
        source,
        owner.controller.signal,
      );
      if (!isCurrentOwner() || draftGeneration.current !== generation)
        return false;
      activateDocument(content, source.filename, source.id);
      setNotice(
        "Opened " +
          source.filename +
          ". Save your changes as a new copy; the uploaded original remains unchanged.",
      );
      return true;
    } catch (error) {
      if (isCurrentOwner())
        setDocumentsError(
          error instanceof Error
            ? error.message
            : "The uploaded file could not be opened.",
        );
      return false;
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function downloadSourceDocument(source: SourceDocument) {
    if (!client || busy) return;
    setBusy(source.id);
    setDocumentsError("");
    try {
      await client.downloadSourceDocument(source, owner.controller.signal);
      if (!isCurrentOwner()) return;
      setNotice("Download started for " + source.filename + ".");
    } catch (error) {
      if (isCurrentOwner())
        setDocumentsError(
          error instanceof Error
            ? error.message
            : "The uploaded file could not be downloaded.",
        );
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function downloadArtifactFile(item: ArtifactItem) {
    if (!client || busy) return;
    setBusy(item.artifact.id);
    setDocumentsError("");
    try {
      await client.download(item.artifact, owner.controller.signal);
      if (!isCurrentOwner()) return;
      setNotice("Download started for " + item.artifact.filename + ".");
    } catch (error) {
      if (isCurrentOwner())
        setDocumentsError(
          error instanceof Error
            ? error.message
            : "The generated file could not be downloaded.",
        );
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function removeSourceDocument(source: SourceDocument) {
    if (
      !client ||
      busy ||
      !window.confirm(
        "Remove " + source.filename + " from your active workspace?",
      )
    )
      return;
    setBusy(source.id);
    setDocumentsError("");
    try {
      const result = await client.deleteDocument(source.id);
      if (!isCurrentOwner()) return;
      setSourceDocuments((previous) =>
        previous.filter((item) => item.id !== source.id),
      );
      setNotice(
        result.message || source.filename + " was removed from Documents.",
      );
      setReload((value) => value + 1);
    } catch (error) {
      if (isCurrentOwner())
        setDocumentsError(
          error instanceof Error
            ? error.message
            : "The document could not be removed.",
        );
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function uploadSourceDocument(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    if (!client) {
      setDocumentsError(
        "Sign in to AI Coworker before uploading files to your workspace.",
      );
      return;
    }
    if (busy) return;
    setBusy("upload");
    setDocumentsError("");
    setNotice("");
    try {
      const uploaded = await client.upload(file);
      if (!isCurrentOwner()) return;
      setSourceDocuments((previous) => [
        uploaded,
        ...previous.filter((item) => item.id !== uploaded.id),
      ]);
      setReload((value) => value + 1);
      setNotice(
        "Uploaded " + uploaded.filename + ". It is now available in Documents.",
      );
    } catch (error) {
      if (isCurrentOwner())
        setDocumentsError(
          error instanceof Error
            ? error.message
            : "The document could not be uploaded.",
        );
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  useEffect(() => {
    if (
      artifactQueryHandled.current ||
      !client ||
      !draftRestored ||
      typeof window === "undefined"
    )
      return;
    const params = new URLSearchParams(window.location.search);
    const artifactId = params.get("artifact_id");
    if (!artifactId) {
      artifactQueryHandled.current = true;
      return;
    }
    artifactQueryHandled.current = true;
    void openArtifact(artifactId, {
      conversationId: params.get("conversation"),
      projectId: params.get("project"),
    });
  }, [client, draftRestored]);

  async function saveToWorkspace() {
    if (busy) return;
    if (!client || !session) {
      setSaveStatus("Sign-in required");
      setSaveError(
        "Sign in to AI Coworker before saving this editor copy to your workspace.",
      );
      return;
    }
    if (!editorText.trim()) {
      setSaveStatus("");
      setSaveError("Add text to the editor before saving.");
      return;
    }
    const userId = session.user.id;
    const generation = draftGeneration.current;
    const assertCurrent = () => {
      if (!isCurrentOwner() || draftGeneration.current !== generation) {
        throw new Error(
          "The editor changed during this save. Review the current draft before retrying.",
        );
      }
    };
    const filename = editorCopyFilename(openedArtifact);
    const origin = {
      conversationId: originConversationId,
      projectId: originProjectId,
      artifactId: originArtifactId,
    };
    setBusy("save");
    setSaveStatus("Saving to workspace…");
    setSaveError("");
    try {
      const existing =
        lastSavedRecord.current?.text === editorText
          ? lastSavedRecord.current
          : undefined;
      const saved = await saveCopy(client, {
        userId,
        text: editorText,
        filename,
        origin,
        openedArtifactId,
        saved: existing,
        assertCurrent,
      });
      assertCurrent();
      const record: SavedEditorRecord = {
        text: editorText,
        verified: true,
        ...saved,
      };
      lastSavedRecord.current = record;
      pendingSavedDocumentRef.current = null;
      setPendingSavedDocument(null);
      setSavedDocumentId(saved.documentId);
      setSavedVersionId(saved.versionId);
      setSavedSha256(saved.sha256);
      setSavedDocumentName(saved.name);
      setSaveStatus("Saved to workspace");
      setSaveError("");
      setNotice(
        `Saved ${saved.name} as a new workspace copy. The original artifact was not overwritten.`,
      );
      setReload((value) => value + 1);
    } catch (error) {
      if (isCurrentOwner()) {
        setSaveStatus(
          draftGeneration.current === generation
            ? "Save failed"
            : currentEditorText.current.trim()
              ? "Unsaved changes"
              : "",
        );
        setSaveError(
          error instanceof Error
            ? error.message
            : "The editor copy could not be saved.",
        );
      }
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function sendToCoworker() {
    if (!coworkerEnabled || busy) return;
    if (!client || !session) {
      setHandoffError(
        "Sign in to Coworker in a new tab, then return here. Your editor text will remain in this tab.",
      );
      return;
    }
    const content = editorText.trim();
    if (!content) {
      setHandoffError(
        "Add some text to the editor before sending it to Coworker.",
      );
      return;
    }

    const userId = session.user.id;
    const generation = draftGeneration.current;
    const assertCurrent = () => {
      if (!isCurrentOwner() || draftGeneration.current !== generation) {
        throw new Error(
          "The editor changed during this handoff. Review the current draft before sending it.",
        );
      }
    };
    const filename = editorCopyFilename(openedArtifact);
    const origin = {
      conversationId: originConversationId,
      projectId: originProjectId,
      artifactId: originArtifactId,
    };
    setBusy("handoff");
    setHandoffError("");
    setNotice("");
    try {
      // Validate the destination before uploading anything or creating server records.
      const destination = new URL(coworkerUrl, window.location.origin);
      if (
        !["https:", "http:"].includes(destination.protocol) ||
        destination.username ||
        destination.password
      ) {
        throw new Error("The Coworker destination URL is invalid.");
      }
      if (
        !import.meta.env.DEV &&
        destination.origin !== window.location.origin
      ) {
        throw new Error(
          "Coworker must use the same origin as Editor so the authenticated workspace session is shared.",
        );
      }

      const existing =
        lastSavedRecord.current?.text === editorText
          ? lastSavedRecord.current
          : undefined;
      const result = await handoffCopy(client, {
        userId,
        text: editorText,
        filename,
        origin,
        openedArtifactId,
        saved: existing,
        assertCurrent,
      });
      assertCurrent();
      lastSavedRecord.current = {
        text: editorText,
        verified: true,
        ...result.saved,
      };
      setSavedDocumentId(result.saved.documentId);
      setSavedVersionId(result.saved.versionId);
      setSavedSha256(result.saved.sha256);
      setSavedDocumentName(result.saved.name);
      setSaveStatus("Saved to workspace");
      destination.searchParams.set("conversation", result.conversationId);
      if (result.projectId)
        destination.searchParams.set("project", result.projectId);
      else destination.searchParams.delete("project");
      followAppHref(destination.pathname + destination.search);
    } catch (error) {
      if (isCurrentOwner())
        setHandoffError(
          error instanceof Error
            ? error.message
            : "The handoff could not be completed.",
        );
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  return (
    <ErrorBoundary>
      <Sheet open={mobileLibraryOpen} onOpenChange={setMobileLibraryOpen}>
        <div
          className={
            "rukh-editor-app min-h-0 h-dvh h-screen w-full overflow-hidden bg-background font-sans text-foreground antialiased [text-rendering:optimizeLegibility]" +
            (coworkerEnabled ? "" : " flex flex-col") +
            (editorOpen ? "" : " rukh-editor-app--documents")
          }
        >
          <header className="rukh-editor-topbar gap-4 min-w-0 px-6 max-[900px]:gap-2 max-[900px]:px-3 max-[900px]:py-2 flex min-h-[72px] items-center justify-between border-b border-border bg-card max-[900px]:h-auto max-[900px]:min-h-[64px] max-[900px]:w-full max-[900px]:flex-none max-[900px]:flex-wrap">
            <div className="rukh-editor-topbar-heading gap-3 min-w-0 max-[900px]:gap-2 flex items-center max-[560px]:flex-1">
              {coworkerEnabled && (
                <Button
                  className="rukh-editor-mobile-files px-3 font-semibold hidden min-h-[44px] flex-none cursor-pointer items-center justify-center rounded-full border border-border bg-card text-[11px] text-foreground max-[900px]:inline-flex"
                  type="button"
                  aria-label="Open navigation"
                  aria-controls="rukh-editor-library"
                  aria-expanded={mobileLibraryOpen}
                  onClick={() => {
                    setEditorContextOpen(false);
                    setMobileLibraryOpen(true);
                  }}
                >
                  <span aria-hidden="true">☰</span>
                </Button>
              )}
              <strong className="font-bold text-[16px] tracking-[-0.035em] text-foreground max-[900px]:text-[14px]">
                Writing Assistant
              </strong>
            </div>
            <div className="rukh-editor-top-actions gap-2.5 min-w-0 flex [scrollbar-width:none] flex-wrap items-center justify-end max-[900px]:justify-end max-[560px]:w-full max-[560px]:max-w-full max-[560px]:flex-1 max-[560px]:basis-full max-[560px]:flex-nowrap max-[560px]:justify-start max-[560px]:gap-[7px] max-[560px]:overflow-x-auto">
              {!editorOpen ? (
                <span
                  className="rukh-documents-session-status font-semibold text-[10px] text-muted-foreground"
                  role="status"
                >
                  {authLoading
                    ? "Restoring workspace…"
                    : client
                      ? "Private workspace"
                      : "Sign in to upload documents"}
                </span>
              ) : (
                <>
                  <Button
                    type="button"
                    className="rukh-editor-back-button font-semibold min-h-[34px] cursor-pointer rounded-[8px] border border-border bg-card px-[11px] text-[10px] whitespace-nowrap text-foreground hover:border-primary hover:text-primary max-[640px]:min-h-[44px]"
                    onClick={backToDocuments}
                  >
                    ← Documents
                  </Button>
                  {openedArtifact && (
                    <span
                      className="rukh-opened-file max-w-[260px] overflow-hidden text-[10px] text-ellipsis whitespace-nowrap text-muted-foreground max-[560px]:hidden"
                      title={openedArtifact}
                    >
                      Editing a copy of {openedArtifact}
                    </span>
                  )}
                  {coworkerEnabled && (
                    <>
                      {saveStatus && (
                        <span
                          className="rukh-editor-save-status max-w-[180px] overflow-hidden text-[11px] text-ellipsis whitespace-nowrap text-muted-foreground max-[760px]:max-w-full max-[760px]:flex-[1_1_100%] max-[760px]:whitespace-normal"
                          role="status"
                        >
                          {saveStatus}
                        </span>
                      )}
                      {saveError && (
                        <span
                          className="rukh-editor-save-error max-w-[230px] text-[11px] leading-[1.35] text-destructive max-[760px]:max-w-full max-[760px]:flex-[1_1_100%]"
                          role="alert"
                        >
                          {saveError}
                        </span>
                      )}
                      {handoffError && (
                        <span
                          className="rukh-editor-save-error max-w-[230px] text-[11px] leading-[1.35] text-destructive max-[760px]:max-w-full max-[760px]:flex-[1_1_100%]"
                          role="alert"
                        >
                          {handoffError}
                        </span>
                      )}
                      <Button
                        type="button"
                        className="rukh-save-workspace-button py-2 font-semibold inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full border border-primary bg-primary px-[13px] text-[12px] whitespace-nowrap text-primary-foreground hover:bg-primary-hover disabled:cursor-default disabled:opacity-70 max-[760px]:min-h-[42px]"
                        onClick={() => void saveToWorkspace()}
                        disabled={
                          !editorText.trim() ||
                          Boolean(busy) ||
                          saveStatus === "Verifying saved copy…" ||
                          (Boolean(savedDocumentId) &&
                            saveStatus === "Saved to workspace")
                        }
                        aria-label="Save editor copy to workspace"
                      >
                        {busy === "save"
                          ? "Saving…"
                          : saveStatus === "Verifying saved copy…"
                            ? "Verifying…"
                            : savedDocumentId &&
                                saveStatus === "Saved to workspace"
                              ? "Saved"
                              : "Save to workspace"}
                      </Button>
                      <Button
                        type="button"
                        className="rukh-handoff-button font-bold inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-primary px-[14px] text-[11px] whitespace-nowrap text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
                        onClick={() => void sendToCoworker()}
                        disabled={
                          Boolean(busy) ||
                          saveStatus === "Verifying saved copy…"
                        }
                      >
                        {busy === "handoff"
                          ? "Sending…"
                          : "Send to AI Coworker ↗"}
                      </Button>
                      <AppLink
                        href={coworkerReturnUrl}
                        className="rukh-coworker-link px-3 font-semibold inline-flex min-h-[40px] items-center rounded-full border border-border text-[11px] whitespace-nowrap text-muted-foreground no-underline hover:border-border-strong hover:bg-muted hover:text-primary"
                      >
                        {originConversationId
                          ? "Return to Coworker"
                          : "AI Coworker"}
                      </AppLink>
                    </>
                  )}
                  {coworkerEnabled && (
                    <Button
                      type="button"
                      className="rukh-editor-context-trigger font-semibold max-[900px]:px-2.5 max-[560px]:px-0 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card px-[14px] text-[12px] whitespace-nowrap text-foreground hover:border-border-strong hover:bg-muted max-[900px]:min-h-[40px] max-[900px]:text-[11px] max-[560px]:w-[42px]"
                      aria-label="Activity and context"
                      aria-controls="rukh-editor-context"
                      aria-expanded={editorContextOpen}
                      onClick={() => {
                        setMobileLibraryOpen(false);
                        setEditorContextOpen((value) => !value);
                      }}
                    >
                      <span className="max-[560px]:hidden">
                        Activity &amp; context
                      </span>
                      <span
                        className="hidden text-[20px] max-[560px]:inline"
                        aria-hidden="true"
                      >
                        ☷
                      </span>
                    </Button>
                  )}
                  {!coworkerEnabled && (
                    <a
                      className="rukh-workspace-home font-semibold max-[560px]:px-2.5 inline-flex min-h-[40px] items-center justify-center rounded-full border border-border px-[14px] text-[11px] whitespace-nowrap text-foreground no-underline hover:border-border-strong hover:bg-muted hover:text-primary max-[560px]:min-h-[36px] max-[560px]:text-[10px]"
                      href="/workspaces"
                      target="_blank"
                      rel="noreferrer"
                    >
                      All workspaces
                    </a>
                  )}
                </>
              )}
            </div>
          </header>
          <div
            className={
              coworkerEnabled
                ? "rukh-editor-content"
                : "rukh-editor-content rukh-editor-content--standalone min-h-0 p-4 max-[900px]:p-2.5 max-[560px]:p-2 grid flex-1 grid-cols-[minmax(0,1fr)]"
            }
          >
            {coworkerEnabled && (
              <EditorLibrarySidebar
                mobileLibraryOpen={mobileLibraryOpen}
                editorOpen={editorOpen}
                libraryView={libraryView}
                closeNavigation={() => setMobileLibraryOpen(false)}
                selectLibraryView={(view) => {
                  setLibraryView(view);
                  setMobileLibraryOpen(false);
                }}
                recentConversations={recentConversations}
                refresh={() => setReload((value) => value + 1)}
                canAccessLibrary={Boolean(client)}
                hasAuthConfiguration={authConfigured}
                email={session?.user.email}
                authLoading={authLoading}
                coworkerUrl={coworkerUrl}
                libraryLoading={libraryLoading}
                libraryError={authError || libraryError}
                notice={notice}
                artifacts={artifacts}
                busy={busy}
                openArtifact={openArtifact}
              />
            )}
            <DocumentDashboard
              library={library}
              authError={authError}
              editorOpen={editorOpen}
              mobileLibraryOpen={mobileLibraryOpen}
              canContinueEditing={Boolean(editorText.trim())}
              continueEditing={() => setEditorOpen(true)}
              canAccessLibrary={Boolean(client)}
              authLoading={authLoading}
              busy={busy}
              notice={notice}
              createNewDocument={createNewDocument}
              uploadSourceDocument={uploadSourceDocument}
              openSourceDocument={openSourceDocument}
              downloadSourceDocument={downloadSourceDocument}
              openArtifact={openArtifact}
              downloadArtifactFile={downloadArtifactFile}
              removeSourceDocument={removeSourceDocument}
            />
            <section
              className="rukh-editor-canvas min-h-0 h-full w-full overflow-hidden rounded-none border-0 bg-background max-[900px]:block max-[900px]:h-auto max-[900px]:overflow-visible"
              aria-label="Writing editor"
              hidden={!editorOpen}
              aria-hidden={mobileLibraryOpen || !editorOpen ? true : undefined}
            >
              <div className="rukh-writing-mode h-full">
                <WritingAssistant
                  initialText={initialText}
                  key={`${session?.user.id ?? "local"}:${documentRevision}`}
                  onTextChange={onTextChange}
                  documentTitle={
                    savedDocumentName || openedArtifact || "Untitled document"
                  }
                />
              </div>
            </section>
          </div>
          {coworkerEnabled && editorContextOpen && (
            <Button
              className="rukh-editor-context-backdrop inset-0 p-0 fixed z-[93] cursor-pointer border-0 bg-scrim"
              type="button"
              aria-label="Dismiss activity and context panel"
              onClick={() => setEditorContextOpen(false)}
            />
          )}
          {coworkerEnabled && (
            <aside
              id="rukh-editor-context"
              className={
                "rukh-editor-context-panel fixed inset-[83px_0_0_auto] z-[94] w-[min(360px,100vw)] flex-col gap-[18px] overflow-auto border-l border-border bg-card p-[22px] shadow-md max-[900px]:inset-[0_0_0_auto] max-[900px]:w-[min(360px,calc(100vw-20px))] max-[900px]:px-[18px] max-[900px]:pt-[max(18px,env(safe-area-inset-top))] max-[900px]:pb-[max(18px,env(safe-area-inset-bottom))] " +
                (editorContextOpen ? "is-open flex" : "hidden")
              }
              aria-label="Activity and context"
              hidden={!editorContextOpen}
            >
              <header className="gap-3 flex items-center justify-between border-b border-border pb-[14px]">
                <h2 className="m-0 text-[16px] tracking-[-0.03em]">
                  Activity &amp; context
                </h2>
                <Button
                  type="button"
                  className="h-[34px] w-[34px] cursor-pointer rounded-[8px] border border-border bg-card text-[19px] text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label="Close activity and context"
                  onClick={() => setEditorContextOpen(false)}
                >
                  ×
                </Button>
              </header>
              <section className="gap-2 pb-4 grid border-b border-border">
                <span className="font-bold text-[9px] tracking-[0.1em] text-muted-foreground">
                  WORKSPACE
                </span>
                <strong className="text-[13px] [overflow-wrap:anywhere] text-foreground">
                  {session?.user.email ?? "Personal workspace"}
                </strong>
                <p className="m-0 text-[12px] leading-[1.65] text-muted-foreground">
                  Your writing work stays in your private workspace.
                </p>
              </section>
              <section className="gap-2 pb-4 grid border-b border-border">
                <span className="font-bold text-[9px] tracking-[0.1em] text-muted-foreground">
                  PROJECT CONTEXT
                </span>
                <p className="m-0 text-[12px] leading-[1.65] text-muted-foreground">
                  {originProjectId
                    ? "This writing session was opened with project context."
                    : "No project is linked to this writing session."}
                </p>
              </section>
              <section className="gap-2 pb-4 grid border-b border-border">
                <span className="font-bold text-[9px] tracking-[0.1em] text-muted-foreground">
                  COWORKER CONVERSATION
                </span>
                <p className="m-0 text-[12px] leading-[1.65] text-muted-foreground">
                  {originConversationId
                    ? "This editor was opened from a Coworker conversation."
                    : "No Coworker conversation is linked yet."}
                </p>
                <AppLink
                  className="font-semibold text-[12px] text-primary no-underline hover:underline"
                  href={coworkerReturnUrl}
                >
                  Open Coworker
                </AppLink>
              </section>
              <section className="gap-2 pb-4 grid border-b border-border">
                <span className="font-bold text-[9px] tracking-[0.1em] text-muted-foreground">
                  RECENT OUTPUTS
                </span>
                {artifacts.length === 0 ? (
                  <p className="m-0 text-[12px] leading-[1.65] text-muted-foreground">
                    No generated outputs are available yet.
                  </p>
                ) : (
                  <ul className="m-0 p-0 grid list-none gap-[7px]">
                    {artifacts.slice(0, 3).map((item) => (
                      <li key={item.artifact.id}>
                        <Button
                          type="button"
                          className="px-2.5 w-full cursor-pointer overflow-hidden rounded-[8px] border border-border bg-card py-[9px] text-left text-ellipsis whitespace-nowrap text-foreground hover:border-border-strong hover:bg-muted"
                          disabled={Boolean(busy)}
                          onClick={() => void openArtifact(item.artifact.id)}
                        >
                          {item.artifact.filename}
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <p className="rukh-editor-context-note m-0 p-3 rounded-[10px] bg-muted text-[12px] leading-[1.65] text-muted-foreground">
                Writing Assistant keeps your text in a private workspace. Save a
                copy or send it to AI Coworker when you are ready.
              </p>
            </aside>
          )}
        </div>
      </Sheet>
    </ErrorBoundary>
  );
}
