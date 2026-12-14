import { useRef, type ChangeEvent } from "react";
import { isTextArtifact, type SourceDocument } from "@rukh/coworker-client";
import {
  Button,
  EmptyState,
  ErrorState,
  SearchInput,
} from "@rukh/design-system";
import {
  formatDocumentDate,
  isEditableSourceDocument,
  type ArtifactItem,
} from "./libraryItems";
import type { useEditorLibrary } from "./useEditorLibrary";

interface DocumentDashboardProps {
  library: Pick<
    ReturnType<typeof useEditorLibrary>,
    | "libraryView"
    | "setLibraryView"
    | "documentsLoading"
    | "documentsError"
    | "libraryLoading"
    | "libraryError"
    | "filteredLibraryItems"
    | "documentSearch"
    | "setDocumentSearch"
  >;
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
  library,
  editorOpen,
  mobileLibraryOpen,
  canContinueEditing,
  continueEditing,
  canAccessLibrary,
  authLoading,
  authError,
  busy,
  notice,
  createNewDocument,
  uploadSourceDocument,
  openSourceDocument,
  downloadSourceDocument,
  openArtifact,
  downloadArtifactFile,
  removeSourceDocument,
}: DocumentDashboardProps) {
  const {
    libraryView,
    setLibraryView,
    documentsLoading,
    documentsError,
    libraryLoading,
    libraryError,
    filteredLibraryItems,
    documentSearch,
    setDocumentSearch,
  } = library;
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  return (
    <section
      className="rukh-document-dashboard min-w-0 min-h-0 max-[900px]:px-4 max-[900px]:pt-6 flex h-full w-full flex-col gap-[22px] overflow-auto bg-background px-[clamp(22px,3vw,44px)] pt-[34px] pb-[30px] font-sans text-foreground antialiased max-[900px]:h-auto max-[900px]:min-h-[calc(100dvh-64px)] max-[900px]:gap-[18px] max-[900px]:overflow-visible max-[900px]:pb-[calc(30px+env(safe-area-inset-bottom))]"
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
      <header className="rukh-documents-heading gap-6 min-w-0 flex items-end justify-between max-[900px]:grid max-[900px]:items-start max-[900px]:gap-[17px]">
        <div>
          <p className="rukh-documents-eyebrow m-0 font-bold mb-[7px] text-[9px] tracking-[0.13em] text-primary">
            WRITING ASSISTANT
          </p>
          <h1 className="m-0 font-bold text-[clamp(25px,2vw,30px)] leading-[1.15] tracking-[-0.045em] text-foreground max-[560px]:text-[25px]">
            {libraryView === "documents"
              ? "Documents"
              : libraryView === "history"
                ? "Version history"
                : "Trash"}
          </h1>
          <p className="m-0 mt-2 text-[12px] leading-[1.6] text-muted-foreground">
            {libraryView === "documents"
              ? "Your drafts and saved files, together in one place."
              : libraryView === "history"
                ? "Review earlier versions of your writing."
                : "Manage documents removed from your active workspace."}
          </p>
        </div>
        {libraryView === "documents" && (
          <div className="rukh-documents-actions flex flex-wrap items-center justify-end gap-[9px] max-[900px]:justify-start max-[560px]:grid max-[560px]:w-full max-[560px]:grid-cols-2">
            {canContinueEditing && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rukh-document-button rukh-document-button--quiet max-[560px]:col-span-full max-[560px]:w-full"
                onClick={continueEditing}
              >
                Continue editing
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              className="rukh-document-button rukh-document-button--primary max-[560px]:w-full"
              onClick={createNewDocument}
            >
              <span aria-hidden="true">＋</span>New document
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="rukh-document-button rukh-document-button--secondary hover:bg-surface-pale max-[560px]:w-full"
              onClick={() => uploadInputRef.current?.click()}
              disabled={!canAccessLibrary || authLoading || Boolean(busy)}
              title={
                !canAccessLibrary
                  ? "Sign in to upload files"
                  : "Upload a document"
              }
            >
              <span aria-hidden="true">↑</span>
              {busy === "upload" ? "Uploading…" : "Upload file"}
            </Button>
          </div>
        )}
      </header>
      {libraryView === "documents" ? (
        <>
          <div className="rukh-documents-toolbar gap-4 min-w-0 flex items-center justify-between max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-[9px]">
            <SearchInput
              containerClassName="w-[min(100%,460px)] max-[900px]:w-full"
              type="search"
              value={documentSearch}
              onChange={(event) => setDocumentSearch(event.target.value)}
              placeholder="Search documents…"
              aria-label="Search documents"
            />
            <span className="rukh-documents-count font-semibold text-[10px] whitespace-nowrap text-muted-foreground">
              {filteredLibraryItems.length}{" "}
              {filteredLibraryItems.length === 1 ? "document" : "documents"}
            </span>
          </div>
          {documentsError && (
            <ErrorState className="rukh-documents-message rukh-documents-message--error -mt-2 px-3 py-2.5 text-ui-xs leading-[1.55]">
              {documentsError}
            </ErrorState>
          )}
          {(authError || libraryError) && (
            <ErrorState className="rukh-documents-message rukh-documents-message--error -mt-2 px-3 py-2.5 text-ui-xs leading-[1.55]">
              {authError || libraryError}
            </ErrorState>
          )}
          {notice && (
            <p
              className="rukh-documents-message -mt-2 m-0 px-3 py-2.5 rounded-[9px] border border-border bg-surface-pale text-[11px] leading-[1.55] text-muted-foreground"
              role="status"
            >
              {notice}
            </p>
          )}
          {authLoading || documentsLoading || libraryLoading ? (
            <EmptyState role="status" title="Loading your documents…" />
          ) : filteredLibraryItems.length ? (
            <>
              <h2 className="rukh-documents-section-title m-0 -mb-2 font-semibold text-[13px] tracking-[-0.01em] text-muted-foreground">
                Earlier
              </h2>
              <section
                className="rukh-document-grid gap-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,252px),1fr))] content-start max-[560px]:grid-cols-[minmax(0,1fr)]"
                aria-label="Saved documents"
              >
                {filteredLibraryItems.map((item) => {
                  const isSource = item.kind === "source";
                  const canOpen = isSource
                    ? isEditableSourceDocument(item.source)
                    : isTextArtifact(item.artifactItem.artifact);
                  const typeLabel = isSource
                    ? item.source.kind?.toUpperCase() || "FILE"
                    : "AI OUTPUT";
                  const busyForItem = busy === item.id;
                  const preview =
                    item.preview.length > 180
                      ? item.preview.slice(0, 177) + "…"
                      : item.preview;
                  return (
                    <article
                      className="rukh-document-card min-w-0 flex min-h-[224px] flex-col rounded-[14px] border border-border bg-card p-[17px] shadow-[0_1px_2px_rgba(32,41,31,0.025)] hover:-translate-y-px hover:border-border-strong hover:shadow-[0_7px_20px_rgba(32,41,31,0.055)] max-[560px]:min-h-[208px]"
                      key={item.kind + ":" + item.id}
                    >
                      <div className="rukh-document-card__meta gap-2.5 mb-[13px] flex items-center justify-between text-[10px] text-muted-foreground">
                        <span
                          className="rukh-document-card__file-icon inline-flex h-[30px] w-[30px] items-center justify-center rounded-[8px] bg-surface-pale text-[15px] text-primary"
                          aria-hidden="true"
                        >
                          ▤
                        </span>
                        <time
                          className="ml-auto"
                          dateTime={item.createdAt || undefined}
                        >
                          {formatDocumentDate(item.createdAt)}
                        </time>
                      </div>
                      <h2
                        className="m-0 mb-2 font-bold line-clamp-2 text-[14px] leading-[1.45] tracking-[-0.025em] [overflow-wrap:anywhere] text-foreground"
                        title={item.filename}
                      >
                        {item.filename}
                      </h2>
                      <p className="rukh-document-card__preview m-0 mb-[15px] line-clamp-3 min-h-[52px] text-[11px] leading-[1.65] [overflow-wrap:anywhere] text-muted-foreground">
                        {preview}
                      </p>
                      <div className="rukh-document-card__footer pt-3 mt-auto flex items-center justify-between gap-[9px] border-t border-border">
                        <span className="rukh-document-card__type px-2 font-bold inline-flex min-h-[23px] items-center rounded-full bg-surface-pale text-[8px] tracking-[0.07em] whitespace-nowrap text-muted-foreground">
                          {typeLabel}
                        </span>
                        <div className="rukh-document-card__actions gap-1.5 flex items-center">
                          <button
                            type="button"
                            className="rukh-document-card__open font-semibold inline-flex min-h-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card px-[11px] text-[10px] text-foreground hover:border-primary hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={Boolean(busy)}
                            onClick={() => {
                              if (isSource) {
                                if (canOpen)
                                  void openSourceDocument(item.source);
                                else void downloadSourceDocument(item.source);
                              } else {
                                void openArtifact(
                                  item.artifactItem.artifact.id,
                                );
                              }
                            }}
                          >
                            {busyForItem
                              ? "Working…"
                              : canOpen
                                ? "Open"
                                : "Download"}
                          </button>
                          <button
                            type="button"
                            className="rukh-document-card__icon-action w-8 p-0 font-semibold inline-flex min-h-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card text-[14px] text-foreground hover:border-primary hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                            aria-label={"Download " + item.filename}
                            title="Download"
                            disabled={Boolean(busy)}
                            onClick={() => {
                              if (isSource)
                                void downloadSourceDocument(item.source);
                              else void downloadArtifactFile(item.artifactItem);
                            }}
                          >
                            ↓
                          </button>
                          {isSource && (
                            <button
                              type="button"
                              className="rukh-document-card__icon-action w-8 p-0 font-semibold inline-flex min-h-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card text-[14px] text-foreground hover:border-primary hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                              aria-label={"Remove " + item.filename}
                              title="Remove from workspace"
                              disabled={Boolean(busy)}
                              onClick={() =>
                                void removeSourceDocument(item.source)
                              }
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
            <EmptyState
              icon={<span aria-hidden="true">▤</span>}
              title={
                documentSearch.trim()
                  ? "No matching documents"
                  : "No documents yet"
              }
              description={
                documentSearch.trim()
                  ? "Try another search term or clear your search."
                  : canAccessLibrary
                    ? "Create a new document or upload a file to start your writing library."
                    : "Create a local draft now, or sign in to upload and access saved workspace files."
              }
            >
              {!documentSearch.trim() && (
                <div className="rukh-document-empty-state__actions flex flex-wrap items-center justify-center gap-[9px] max-[560px]:w-full">
                  <Button
                    type="button"
                    size="sm"
                    className="rukh-document-button rukh-document-button--primary max-[560px]:w-full"
                    onClick={createNewDocument}
                  >
                    Create a document
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="rukh-document-button rukh-document-button--secondary hover:bg-surface-pale max-[560px]:w-full"
                    onClick={() => uploadInputRef.current?.click()}
                    disabled={!canAccessLibrary || authLoading}
                  >
                    Upload a file
                  </Button>
                </div>
              )}
            </EmptyState>
          )}
        </>
      ) : libraryView === "history" ? (
        <EmptyState
          icon={<span aria-hidden="true">◷</span>}
          title="Version history is not available yet"
          description="The current workspace API stores saved copies as separate documents and does not expose earlier versions for browsing."
        >
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="rukh-document-button rukh-document-button--secondary hover:bg-surface-pale"
            onClick={() => setLibraryView("documents")}
          >
            Back to Documents
          </Button>
        </EmptyState>
      ) : (
        <EmptyState
          icon={<span aria-hidden="true">▱</span>}
          title="Trash and restore are not available yet"
          description="Removing a document hides it from the active library. The current workspace API does not expose a recoverable Trash view."
        >
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="rukh-document-button rukh-document-button--secondary hover:bg-surface-pale"
            onClick={() => setLibraryView("documents")}
          >
            Back to Documents
          </Button>
        </EmptyState>
      )}
    </section>
  );
}
