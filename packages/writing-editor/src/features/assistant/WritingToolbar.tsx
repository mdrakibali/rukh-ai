import { Button } from "@rukh/design-system";
import type { FriendlyStatus } from "./reviewStatus";

const RUNTIME_CHIP_TONES: Record<FriendlyStatus["tone"], string> = {
  ok: "text-success bg-success-soft border-success-border",
  warn: "text-warning bg-warning-soft border-warning-border",
  error: "text-destructive bg-destructive-soft border-destructive-border",
  info: "text-primary bg-primary-soft border-border-strong",
};

export function WritingToolbar({
  documentTitle,
  friendlyStatus,
  wordCount,
  openSettings,
  competitionDemoActive,
  handleTryOwnText,
  handleCheckWriting,
  isChecking,
  hasText,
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
    <header className="app-header rukh-writing-toolbar h-16 gap-4 px-6 max-[900px]:top-0 max-[900px]:px-3 max-[900px]:py-2 max-[560px]:gap-2 flex min-h-[64px] flex-[0_0_64px] items-center justify-between border-b border-border bg-background max-[900px]:sticky max-[900px]:z-10 max-[900px]:h-auto max-[900px]:min-h-[60px] max-[900px]:flex-wrap max-[560px]:items-start">
      <div
        className="brand-text min-w-0 grid gap-[3px] max-[560px]:flex-[1_1_100%]"
        aria-label="Rukh Writing Assistant document"
      >
        <strong className="font-semibold overflow-hidden text-[15px] tracking-[-0.025em] text-ellipsis whitespace-nowrap text-foreground max-[640px]:text-[1.15rem]">
          {documentTitle?.trim() || "Untitled document"}
        </strong>
        <span className="text-[10px] text-muted-foreground max-[899px]:hidden">
          Multilingual Writing Studio
        </span>
      </div>
      <div
        className="header-actions min-w-0 flex flex-wrap items-center justify-end gap-[9px] max-[900px]:gap-[6px] max-[560px]:w-full max-[560px]:justify-start"
        aria-label="Document review actions"
      >
        <span
          className={`runtime-chip runtime-chip--${friendlyStatus.tone} font-semibold inline-flex min-h-[29px] items-center rounded-full border px-[10px] text-[10px] whitespace-nowrap max-[640px]:hidden max-[560px]:min-h-[28px] ${RUNTIME_CHIP_TONES[friendlyStatus.tone]}`}
          role="status"
        >
          {friendlyStatus.label}
        </span>
        <span
          className="header-wordcount font-semibold text-[11px] whitespace-nowrap text-muted-foreground max-[899px]:hidden"
          aria-label="Word count"
        >
          {wordCount} words
        </span>
        <Button
          type="button"
          className="ghost-button font-semibold inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded-[9px] border border-border bg-card px-[11px] text-[11px] text-foreground hover:border-border-strong hover:bg-muted max-[640px]:min-h-[44px]"
          onClick={openSettings}
        >
          Settings
        </Button>
        {competitionDemoActive ? (
          <Button
            type="button"
            className="button-secondary header-review-button font-bold inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-[9px] border border-border bg-card px-[15px] text-[11px] text-foreground hover:border-border-strong hover:bg-muted max-[1279px]:hidden max-[640px]:min-h-[44px]"
            onClick={handleTryOwnText}
          >
            Exit demo / Try own text
          </Button>
        ) : (
          <Button
            type="button"
            className="button-primary header-review-button font-bold inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-[9px] border-0 bg-primary px-[15px] text-[11px] text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-55 max-[1279px]:hidden max-[640px]:min-h-[44px]"
            onClick={handleCheckWriting}
            disabled={isChecking || !hasText}
          >
            {isChecking ? "Checking" : "Deep AI Review"}
          </Button>
        )}
      </div>
    </header>
  );
}
