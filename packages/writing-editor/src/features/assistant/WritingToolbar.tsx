import type { FriendlyStatus } from "./reviewStatus";

const RUNTIME_CHIP_TONES: Record<FriendlyStatus["tone"], string> = {
  ok: "text-success bg-success-soft border-success-border",
  warn: "text-warning bg-warning-soft border-warning-border",
  error: "text-destructive bg-destructive-soft border-destructive-border",
  info: "text-primary bg-primary-soft border-border-strong",
};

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
    <header className="app-header rukh-writing-toolbar flex-[0_0_64px] min-h-[64px] h-16 flex items-center justify-between gap-4 px-6 border-b border-border bg-background max-[900px]:sticky max-[900px]:top-0 max-[900px]:z-10 max-[900px]:flex-wrap max-[900px]:h-auto max-[900px]:min-h-[60px] max-[900px]:px-3 max-[900px]:py-2 max-[560px]:items-start max-[560px]:gap-2">
      <div className="brand-text grid min-w-0 gap-[3px] max-[560px]:flex-[1_1_100%]" aria-label="Rukh Writing Assistant document">
        <strong className="overflow-hidden text-foreground text-[15px] font-semibold tracking-[-0.025em] text-ellipsis whitespace-nowrap max-[640px]:text-[1.15rem]">
          {documentTitle?.trim() || "Untitled document"}
        </strong>
        <span className="text-muted-foreground text-[10px] max-[899px]:hidden">Multilingual Writing Studio</span>
      </div>
      <div className="header-actions flex items-center justify-end gap-[9px] min-w-0 flex-wrap max-[900px]:gap-[6px] max-[560px]:w-full max-[560px]:justify-start" aria-label="Document review actions">
        <span
          className={`runtime-chip runtime-chip--${friendlyStatus.tone} inline-flex items-center min-h-[29px] px-[10px] rounded-full border text-[10px] font-semibold whitespace-nowrap max-[640px]:hidden max-[560px]:min-h-[28px] ${RUNTIME_CHIP_TONES[friendlyStatus.tone]}`}
          role="status"
        >
          {friendlyStatus.label}
        </span>
        <span className="header-wordcount text-muted-foreground text-[11px] font-semibold whitespace-nowrap max-[899px]:hidden" aria-label="Word count">
          {wordCount} words
        </span>
        <button
          type="button"
          className="ghost-button inline-flex items-center justify-center min-h-[36px] px-[11px] border border-border rounded-[9px] bg-card text-foreground text-[11px] font-semibold cursor-pointer hover:border-border-strong hover:bg-muted max-[640px]:min-h-[44px]"
          onClick={openSettings}
        >
          Settings
        </button>
        {competitionDemoActive ? (
          <button
            type="button"
            className="button-secondary header-review-button inline-flex items-center justify-center min-h-[38px] px-[15px] border border-border rounded-[9px] bg-card text-foreground text-[11px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted max-[1279px]:hidden max-[640px]:min-h-[44px]"
            onClick={handleTryOwnText}
          >
            Exit demo / Try own text
          </button>
        ) : (
          <button
            type="button"
            className="button-primary header-review-button inline-flex items-center justify-center min-h-[38px] px-[15px] border-0 rounded-[9px] bg-primary text-primary-foreground text-[11px] font-bold cursor-pointer hover:bg-primary-hover disabled:opacity-55 disabled:cursor-not-allowed max-[1279px]:hidden max-[640px]:min-h-[44px]"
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
