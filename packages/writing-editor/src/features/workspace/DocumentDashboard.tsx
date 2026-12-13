import { useRef, type ChangeEvent } from "react";
import { isTextArtifact, type SourceDocument } from "@rukh/coworker-client";
import { formatDocumentDate, isEditableSourceDocument, type ArtifactItem } from "./libraryItems";
import type { useEditorLibrary } from "./useEditorLibrary";

interface DocumentDashboardProps {
  library: Pick<ReturnType<typeof useEditorLibrary>,
    "libraryView" | "setLibraryView" | "documentsLoading" | "documentsError" | "libraryLoading" |
    "libraryError" | "filteredLibraryItems" | "documentSearch" | "setDocumentSearch">;
  editorOpen: boolean;
  mobileLibraryOpen: boolean;
  canContinueEditing: boolean;
  continueEditing: () => void;
  canAccessLibrary: boolean;
  authLoading: boolean;
  authError: string;
  busy: string;
  notice: string;
  createNewDocument: () => void;
  uploadSourceDocument: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
  openSourceDocument: (source: SourceDocument) => Promise<boolean>;
  downloadSourceDocument: (source: SourceDocument) => Promise<void>;
  openArtifact: (id: string) => Promise<boolean>;
  downloadArtifactFile: (item: ArtifactItem) => Promise<void>;
  removeSourceDocument: (source: SourceDocument) => Promise<void>;
}

export function DocumentDashboard({
  library, editorOpen, mobileLibraryOpen, canContinueEditing, continueEditing, canAccessLibrary, authLoading, authError, busy, notice,
  createNewDocument, uploadSourceDocument, openSourceDocument, downloadSourceDocument, openArtifact, downloadArtifactFile, removeSourceDocument,
}: DocumentDashboardProps) {
  const { libraryView, setLibraryView, documentsLoading, documentsError, libraryLoading, libraryError,
    filteredLibraryItems, documentSearch, setDocumentSearch } = library;
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  return (
    <section className="rukh-document-dashboard" aria-label="Writing Assistant documents" hidden={editorOpen} aria-hidden={mobileLibraryOpen ? true : undefined}>
      <input ref={uploadInputRef} className="rukh-document-upload-input" type="file" accept=".txt,.docx,.pdf"
        aria-label="Upload a document file" onChange={uploadSourceDocument} />
      <header className="rukh-documents-heading">
        <div>
          <p className="rukh-documents-eyebrow">WRITING ASSISTANT</p>
          <h1>{libraryView === "documents" ? "Documents" : libraryView === "history" ? "Version history" : "Trash"}</h1>
          <p>{libraryView === "documents" ? "Your drafts and saved files, together in one place." : libraryView === "history" ? "Review earlier versions of your writing." : "Manage documents removed from your active workspace."}</p>
        </div>
        {libraryView === "documents" && <div className="rukh-documents-actions">
          {canContinueEditing && <button type="button" className="rukh-document-button rukh-document-button--quiet" onClick={continueEditing}>Continue editing</button>}
          <button type="button" className="rukh-document-button rukh-document-button--primary" onClick={createNewDocument}><span aria-hidden="true">＋</span>New document</button>
          <button type="button" className="rukh-document-button rukh-document-button--secondary" onClick={() => uploadInputRef.current?.click()}
            disabled={!canAccessLibrary || authLoading || Boolean(busy)} title={!canAccessLibrary ? "Sign in to upload files" : "Upload a document"}><span aria-hidden="true">↑</span>{busy === "upload" ? "Uploading…" : "Upload file"}</button>
        </div>}
      </header>
      {libraryView === "documents" ? (
        <>
          <div className="rukh-documents-toolbar">
            <label className="rukh-documents-search">
              <span aria-hidden="true">⌕</span>
              <input type="search" value={documentSearch} onChange={event => setDocumentSearch(event.target.value)} placeholder="Search documents…" aria-label="Search documents" />
            </label>
            <span className="rukh-documents-count">{filteredLibraryItems.length} {filteredLibraryItems.length === 1 ? "document" : "documents"}</span>
          </div>
          {documentsError && <p className="rukh-documents-message rukh-documents-message--error" role="alert">{documentsError}</p>}
          {(authError || libraryError) && <p className="rukh-documents-message rukh-documents-message--error" role="alert">{authError || libraryError}</p>}
          {notice && <p className="rukh-documents-message" role="status">{notice}</p>}
          {authLoading || documentsLoading || libraryLoading ? (
            <div className="rukh-document-empty-state" role="status">Loading your documents…</div>
          ) : filteredLibraryItems.length ? (
            <>
              <h2 className="rukh-documents-section-title">Earlier</h2>
              <section className="rukh-document-grid" aria-label="Saved documents">
              {filteredLibraryItems.map(item => {
                const isSource = item.kind === "source";
                const canOpen = isSource ? isEditableSourceDocument(item.source) : isTextArtifact(item.artifactItem.artifact);
                const typeLabel = isSource ? (item.source.kind?.toUpperCase() || "FILE") : "AI OUTPUT";
                const busyForItem = busy === item.id;
                const preview = item.preview.length > 180 ? item.preview.slice(0, 177) + "…" : item.preview;
                return (
                  <article className="rukh-document-card" key={item.kind + ":" + item.id}>
                    <div className="rukh-document-card__meta">
                      <span className="rukh-document-card__file-icon" aria-hidden="true">▤</span>
                      <time dateTime={item.createdAt || undefined}>{formatDocumentDate(item.createdAt)}</time>
                    </div>
                    <h2 title={item.filename}>{item.filename}</h2>
                    <p className="rukh-document-card__preview">{preview}</p>
                    <div className="rukh-document-card__footer">
                      <span className="rukh-document-card__type">{typeLabel}</span>
                      <div className="rukh-document-card__actions">
                        <button type="button" className="rukh-document-card__open" disabled={Boolean(busy)}
                          onClick={() => {
                            if (isSource) {
                              if (canOpen) void openSourceDocument(item.source);
                              else void downloadSourceDocument(item.source);
                            } else {
                              void openArtifact(item.artifactItem.artifact.id);
                            }
                          }}>{busyForItem ? "Working…" : canOpen ? "Open" : "Download"}</button>
                        <button type="button" className="rukh-document-card__icon-action" aria-label={"Download " + item.filename} title="Download"
                          disabled={Boolean(busy)} onClick={() => {
                            if (isSource) void downloadSourceDocument(item.source);
                            else void downloadArtifactFile(item.artifactItem);
                          }}>↓</button>
                        {isSource && <button type="button" className="rukh-document-card__icon-action" aria-label={"Remove " + item.filename} title="Remove from workspace"
                          disabled={Boolean(busy)} onClick={() => void removeSourceDocument(item.source)}>⌫</button>}
                      </div>
                    </div>
                  </article>
                );
              })}
              </section>
            </>
          ) : (
            <div className="rukh-document-empty-state">
              <span className="rukh-document-empty-state__icon" aria-hidden="true">▤</span>
              <h2>{documentSearch.trim() ? "No matching documents" : "No documents yet"}</h2>
              <p>{documentSearch.trim() ? "Try another search term or clear your search." : canAccessLibrary ? "Create a new document or upload a file to start your writing library." : "Create a local draft now, or sign in to upload and access saved workspace files."}</p>
              {!documentSearch.trim() && <div className="rukh-document-empty-state__actions">
                <button type="button" className="rukh-document-button rukh-document-button--primary" onClick={createNewDocument}>Create a document</button>
                <button type="button" className="rukh-document-button rukh-document-button--secondary" onClick={() => uploadInputRef.current?.click()} disabled={!canAccessLibrary || authLoading}>Upload a file</button>
              </div>}
            </div>
          )}
        </>
      ) : libraryView === "history" ? (
        <div className="rukh-document-empty-state">
          <span className="rukh-document-empty-state__icon" aria-hidden="true">◷</span>
          <h2>Version history is not available yet</h2>
          <p>The current workspace API stores saved copies as separate documents and does not expose earlier versions for browsing.</p>
          <button type="button" className="rukh-document-button rukh-document-button--secondary" onClick={() => setLibraryView("documents")}>Back to Documents</button>
        </div>
      ) : (
        <div className="rukh-document-empty-state">
          <span className="rukh-document-empty-state__icon" aria-hidden="true">▱</span>
          <h2>Trash and restore are not available yet</h2>
          <p>Removing a document hides it from the active library. The current workspace API does not expose a recoverable Trash view.</p>
          <button type="button" className="rukh-document-button rukh-document-button--secondary" onClick={() => setLibraryView("documents")}>Back to Documents</button>
        </div>
      )}
    </section>
  );
}
