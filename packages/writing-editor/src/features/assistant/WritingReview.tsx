import { useEffect, useRef, useState, type RefObject } from "react";
import type {
  RewriteIntent,
  Suggestion,
  SuggestionAlternative,
} from "@shared/schemas/contracts";
import { SuggestionCard } from "../../components/SuggestionCard";
import { canAddSuggestionToDictionary } from "../../lib/runtimeStatus";
import type { AnalysisRequestState } from "./analysisRequest";
import { getReviewStatusCopy } from "./reviewStatus";
import { displaySuggestionType } from "./suggestionDisplay";
import { Button } from "@rukh/design-system";
type ReviewFilter =
  "all" | "spelling" | "grammar" | "punctuation" | "spacing" | "clarity";

export function WritingReview({
  suggestions,
  activeSuggestionId,
  open,
  toggleRef,
  onClose,
  onHighlight,
  onApply,
  onDismiss,
  onIgnoreForever,
  onAddToDictionary,
  onRewrite,
  onApplySafe,
  onDismissAll,
  bulkApplyResult,
  status,
  analysisState,
  competitionDemoActive,
  reviewUnavailable,
  aiUnavailable,
  llmStatus,
  onRetry,
  text,
  correctedText,
  debugMode,
  filterReset,
}: {
  suggestions: Suggestion[];
  activeSuggestionId: string | null;
  open: boolean;
  toggleRef: RefObject<HTMLButtonElement>;
  onClose: () => void;
  onHighlight: (id: string) => void;
  onApply: (
    candidate: Suggestion | SuggestionAlternative,
    replacement: string,
    suggestion: Suggestion,
  ) => void;
  onDismiss: (suggestion: Suggestion) => void;
  onIgnoreForever: (suggestion: Suggestion) => void;
  onAddToDictionary: (suggestion: Suggestion) => void;
  onRewrite: (intent: RewriteIntent, suggestion?: Suggestion) => Promise<void>;
  onApplySafe: () => void;
  onDismissAll: () => void;
  bulkApplyResult: string | null;
  status: string;
  analysisState: AnalysisRequestState;
  competitionDemoActive: boolean;
  reviewUnavailable: boolean;
  aiUnavailable: boolean;
  llmStatus?: string | null;
  onRetry: () => Promise<void>;
  text: string;
  correctedText?: string;
  debugMode: boolean;
  filterReset: number;
}) {
  const [filter, setFilter] = useState({
    value: "all" as ReviewFilter,
    reset: filterReset,
  });
  const reviewFilter = filter.reset === filterReset ? filter.value : "all";
  const reviewCloseRef = useRef<HTMLButtonElement>(null);
  const suggestionCounts = {
    spelling: 0,
    grammar: 0,
    punctuation: 0,
    spacing: 0,
    clarity: 0,
  };
  for (const suggestion of suggestions) {
    const category = displaySuggestionType(suggestion).toLowerCase() as Exclude<
      ReviewFilter,
      "all"
    >;
    suggestionCounts[category] += 1;
  }
  const filteredSuggestions =
    reviewFilter === "all"
      ? suggestions
      : suggestions.filter(
          (suggestion) =>
            displaySuggestionType(suggestion).toLowerCase() === reviewFilter,
        );

  const reviewPanelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (
      !open ||
      typeof window === "undefined" ||
      typeof document === "undefined"
    )
      return;
    const panel = reviewPanelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      panel?.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),summary,[contenteditable='true'],[tabindex]:not([tabindex='-1'])",
      ) ?? [];
    const frame = window.requestAnimationFrame(() =>
      (reviewCloseRef.current ?? focusable()[0])?.focus(),
    );
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(focusable());
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    };
  }, [open, onClose, toggleRef]);
  return (
    <>
      {open && (
        <Button
          type="button"
          className="review-panel-backdrop p-0 cursor-pointer border-0"
          aria-label="Dismiss writing review panel"
          onClick={onClose}
        />
      )}
      <aside
        ref={reviewPanelRef}
        id="writing-review-panel"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-labelledby="writing-review-heading"
        className={`review-panel rukh-writing-review ${open ? "review-panel--open" : ""} min-[901px]:top-0 min-w-0 min-h-0 flex [scrollbar-width:thin] [scrollbar-color:var(--rukh-border-strong)_transparent] flex-col gap-[13px] overflow-auto border border-border bg-card min-[901px]:sticky min-[901px]:max-h-full min-[901px]:self-stretch min-[901px]:rounded-[15px] min-[901px]:p-[18px]`}
        aria-label="Writing review and suggestions"
      >
        <div className="review-panel__header gap-3 flex items-start justify-between border-b border-border pb-[13px] max-[560px]:items-center">
          <div>
            <h2
              id="writing-review-heading"
              className="m-0 font-bold text-[16px] tracking-[-0.025em] text-foreground"
            >
              Suggestions
            </h2>
            <p className="review-count m-0 mt-1 text-[10px] text-muted-foreground">
              {suggestions.length} suggestions
            </p>
          </div>
          <Button
            type="button"
            className="review-close w-9 h-9 hidden cursor-pointer items-center justify-center rounded-[9px] border border-border bg-card text-[20px] text-muted-foreground hover:bg-muted hover:text-foreground max-[900px]:inline-flex"
            ref={reviewCloseRef}
            aria-label="Close writing review"
            onClick={onClose}
          >
            ×
          </Button>
        </div>
        <p
          className="review-panel__status m-0 rounded-[10px] border border-border bg-muted px-[11px] py-[10px] text-[10px] leading-[1.55] text-muted-foreground"
          role="status"
          aria-live="polite"
        >
          {analysisState === "checking" || analysisState === "queued"
            ? analysisState === "queued"
              ? "Latest edit queued for review…"
              : "Checking your full text with AI…"
            : getReviewStatusCopy({
                suggestions: suggestions.length,
                competitionDemoActive,
                reviewUnavailable,
                aiUnavailable,
                status,
                llmStatus: llmStatus,
              })}
        </p>
        {reviewUnavailable ? (
          <Button
            type="button"
            className="button-secondary font-bold inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card px-[11px] text-[10px] text-foreground hover:border-border-strong hover:bg-muted"
            onClick={() => void onRetry()}
          >
            Retry backend
          </Button>
        ) : null}
        <div
          className="review-tabs gap-1 p-1 flex max-w-full [scrollbar-width:thin] flex-nowrap overflow-x-auto rounded-[10px] border border-border bg-muted"
          role="group"
          aria-label="Review issue categories"
        >
          {(
            [
              ["all", "All", suggestions.length],
              ["spelling", "Spelling", suggestionCounts.spelling],
              ["grammar", "Grammar", suggestionCounts.grammar],
              ["punctuation", "Punctuation", suggestionCounts.punctuation],
              ["spacing", "Spacing", suggestionCounts.spacing],
              ["clarity", "Clarity", suggestionCounts.clarity],
            ] as const
          ).map(([filter, label, count]) => (
            <Button
              key={filter}
              type="button"
              aria-pressed={reviewFilter === filter}
              className={
                reviewFilter === filter
                  ? "review-tab review-tab--active font-semibold min-h-[32px] flex-none cursor-pointer rounded-[7px] border border-border bg-card px-[10px] text-[10px] whitespace-nowrap text-primary shadow-[0_1px_2px_rgba(32,41,31,0.05)]"
                  : "review-tab font-semibold min-h-[32px] flex-none cursor-pointer rounded-[7px] border border-transparent bg-transparent px-[10px] text-[10px] whitespace-nowrap text-muted-foreground hover:text-foreground"
              }
              onClick={() => setFilter({ value: filter, reset: filterReset })}
            >
              {label}{" "}
              <strong className="font-bold ml-[3px] text-[9px]">{count}</strong>
            </Button>
          ))}
        </div>
        <div className="review-actions gap-2 flex flex-wrap items-center max-[560px]:items-stretch">
          <Button
            type="button"
            className="button-secondary font-bold inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card px-[11px] text-[10px] text-foreground hover:border-border-strong hover:bg-muted max-[640px]:min-h-[44px] max-[560px]:flex-1"
            onClick={onApplySafe}
          >
            Apply safe suggestions
          </Button>
          <Button
            type="button"
            className="text-button font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent px-[7px] text-[10px] text-primary hover:underline max-[640px]:min-h-[44px]"
            onClick={onDismissAll}
          >
            Dismiss all
          </Button>
        </div>
        {bulkApplyResult ? (
          <p
            className="quiet-note m-0 text-[12px] text-muted-foreground"
            role="status"
          >
            {bulkApplyResult}
          </p>
        ) : null}
        {filteredSuggestions.length ? (
          <div className="suggestion-list grid gap-[9px]">
            {filteredSuggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className={
                  activeSuggestionId === suggestion.id
                    ? "review-suggestion review-suggestion--active rounded-[11px] border border-primary bg-muted shadow-[0_0_0_2px_var(--rukh-accent-soft)] transition-[border-color,background-color] duration-150"
                    : "review-suggestion rounded-[11px] border border-border transition-[border-color,background-color] duration-150"
                }
                onMouseEnter={() => onHighlight(suggestion.id)}
                onFocus={() => onHighlight(suggestion.id)}
              >
                <SuggestionCard
                  suggestion={suggestion}
                  debugMode={debugMode}
                  onApply={(candidate, replacement) =>
                    onApply(candidate, replacement, suggestion)
                  }
                  onDismiss={() => onDismiss(suggestion)}
                  onIgnoreForever={() => onIgnoreForever(suggestion)}
                  onAddToDictionary={
                    canAddSuggestionToDictionary(suggestion)
                      ? () => onAddToDictionary(suggestion)
                      : undefined
                  }
                  onRewrite={(intent) => void onRewrite(intent, suggestion)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state rounded-[11px] border border-dashed border-border-strong bg-muted px-[14px] py-[22px] text-center text-[11px] leading-[1.7] text-muted-foreground">
            {analysisState === "checking" || analysisState === "queued"
              ? "Review is running. You can keep typing."
              : analysisState === "empty"
                ? "Analysis complete — no issues found."
                : analysisState === "error"
                  ? status
                  : text.trim()
                    ? "Your writing looks clear."
                    : "Suggestions will appear here as you write."}
          </div>
        )}
        {correctedText && correctedText !== text ? (
          <details className="corrected-preview p-3 rounded-[10px] border border-border bg-muted">
            <summary className="font-bold cursor-pointer text-[10px] text-primary">
              Corrected text preview
            </summary>
            <p className="m-0 mt-2.5 font-writing text-[11px] leading-[1.7] whitespace-pre-wrap text-foreground">
              {correctedText}
            </p>
          </details>
        ) : null}
      </aside>
    </>
  );
}
