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

const DOCUMENT_BUTTON_BASE =
  "rukh-document-button inline-flex items-center justify-center gap-2 min-h-[42px] px-[15px] border rounded-[10px] text-[11px] font-bold no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-150 active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none max-[560px]:w-full max-[560px]:px-[9px]";
const DOCUMENT_BUTTON_PRIMARY = `${DOCUMENT_BUTTON_BASE} rukh-document-button--primary border-primary bg-primary text-primary-foreground hover:bg-primary-hover hover:border-primary-hover`;
const DOCUMENT_BUTTON_SECONDARY = `${DOCUMENT_BUTTON_BASE} rukh-document-button--secondary border-border bg-card text-foreground hover:border-border-strong hover:bg-surface-pale`;
const DOCUMENT_BUTTON_QUIET = `${DOCUMENT_BUTTON_BASE} rukh-document-button--quiet border-transparent bg-transparent text-primary hover:border-border-strong hover:bg-surface-pale max-[560px]:col-span-full`;
const EMPTY_STATE_CLASSES =
  "rukh-document-empty-state flex flex-col items-center justify-center min-h-[250px] px-5 py-8 border border-dashed border-border-strong rounded-[14px] bg-card text-muted-foreground text-center";
const EMPTY_ICON_CLASSES =
  "rukh-document-empty-state__icon inline-flex items-center justify-center w-[46px] h-[46px] mb-[13px] rounded-[13px] bg-primary-soft text-primary text-[21px]";

export function DocumentDashboard({
  library, editorOpen, mobileLibraryOpen, canContinueEditing, continueEditing, canAccessLibrary, authLoading, authError, busy, notice,
  createNewDocument, uploadSourceDocument, openSourceDocument, downloadSourceDocument, openArtifact, downloadArtifactFile, removeSourceDocument,
}: DocumentDashboardProps) {
  const { libraryView, setLibraryView, documentsLoading, documentsError, libraryLoading, libraryError,
    filteredLibraryItems, documentSearch, setDocumentSearch } = library;
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  return (
    <section
      className="rukh-document-dashboard flex flex-col min-w-0 min-h-0 w-full h-full gap-[22px] px-[clamp(22px,3vw,44px)] pt-[34px] pb-[30px] overflow-auto bg-background text-foreground font-sans antialiased max-[900px]:h-auto max-[900px]:min-h-[calc(100dvh-64px)] max-[900px]:px-4 max-[900px]:pt-6 max-[900px]:pb-[calc(30px+env(safe-area-inset-bottom))] max-[900px]:overflow-visible max-[900px]:gap-[18px]"
      aria-label="Writing Assistant documents"
      hidden={editorOpen}
      aria-hidden={mobileLibraryOpen ? true : undefined}
    >
      <input
        ref={uploadInputRef}
        className="rukh-document-upload-input hidden"
        type="file"
        accept=".txt,.docx,.pdf"
        aria-label="Upload a document file"
        onChange={uploadSourceDocument}
      />
      <header className="rukh-documents-heading flex items-end justify-between gap-6 min-w-0 max-[900px]:grid max-[900px]:items-start max-[900px]:gap-[17px]">
        <div>
          <p className="rukh-documents-eyebrow m-0 mb-[7px] text-primary text-[9px] font-bold tracking-[0.13em]">WRITING ASSISTANT</p>
          <h1 className="m-0 text-foreground text-[clamp(25px,2vw,30px)] font-bold tracking-[-0.045em] leading-[1.15] max-[560px]:text-[25px]">
            {libraryView === "documents" ? "Documents" : libraryView === "history" ? "Version history" : "Trash"}
          </h1>
          <p className="m-0 mt-2 text-muted-foreground text-[12px] leading-[1.6]">
            {libraryView === "documents"
              ? "Your drafts and saved files, together in one place."
              : libraryView === "history"
                ? "Review earlier versions of your writing."
                : "Manage documents removed from your active workspace."}
          </p>
        </div>
        {libraryView === "documents" && (
          <div className="rukh-documents-actions flex items-center justify-end flex-wrap gap-[9px] max-[900px]:justify-start max-[560px]:grid max-[560px]:grid-cols-2 max-[560px]:w-full">
            {canContinueEditing && (
              <button type="button" className={DOCUMENT_BUTTON_QUIET} onClick={continueEditing}>
                Continue editing
              </button>
            )}
            <button type="button" className={DOCUMENT_BUTTON_PRIMARY} onClick={createNewDocument}>
              <span aria-hidden="true">＋</span>New document
            </button>
            <button
              type="button"
              className={DOCUMENT_BUTTON_SECONDARY}
              onClick={() => uploadInputRef.current?.click()}
              disabled={!canAccessLibrary || authLoading || Boolean(busy)}
              title={!canAccessLibrary ? "Sign in to upload files" : "Upload a document"}
            >
              <span aria-hidden="true">↑</span>{busy === "upload" ? "Uploading…" : "Upload file"}
            </button>
          </div>
        )}
      </header>
      {libraryView === "documents" ? (
        <>
          <div className="rukh-documents-toolbar flex items-center justify-between gap-4 min-w-0 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-[9px]">
            <label className="rukh-documents-search flex items-center gap-2.5 w-[min(100%,460px)] min-h-[44px] px-[13px] border border-border-strong rounded-[10px] bg-card text-muted-foreground transition-[border-color,box-shadow] duration-150 focus-within:border-primary focus-within:shadow-[0_0_0_3px_var(--rukh-accent-soft)] max-[900px]:w-full">
              <span className="text-[19px] leading-none" aria-hidden="true">⌕</span>
              <input
                type="search"
                className="w-full min-w-0 min-h-[40px] p-0 border-0 outline-none bg-transparent text-foreground text-[12px] placeholder:text-muted-foreground placeholder:opacity-80 focus-visible:outline-none focus-visible:shadow-none"
                value={documentSearch}
                onChange={event => setDocumentSearch(event.target.value)}
                placeholder="Search documents…"
                aria-label="Search documents"
              />
            </label>
            <span className="rukh-documents-count text-muted-foreground text-[10px] font-semibold whitespace-nowrap">
              {filteredLibraryItems.length} {filteredLibraryItems.length === 1 ? "document" : "documents"}
            </span>
          </div>
          {documentsError && (
            <p className="rukh-documents-message rukh-documents-message--error -mt-2 m-0 px-3 py-2.5 border border-destructive-border rounded-[9px] bg-destructive-soft text-destructive text-[11px] leading-[1.55]" role="alert">
              {documentsError}
            </p>
          )}
          {(authError || libraryError) && (
            <p className="rukh-documents-message rukh-documents-message--error -mt-2 m-0 px-3 py-2.5 border border-destructive-border rounded-[9px] bg-destructive-soft text-destructive text-[11px] leading-[1.55]" role="alert">
              {authError || libraryError}
            </p>
          )}
          {notice && (
            <p className="rukh-documents-message -mt-2 m-0 px-3 py-2.5 border border-border rounded-[9px] bg-surface-pale text-muted-foreground text-[11px] leading-[1.55]" role="status">
              {notice}
            </p>
          )}
          {authLoading || documentsLoading || libraryLoading ? (
            <div className={EMPTY_STATE_CLASSES} role="status">Loading your documents…</div>
          ) : filteredLibraryItems.length ? (
            <>
              <h2 className="rukh-documents-section-title m-0 -mb-2 text-muted-foreground text-[13px] font-semibold tracking-[-0.01em]">Earlier</h2>
              <section
                className="rukh-document-grid grid grid-cols-[repeat(auto-fill,minmax(min(100%,252px),1fr))] content-start gap-4 max-[560px]:grid-cols-[minmax(0,1fr)]"
                aria-label="Saved documents"
              >
              {filteredLibraryItems.map(item => {
                const isSource = item.kind === "source";
                const canOpen = isSource ? isEditableSourceDocument(item.source) : isTextArtifact(item.artifactItem.artifact);
                const typeLabel = isSource ? (item.source.kind?.toUpperCase() || "FILE") : "AI OUTPUT";
                const busyForItem = busy === item.id;
                const preview = item.preview.length > 180 ? item.preview.slice(0, 177) + "…" : item.preview;
                return (
                  <article
                    className="rukh-document-card flex flex-col min-w-0 min-h-[224px] p-[17px] border border-border rounded-[14px] bg-card shadow-[0_1px_2px_rgba(32,41,31,0.025)] hover:border-border-strong hover:shadow-[0_7px_20px_rgba(32,41,31,0.055)] hover:-translate-y-px max-[560px]:min-h-[208px]"
                    key={item.kind + ":" + item.id}
                  >
                    <div className="rukh-document-card__meta flex items-center justify-between gap-2.5 mb-[13px] text-muted-foreground text-[10px]">
                      <span className="rukh-document-card__file-icon inline-flex items-center justify-center w-[30px] h-[30px] rounded-[8px] bg-surface-pale text-primary text-[15px]" aria-hidden="true">▤</span>
                      <time className="ml-auto" dateTime={item.createdAt || undefined}>{formatDocumentDate(item.createdAt)}</time>
                    </div>
                    <h2 className="line-clamp-2 m-0 mb-2 text-foreground text-[14px] font-bold tracking-[-0.025em] leading-[1.45] [overflow-wrap:anywhere]" title={item.filename}>
                      {item.filename}
                    </h2>
                    <p className="rukh-document-card__preview line-clamp-3 min-h-[52px] m-0 mb-[15px] text-muted-foreground text-[11px] leading-[1.65] [overflow-wrap:anywhere]">
                      {preview}
                    </p>
                    <div className="rukh-document-card__footer flex items-center justify-between gap-[9px] mt-auto pt-3 border-t border-border">
                      <span className="rukh-document-card__type inline-flex items-center min-h-[23px] px-2 rounded-full bg-surface-pale text-muted-foreground text-[8px] font-bold tracking-[0.07em] whitespace-nowrap">
                        {typeLabel}
                      </span>
                      <div className="rukh-document-card__actions flex items-center gap-1.5">
                        <button
                          type="button"
                          className="rukh-document-card__open inline-flex items-center justify-center min-h-[32px] px-[11px] border border-border rounded-[8px] bg-card text-foreground text-[10px] font-semibold cursor-pointer hover:border-primary hover:bg-primary-soft hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={Boolean(busy)}
                          onClick={() => {
                            if (isSource) {
                              if (canOpen) void openSourceDocument(item.source);
                              else void downloadSourceDocument(item.source);
                            } else {
                              void openArtifact(item.artifactItem.artifact.id);
                            }
                          }}
                        >
                          {busyForItem ? "Working…" : canOpen ? "Open" : "Download"}
                        </button>
                        <button
                          type="button"
                          className="rukh-document-card__icon-action inline-flex items-center justify-center w-8 min-h-[32px] p-0 border border-border rounded-[8px] bg-card text-foreground text-[14px] font-semibold cursor-pointer hover:border-primary hover:bg-primary-soft hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label={"Download " + item.filename}
                          title="Download"
                          disabled={Boolean(busy)}
                          onClick={() => {
                            if (isSource) void downloadSourceDocument(item.source);
                            else void downloadArtifactFile(item.artifactItem);
                          }}
                        >
                          ↓
                        </button>
                        {isSource && (
                          <button
                            type="button"
                            className="rukh-document-card__icon-action inline-flex items-center justify-center w-8 min-h-[32px] p-0 border border-border rounded-[8px] bg-card text-foreground text-[14px] font-semibold cursor-pointer hover:border-primary hover:bg-primary-soft hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label={"Remove " + item.filename}
                            title="Remove from workspace"
                            disabled={Boolean(busy)}
                            onClick={() => void removeSourceDocument(item.source)}
                          >
                            ⌫
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
              </section>
            </>
          ) : (
            <div className={EMPTY_STATE_CLASSES}>
              <span className={EMPTY_ICON_CLASSES} aria-hidden="true">▤</span>
              <h2 className="m-0 text-foreground text-[16px] font-bold">{documentSearch.trim() ? "No matching documents" : "No documents yet"}</h2>
              <p className="max-w-[470px] m-0 mt-2 mb-4 text-muted-foreground text-[11px] leading-[1.7]">
                {documentSearch.trim()
                  ? "Try another search term or clear your search."
                  : canAccessLibrary
                    ? "Create a new document or upload a file to start your writing library."
                    : "Create a local draft now, or sign in to upload and access saved workspace files."}
              </p>
              {!documentSearch.trim() && (
                <div className="rukh-document-empty-state__actions flex items-center justify-center flex-wrap gap-[9px] max-[560px]:w-full">
                  <button type="button" className={DOCUMENT_BUTTON_PRIMARY} onClick={createNewDocument}>Create a document</button>
                  <button
                    type="button"
                    className={DOCUMENT_BUTTON_SECONDARY}
                    onClick={() => uploadInputRef.current?.click()}
                    disabled={!canAccessLibrary || authLoading}
                  >
                    Upload a file
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      ) : libraryView === "history" ? (
        <div className={EMPTY_STATE_CLASSES}>
          <span className={EMPTY_ICON_CLASSES} aria-hidden="true">◷</span>
          <h2 className="m-0 text-foreground text-[16px] font-bold">Version history is not available yet</h2>
          <p className="max-w-[470px] m-0 mt-2 mb-4 text-muted-foreground text-[11px] leading-[1.7]">
            The current workspace API stores saved copies as separate documents and does not expose earlier versions for browsing.
          </p>
          <button type="button" className={DOCUMENT_BUTTON_SECONDARY} onClick={() => setLibraryView("documents")}>Back to Documents</button>
        </div>
      ) : (
        <div className={EMPTY_STATE_CLASSES}>
          <span className={EMPTY_ICON_CLASSES} aria-hidden="true">▱</span>
          <h2 className="m-0 text-foreground text-[16px] font-bold">Trash and restore are not available yet</h2>
          <p className="max-w-[470px] m-0 mt-2 mb-4 text-muted-foreground text-[11px] leading-[1.7]">
            Removing a document hides it from the active library. The current workspace API does not expose a recoverable Trash view.
          </p>
          <button type="button" className={DOCUMENT_BUTTON_SECONDARY} onClick={() => setLibraryView("documents")}>Back to Documents</button>
        </div>
      )}
    </section>
  );
}
