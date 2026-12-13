import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import "./workspace.css";
import WritingAssistant from "./WritingAssistant";
import { ErrorBoundary } from "@rukh/design-system";
import { isTextArtifact, type SourceDocument } from "@rukh/coworker-client";
import { clearEditorDraft, clearEditorOperations, readEditorDraft, verifyEditorCopy, writeEditorDraft, type EditorDraftRecord, type SavedEditorCopy } from "./persistence.mjs";
import { editorCopyFilename } from "./handoff";

import { DocumentDashboard } from "./features/workspace/DocumentDashboard";
import { EditorLibrarySidebar } from "./features/workspace/EditorLibrarySidebar";
import { isEditableSourceDocument, type ArtifactItem } from "./features/workspace/libraryItems";
import { useEditorAccount } from "./features/workspace/useEditorAccount";
import { useEditorCopyAttempts } from "./features/workspace/useEditorCopyAttempts";
import { useEditorLibrary } from "./features/workspace/useEditorLibrary";
import { useMobileLibrary } from "./features/workspace/useMobileLibrary";

type SavedEditorRecord = SavedEditorCopy & { text: string; verified: boolean };
type PendingSavedDocument = { id: string; versionId?: string | null; sha256: string; text: string; name: string };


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
  const [originConversationId, setOriginConversationId] = useState<string | null>(() => typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("conversation") : null);
  const [originProjectId, setOriginProjectId] = useState<string | null>(() => typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("project") : null);
  const [originArtifactId, setOriginArtifactId] = useState<string | null>(null);
  const [restoredUserId, setRestoredUserId] = useState<string | null>(null);
  const [savedDocumentId, setSavedDocumentId] = useState("");
  const [savedVersionId, setSavedVersionId] = useState("");
  const [savedSha256, setSavedSha256] = useState("");
  const [savedDocumentName, setSavedDocumentName] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [saveError, setSaveError] = useState("");
  const [handoffError, setHandoffError] = useState("");
  const [pendingSavedDocument, setPendingSavedDocument] = useState<PendingSavedDocument | null>(null);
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
      setSaveStatus(saved.verified ? "Saved to workspace" : "Save status unavailable");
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

  const resetOwner = useCallback(({ userId }: { userId: string | null }) => {
    if (userId && typeof window !== "undefined") {
      try {
        clearEditorDraft(window.sessionStorage, userId);
        clearEditorOperations(window.sessionStorage, userId);
      } catch { /* Storage may be unavailable. */ }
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
  }, [clearCopyAttempts, coworkerEnabled]);
  const { authConfigured, session, owner, activeOwner, authLoading, authError, client } = useEditorAccount(coworkerEnabled, resetOwner);
  const draftRestored = Boolean(owner.userId && restoredUserId === owner.userId);
  const isCurrentOwner = useCallback(() => activeOwner.current === owner, [activeOwner, owner]);
  const library = useEditorLibrary(client, isCurrentOwner);
  const { artifacts, libraryView, recentConversations, libraryLoading, libraryError,
    setLibraryView, setSourceDocuments, setDocumentsError, setLibraryError, setReload } = library;
  const { mobileLibraryOpen, setMobileLibraryOpen, mobileLibraryTriggerRef, mobileLibraryCloseRef, mobileLibraryPanelRef } = useMobileLibrary();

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
      if (!userId) { setOriginConversationId(null); setOriginProjectId(null); setOriginArtifactId(null); }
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
        setOriginConversationId(params.get("conversation") ?? restored.originConversationId);
        setOriginProjectId(params.get("project") ?? restored.originProjectId);
        setOriginArtifactId(params.get("artifact_id") ?? restored.originArtifactId ?? null);
        if (restored.savedDocumentId && restored.savedSha256) {
          const pending = { id: restored.savedDocumentId, versionId: restored.savedVersionId, sha256: restored.savedSha256, text: restored.text, name: restored.savedDocumentName };
          // Keep the identity even if later verification fails: a deleted or
          // expired copy must not become an implicit request for another upload.
          lastSavedRecord.current = { text: restored.text, documentId: pending.id, versionId: pending.versionId ?? "", sha256: pending.sha256, name: pending.name, verified: false };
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
    if (!session || !draftRestored || !isCurrentOwner() || typeof window === "undefined") return;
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
    try { writeEditorDraft(window.sessionStorage, session.user.id, record); }
    catch { setSaveError("This browser could not preserve the editor draft in this tab."); }
  }, [session?.user.id, draftRestored, isCurrentOwner, editorText, openedArtifact, openedArtifactId, originConversationId, originProjectId, originArtifactId, savedDocumentId, savedVersionId, savedSha256, savedDocumentName]);

  useEffect(() => {
    if (!editorContextOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setEditorContextOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [editorContextOpen]);

  useEffect(() => {
    if (!client || !pendingSavedDocument || editorText !== pendingSavedDocument.text) return;
    let active = true;
    const generation = draftGeneration.current;
    void (async () => {
      try {
        const verified = await verifyEditorCopy(client, {
          documentId: pendingSavedDocument.id,
          versionId: pendingSavedDocument.versionId,
          sha256: pendingSavedDocument.sha256,
          name: pendingSavedDocument.name,
        }, pendingSavedDocument.text);
        if (!active || !isCurrentOwner() || draftGeneration.current !== generation) return;
        const record: SavedEditorRecord = { text: pendingSavedDocument.text, verified: true, ...verified };
        lastSavedRecord.current = record;
        setSavedDocumentId(record.documentId);
        setSavedVersionId(record.versionId);
        setSavedSha256(record.sha256);
        setSavedDocumentName(record.name);
        setSaveStatus("Saved to workspace");
        setSaveError("");
      } catch (error) {
        if (active && isCurrentOwner() && draftGeneration.current === generation) {
          setSaveStatus("Save status unavailable");
          setSaveError(error instanceof Error ? error.message : "The saved copy could not be verified.");
        }
      } finally {
        if (active && isCurrentOwner() && draftGeneration.current === generation) {
          pendingSavedDocumentRef.current = null;
          setPendingSavedDocument(null);
        }
      }
    })();
    return () => { active = false; };
  }, [client, pendingSavedDocument, editorText]);

  const coworkerUrl = import.meta.env.VITE_COWORKER_APP_URL ?? "/coworker";
  const coworkerReturnUrl = useMemo(() => {
    if (typeof window === "undefined") return coworkerUrl;
    const destination = new URL(coworkerUrl, window.location.origin);
    if (originConversationId) destination.searchParams.set("conversation", originConversationId);
    if (originProjectId) destination.searchParams.set("project", originProjectId);
    return destination.toString();
  }, [coworkerUrl, originConversationId, originProjectId]);

  function activateDocument(content: string, filename = "", documentId = "", artifactId: string | null = null) {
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
    setDocumentRevision(value => value + 1);
    setEditorText(content);
    setOpenedArtifact(filename);
    setOpenedArtifactId(documentId);
    setOriginArtifactId(artifactId);
    setEditorOpen(true);
    setLibraryView("documents");
    setEditorContextOpen(false);
    setMobileLibraryOpen(false);
  }

  async function openArtifact(artifactId: string, hints?: { conversationId: string | null; projectId: string | null }): Promise<boolean> {
    if (!client || busy) return false;
    if (editorText.trim() && saveStatus !== "Saved to workspace" && !window.confirm("Replace the text currently in the editor with this saved file?")) return false;
    const generation = draftGeneration.current;
    setBusy(artifactId);
    setLibraryError("");
    setNotice("");
    setSaveError("");
    setHandoffError("");
    try {
      const detail = await client.artifact(artifactId, owner.controller.signal);
      if (!isCurrentOwner()) return false;
      if ((hints?.conversationId && hints.conversationId !== detail.origin.conversation_id)
        || (hints?.projectId && hints.projectId !== detail.origin.project_id)) {
        throw new Error("The requested conversation or project does not match this artifact's verified origin.");
      }
      const artifact = detail.artifact;
      if (isTextArtifact(artifact)) {
        const content = await client.readTextArtifact(artifact, owner.controller.signal);
        if (!isCurrentOwner() || draftGeneration.current !== generation) return false;
        activateDocument(content, artifact.filename, artifact.id, artifact.id);
        setOriginConversationId(detail.origin.conversation_id);
        setOriginProjectId(detail.origin.project_id);
        const next = new URL(window.location.href);
        next.searchParams.delete("artifact_id");
        for (const [key, value] of [["conversation", detail.origin.conversation_id], ["project", detail.origin.project_id]]) {
          if (value) next.searchParams.set(key!, value); else next.searchParams.delete(key!);
        }
        window.history.replaceState({}, "", next.toString());
        setNotice(`Opened ${artifact.filename}. Save a new workspace copy to keep your edits; the original artifact is unchanged.`);
      } else {
        await client.download(artifact, owner.controller.signal);
        if (!isCurrentOwner()) return false;
        setMobileLibraryOpen(false);
        setNotice(`Download started for ${artifact.filename}.`);
      }
      return true;
    } catch (error) {
      if (isCurrentOwner()) setLibraryError(error instanceof Error ? error.message : "The file could not be opened.");
      return false;
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  function createNewDocument() {
    if (editorText.trim() && saveStatus !== "Saved to workspace" && !window.confirm("Start a new document? Your current unsaved editor draft will be replaced in this tab.")) return;
    if (session) {
      try { clearEditorOperations(window.sessionStorage, session.user.id); } catch { /* New attempt will report unavailable storage. */ }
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
    if (editorText.trim() && saveStatus !== "Saved to workspace" && !window.confirm("Replace the text currently in the editor with this uploaded file?")) return false;
    const generation = draftGeneration.current;
    setBusy(source.id);
    setDocumentsError("");
    setNotice("");
    setSaveError("");
    setHandoffError("");
    try {
      const content = await client.readTextDocument(source, owner.controller.signal);
      if (!isCurrentOwner() || draftGeneration.current !== generation) return false;
      activateDocument(content, source.filename, source.id);
      setNotice("Opened " + source.filename + ". Save your changes as a new copy; the uploaded original remains unchanged.");
      return true;
    } catch (error) {
      if (isCurrentOwner()) setDocumentsError(error instanceof Error ? error.message : "The uploaded file could not be opened.");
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
      if (isCurrentOwner()) setDocumentsError(error instanceof Error ? error.message : "The uploaded file could not be downloaded.");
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
      if (isCurrentOwner()) setDocumentsError(error instanceof Error ? error.message : "The generated file could not be downloaded.");
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function removeSourceDocument(source: SourceDocument) {
    if (!client || busy || !window.confirm("Remove " + source.filename + " from your active workspace?")) return;
    setBusy(source.id);
    setDocumentsError("");
    try {
      const result = await client.deleteDocument(source.id);
      if (!isCurrentOwner()) return;
      setSourceDocuments(previous => previous.filter(item => item.id !== source.id));
      setNotice(result.message || source.filename + " was removed from Documents.");
      setReload(value => value + 1);
    } catch (error) {
      if (isCurrentOwner()) setDocumentsError(error instanceof Error ? error.message : "The document could not be removed.");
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
      setDocumentsError("Sign in to AI Coworker before uploading files to your workspace.");
      return;
    }
    if (busy) return;
    setBusy("upload");
    setDocumentsError("");
    setNotice("");
    try {
      const uploaded = await client.upload(file);
      if (!isCurrentOwner()) return;
      setSourceDocuments(previous => [uploaded, ...previous.filter(item => item.id !== uploaded.id)]);
      setReload(value => value + 1);
      setNotice("Uploaded " + uploaded.filename + ". It is now available in Documents.");
    } catch (error) {
      if (isCurrentOwner()) setDocumentsError(error instanceof Error ? error.message : "The document could not be uploaded.");
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  useEffect(() => {
    if (artifactQueryHandled.current || !client || !draftRestored || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const artifactId = params.get("artifact_id");
    if (!artifactId) { artifactQueryHandled.current = true; return; }
    artifactQueryHandled.current = true;
    void openArtifact(artifactId, { conversationId: params.get("conversation"), projectId: params.get("project") });
  }, [client, draftRestored]);

  async function saveToWorkspace() {
    if (busy) return;
    if (!client || !session) {
      setSaveStatus("Sign-in required");
      setSaveError("Sign in to AI Coworker before saving this editor copy to your workspace.");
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
        throw new Error("The editor changed during this save. Review the current draft before retrying.");
      }
    };
    const filename = editorCopyFilename(openedArtifact);
    const origin = { conversationId: originConversationId, projectId: originProjectId, artifactId: originArtifactId };
    setBusy("save");
    setSaveStatus("Saving to workspace…");
    setSaveError("");
    try {
      const existing = lastSavedRecord.current?.text === editorText ? lastSavedRecord.current : undefined;
      const saved = await saveCopy(client, { userId, text: editorText, filename, origin, openedArtifactId, saved: existing, assertCurrent });
      assertCurrent();
      const record: SavedEditorRecord = { text: editorText, verified: true, ...saved };
      lastSavedRecord.current = record;
      pendingSavedDocumentRef.current = null;
      setPendingSavedDocument(null);
      setSavedDocumentId(saved.documentId);
      setSavedVersionId(saved.versionId);
      setSavedSha256(saved.sha256);
      setSavedDocumentName(saved.name);
      setSaveStatus("Saved to workspace");
      setSaveError("");
      setNotice(`Saved ${saved.name} as a new workspace copy. The original artifact was not overwritten.`);
      setReload(value => value + 1);
    } catch (error) {
      if (isCurrentOwner()) {
        setSaveStatus(draftGeneration.current === generation ? "Save failed" : currentEditorText.current.trim() ? "Unsaved changes" : "");
        setSaveError(error instanceof Error ? error.message : "The editor copy could not be saved.");
      }
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  async function sendToCoworker() {
    if (!coworkerEnabled || busy) return;
    if (!client || !session) {
      setHandoffError("Sign in to Coworker in a new tab, then return here. Your editor text will remain in this tab.");
      return;
    }
    const content = editorText.trim();
    if (!content) {
      setHandoffError("Add some text to the editor before sending it to Coworker.");
      return;
    }

    const userId = session.user.id;
    const generation = draftGeneration.current;
    const assertCurrent = () => {
      if (!isCurrentOwner() || draftGeneration.current !== generation) {
        throw new Error("The editor changed during this handoff. Review the current draft before sending it.");
      }
    };
    const filename = editorCopyFilename(openedArtifact);
    const origin = { conversationId: originConversationId, projectId: originProjectId, artifactId: originArtifactId };
    setBusy("handoff");
    setHandoffError("");
    setNotice("");
    try {
      // Validate the destination before uploading anything or creating server records.
      const destination = new URL(coworkerUrl, window.location.origin);
      if (!["https:", "http:"].includes(destination.protocol) || destination.username || destination.password) {
        throw new Error("The Coworker destination URL is invalid.");
      }
      if (!import.meta.env.DEV && destination.origin !== window.location.origin) {
        throw new Error("Coworker must use the same origin as Editor so the authenticated workspace session is shared.");
      }

      const existing = lastSavedRecord.current?.text === editorText ? lastSavedRecord.current : undefined;
      const result = await handoffCopy(client, { userId, text: editorText, filename, origin, openedArtifactId, saved: existing, assertCurrent });
      assertCurrent();
      lastSavedRecord.current = { text: editorText, verified: true, ...result.saved };
      setSavedDocumentId(result.saved.documentId);
      setSavedVersionId(result.saved.versionId);
      setSavedSha256(result.saved.sha256);
      setSavedDocumentName(result.saved.name);
      setSaveStatus("Saved to workspace");
      destination.searchParams.set("conversation", result.conversationId);
      if (result.projectId) destination.searchParams.set("project", result.projectId);
      else destination.searchParams.delete("project");
      window.location.assign(destination.toString());
    } catch (error) {
      if (isCurrentOwner()) setHandoffError(error instanceof Error ? error.message : "The handoff could not be completed.");
    } finally {
      if (isCurrentOwner()) setBusy("");
    }
  }

  return (
    <ErrorBoundary>
      <div className={"rukh-editor-app" + (editorOpen ? "" : " rukh-editor-app--documents")}>
        <header className="rukh-editor-topbar" aria-hidden={mobileLibraryOpen ? true : undefined}>
          <div className="rukh-editor-topbar-heading">
            {coworkerEnabled && <button
              ref={mobileLibraryTriggerRef}
              className="rukh-editor-mobile-files"
              type="button"
              aria-label="Open navigation"
              aria-controls="rukh-editor-library"
              aria-expanded={mobileLibraryOpen}
              onClick={() => { setEditorContextOpen(false); setMobileLibraryOpen(true); }}
            ><span aria-hidden="true">☰</span></button>}
            <strong>Writing Assistant</strong>
          </div>
          <div className="rukh-editor-top-actions">
            {!editorOpen ? (
              <span className="rukh-documents-session-status" role="status">
                {authLoading ? "Restoring workspace…" : client ? "Private workspace" : "Sign in to upload documents"}
              </span>
            ) : (
              <>
                <button type="button" className="rukh-editor-back-button" onClick={backToDocuments}>← Documents</button>
                {openedArtifact && <span className="rukh-opened-file" title={openedArtifact}>Editing a copy of {openedArtifact}</span>}
                {coworkerEnabled && <>
                  {saveStatus && <span className="rukh-editor-save-status" role="status">{saveStatus}</span>}
                  {saveError && <span className="rukh-editor-save-error" role="alert">{saveError}</span>}
                  {handoffError && <span className="rukh-editor-save-error" role="alert">{handoffError}</span>}
                  <button type="button" className="rukh-save-workspace-button" onClick={() => void saveToWorkspace()}
                    disabled={!editorText.trim() || Boolean(busy) || saveStatus === "Verifying saved copy…" || (Boolean(savedDocumentId) && saveStatus === "Saved to workspace")}
                    aria-label="Save editor copy to workspace">
                    {busy === "save" ? "Saving…" : saveStatus === "Verifying saved copy…" ? "Verifying…" : savedDocumentId && saveStatus === "Saved to workspace" ? "Saved" : "Save to workspace"}
                  </button>
                  <button type="button" className="rukh-handoff-button" onClick={() => void sendToCoworker()} disabled={Boolean(busy) || saveStatus === "Verifying saved copy…"}>
                    {busy === "handoff" ? "Sending…" : "Send to AI Coworker ↗"}
                  </button>
                  <a href={coworkerReturnUrl} className="rukh-coworker-link">{originConversationId ? "Return to Coworker" : "AI Coworker"}</a>
                </>}
                {coworkerEnabled && <button
                  type="button"
                  className="rukh-editor-context-trigger"
                  aria-controls="rukh-editor-context"
                  aria-expanded={editorContextOpen}
                  onClick={() => { setMobileLibraryOpen(false); setEditorContextOpen(value => !value); }}
                >Activity &amp; context</button>}
                {!coworkerEnabled && <a className="rukh-workspace-home" href="/workspaces" target="_blank" rel="noreferrer">All workspaces</a>}
              </>
            )}
          </div>
        </header>
        <div className={`rukh-editor-content${coworkerEnabled ? "" : " rukh-editor-content--standalone"}`}>
          {coworkerEnabled && <EditorLibrarySidebar
            mobileLibraryPanelRef={mobileLibraryPanelRef} mobileLibraryCloseRef={mobileLibraryCloseRef}
            mobileLibraryOpen={mobileLibraryOpen} editorOpen={editorOpen} libraryView={libraryView}
            closeNavigation={() => setMobileLibraryOpen(false)}
            selectLibraryView={view => { setLibraryView(view); setMobileLibraryOpen(false); }}
            recentConversations={recentConversations} refresh={() => setReload(value => value + 1)}
            canAccessLibrary={Boolean(client)} hasAuthConfiguration={authConfigured} email={session?.user.email}
            authLoading={authLoading} coworkerUrl={coworkerUrl} libraryLoading={libraryLoading}
            libraryError={authError || libraryError} notice={notice} artifacts={artifacts} busy={busy} openArtifact={openArtifact}
          />}
          <DocumentDashboard
            library={library} authError={authError} editorOpen={editorOpen} mobileLibraryOpen={mobileLibraryOpen}
            canContinueEditing={Boolean(editorText.trim())} continueEditing={() => setEditorOpen(true)}
            canAccessLibrary={Boolean(client)} authLoading={authLoading} busy={busy} notice={notice}
            createNewDocument={createNewDocument} uploadSourceDocument={uploadSourceDocument}
            openSourceDocument={openSourceDocument} downloadSourceDocument={downloadSourceDocument}
            openArtifact={openArtifact} downloadArtifactFile={downloadArtifactFile} removeSourceDocument={removeSourceDocument}
          />
          {mobileLibraryOpen && <button className="rukh-editor-mobile-backdrop" type="button" aria-hidden="true" tabIndex={-1} onClick={() => setMobileLibraryOpen(false)} />}
          <section className="rukh-editor-canvas" aria-label="Writing editor" hidden={!editorOpen} aria-hidden={mobileLibraryOpen || !editorOpen ? true : undefined}>
            <div className="rukh-writing-mode">
            <WritingAssistant initialText={initialText} key={`${session?.user.id ?? "local"}:${documentRevision}`} onTextChange={onTextChange} documentTitle={savedDocumentName || openedArtifact || "Untitled document"} />
            </div>
          </section>
        </div>
        {coworkerEnabled && editorContextOpen && <button className="rukh-editor-context-backdrop" type="button" aria-label="Dismiss activity and context panel" onClick={() => setEditorContextOpen(false)} />}
        {coworkerEnabled && <aside id="rukh-editor-context" className={"rukh-editor-context-panel" + (editorContextOpen ? " is-open" : "")} aria-label="Activity and context" hidden={!editorContextOpen}>
          <header><h2>Activity &amp; context</h2><button type="button" aria-label="Close activity and context" onClick={() => setEditorContextOpen(false)}>×</button></header>
          <section><span>WORKSPACE</span><strong>{session?.user.email ?? "Personal workspace"}</strong><p>Your writing work stays in your private workspace.</p></section>
          <section><span>PROJECT CONTEXT</span><p>{originProjectId ? "This writing session was opened with project context." : "No project is linked to this writing session."}</p></section>
          <section><span>COWORKER CONVERSATION</span><p>{originConversationId ? "This editor was opened from a Coworker conversation." : "No Coworker conversation is linked yet."}</p><a href={coworkerReturnUrl}>Open Coworker</a></section>
          <section><span>RECENT OUTPUTS</span>
            {artifacts.length === 0 ? <p>No generated outputs are available yet.</p> : <ul>{artifacts.slice(0, 3).map(item => <li key={item.artifact.id}><button type="button" disabled={Boolean(busy)} onClick={() => void openArtifact(item.artifact.id)}>{item.artifact.filename}</button></li>)}</ul>}
          </section>
          <p className="rukh-editor-context-note">Writing Assistant keeps your text in a private workspace. Save a copy or send it to AI Coworker when you are ready.</p>
        </aside>}
      </div>
    </ErrorBoundary>
  );
}
