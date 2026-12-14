export const cwEyebrowClass =
  "cw-eyebrow block text-primary uppercase tracking-[0.14em] text-[10px] font-bold";

export const cwPrimaryBtnClass =
  "cw-primary inline-flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[10px] border-0 bg-primary px-4 py-3 text-[13px] font-semibold text-primary-foreground no-underline cursor-pointer transition-colors duration-150 hover:bg-primary-hover disabled:opacity-55 disabled:cursor-not-allowed";

export const cwPrimaryCompactClass =
  "cw-primary inline-flex min-h-[42px] w-auto shrink-0 items-center justify-center gap-2 rounded-[10px] border-0 bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground no-underline cursor-pointer transition-colors duration-150 hover:bg-primary-hover disabled:opacity-55 disabled:cursor-not-allowed";

export const cwSecondaryBtnClass =
  "cw-secondary inline-flex min-h-[40px] w-auto shrink-0 items-center justify-center gap-2 rounded-[9px] border border-border-strong bg-card px-3.5 py-2 text-[12px] font-semibold text-primary no-underline cursor-pointer transition-colors duration-150 hover:bg-primary-soft disabled:opacity-55 disabled:cursor-not-allowed";

export const cwTextBtnClass =
  "cw-text-button inline-flex items-center gap-1.5 border-0 bg-transparent p-0 py-1 text-left text-[12px] font-medium text-primary cursor-pointer hover:underline disabled:opacity-55 disabled:cursor-not-allowed";

export const cwErrorClass =
  "cw-error m-0 rounded-[9px] border border-destructive-border bg-destructive-soft px-3.5 py-3 text-[12px] leading-relaxed text-destructive";

export const cwNoticeClass =
  "cw-notice m-0 rounded-[9px] bg-primary-soft px-3.5 py-3 text-[12px] leading-relaxed text-primary";

export const cwFineprintClass =
  "cw-fineprint m-0 text-[11px] leading-relaxed text-muted-foreground";

export const cwMutedClass =
  "rukh-muted m-0 text-[11px] leading-relaxed text-muted-foreground";

export const cwFieldLabelClass =
  "grid gap-2 text-[12px] font-semibold text-foreground";

export const cwInputClass =
  "w-full min-w-0 min-h-[42px] rounded-[9px] border border-border-strong bg-surface-raised px-3 py-2 text-[13px] font-normal leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary max-[900px]:text-[16px]";

export const cwTextareaClass = `${cwInputClass} min-h-[80px] resize-y`;

export const cwCardClass =
  "cw-card rounded-2xl border border-border bg-card p-6 text-foreground shadow-sm max-[900px]:p-5";

export const cwComposeClass =
  "cw-compose min-w-0 rounded-2xl border border-border bg-card p-6 text-foreground shadow-sm max-[900px]:p-5";

export const cwAgentRunClass =
  "cw-agent-run rounded-[14px] border border-border bg-card p-5 text-foreground shadow-sm max-[680px]:p-4";

export const cwEmptyClass =
  "cw-empty flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center max-[680px]:min-h-[260px] max-[680px]:p-6";

export const cwLayoutClass =
  "cw-layout grid grid-cols-[minmax(280px,.9fr)_minmax(0,1.25fr)] items-start gap-5 max-[680px]:grid-cols-1";

export const cwFieldsetClass =
  "cw-agent-files m-0 grid gap-2 rounded-[10px] border border-border p-3 text-[12px] text-foreground";

export const cwActionDetailsClass =
  "cw-action-details m-0 grid grid-cols-[95px_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[12px] leading-relaxed max-[680px]:grid-cols-[75px_minmax(0,1fr)]";

export const cwDesignedPageClass =
  "rukh-designed-page mx-auto w-full max-w-[1240px] px-[50px] py-[42px] text-foreground max-[900px]:px-5 max-[900px]:py-6";

export const cwPageHeadingClass =
  "rukh-page-heading mb-8 flex items-start justify-between gap-5 max-[900px]:mb-6 max-[900px]:flex-col max-[900px]:gap-4";

export const cwProjectCardClass =
  "rukh-project-card flex min-w-0 min-h-[132px] flex-col items-start rounded-[14px] border border-border bg-card p-4 text-left text-foreground cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-raised";

export const cwHistoryListClass =
  "m-0 list-none overflow-hidden rounded-[10px] border border-border p-0";

export const cwHistoryItemBtnClass =
  "flex w-full items-center justify-between gap-5 border-0 bg-surface-raised p-4 text-left cursor-pointer hover:bg-muted aria-[pressed=true]:bg-primary-soft";

export function cwStatusClass(state?: string): string {
  const tone =
    state === "completed" || state === "succeeded"
      ? "bg-success-soft text-success"
      : state === "needs_input" || state === "awaiting_approval"
        ? "bg-warning-soft text-warning"
        : state === "failed" || state === "blocked"
          ? "bg-destructive-soft text-destructive"
          : state === "cancelled"
            ? "bg-muted text-muted-foreground"
            : "bg-primary-soft text-primary";
  return `cw-status inline-flex items-center whitespace-nowrap rounded-[5px] px-2 py-1 text-[10px] font-semibold ${tone}${state ? ` cw-status-${state}` : ""}`;
}

export const flyCodeBtnClass =
  "inline-flex min-h-[30px] items-center justify-center rounded-lg border border-code-border bg-code-panel px-2.5 py-1.5 text-[11px] font-semibold text-code-text cursor-pointer transition-colors hover:bg-code-surface disabled:opacity-45 disabled:cursor-not-allowed";

export const flyTopBtnClass =
  "inline-flex min-h-[32px] shrink-0 items-center justify-center rounded-lg border border-border bg-card px-2.5 text-[10px] font-semibold text-foreground cursor-pointer transition-colors hover:bg-muted disabled:opacity-45 disabled:cursor-not-allowed";
