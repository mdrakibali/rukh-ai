import type { FriendlyStatus } from "./reviewStatus";

export function WritingToolbar({
  documentTitle, friendlyStatus, wordCount, openSettings, competitionDemoActive,
  handleTryOwnText, handleCheckWriting, isChecking, hasText,
}: {
  documentTitle?: string;
  friendlyStatus: FriendlyStatus;
  wordCount: number;
  openSettings: () => void;
  competitionDemoActive: boolean;
  handleTryOwnText: () => void;
  handleCheckWriting: () => void;
  isChecking: boolean;
  hasText: boolean;
}) {
  return (
    <header className="app-header rukh-writing-toolbar">
      <div className="brand-text" aria-label="Rukh Writing Assistant document">
        <strong>{documentTitle?.trim() || "Untitled document"}</strong>
        <span>Multilingual Writing Studio</span>
      </div>
      <div className="header-actions" aria-label="Document review actions">
        <span
          className={`runtime-chip runtime-chip--${friendlyStatus.tone}`}
          role="status"
        >
          {friendlyStatus.label}
        </span>
        <span className="header-wordcount" aria-label="Word count">
          {wordCount} words
        </span>
        <button
          type="button"
          className="ghost-button"
          onClick={openSettings}
        >
          Settings
        </button>
        {competitionDemoActive ? (
          <button type="button" className="button-secondary header-review-button" onClick={handleTryOwnText}>
            Exit demo / Try own text
          </button>
        ) : (
          <button
            type="button"
            className="button-primary header-review-button"
            onClick={handleCheckWriting}
            disabled={isChecking || !hasText}
          >
            {isChecking ? "Checking" : "Deep AI Review"}
          </button>
        )}
      </div>
    </header>

  );
}
