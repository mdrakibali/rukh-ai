import { useEffect, useRef, useState, type RefObject } from "react";
import type { RewriteIntent, Suggestion, SuggestionAlternative } from "@shared/schemas/contracts";
import { SuggestionCard } from "../../components/SuggestionCard";
import { canAddSuggestionToDictionary } from "../../lib/runtimeStatus";
import type { AnalysisRequestState } from "./analysisRequest";
import { getReviewStatusCopy } from "./reviewStatus";
import { displaySuggestionType } from "./suggestionDisplay";

type ReviewFilter = "all" | "spelling" | "grammar" | "punctuation" | "spacing" | "clarity";

export function WritingReview({
  suggestions, activeSuggestionId, open, toggleRef, onClose, onHighlight, onApply,
  onDismiss, onIgnoreForever, onAddToDictionary, onRewrite, onApplySafe, onDismissAll,
  bulkApplyResult, status, analysisState, competitionDemoActive, reviewUnavailable,
  aiUnavailable, llmStatus, onRetry, text, correctedText, debugMode, filterReset,
}: {
  suggestions: Suggestion[];
  activeSuggestionId: string | null;
  open: boolean;
  toggleRef: RefObject<HTMLButtonElement>;
  onClose: () => void;
  onHighlight: (id: string) => void;
  onApply: (candidate: Suggestion | SuggestionAlternative, replacement: string, suggestion: Suggestion) => void;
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
  const [filter, setFilter] = useState({ value: "all" as ReviewFilter, reset: filterReset });
  const reviewFilter = filter.reset === filterReset ? filter.value : "all";
  const reviewCloseRef = useRef<HTMLButtonElement>(null);
  const suggestionCounts = { spelling: 0, grammar: 0, punctuation: 0, spacing: 0, clarity: 0 };
  for (const suggestion of suggestions) {
    const category = displaySuggestionType(suggestion).toLowerCase() as Exclude<ReviewFilter, "all">;
    suggestionCounts[category] += 1;
  }
  const filteredSuggestions = reviewFilter === "all" ? suggestions : suggestions.filter(
    (suggestion) => displaySuggestionType(suggestion).toLowerCase() === reviewFilter,
  );

  const reviewPanelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open || typeof window === "undefined" || typeof document === "undefined") return;
    const panel = reviewPanelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () => panel?.querySelectorAll<HTMLElement>(
      "a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),summary,[contenteditable='true'],[tabindex]:not([tabindex='-1'])"
    ) ?? [];
    const frame = window.requestAnimationFrame(() => (reviewCloseRef.current ?? focusable()[0])?.focus());
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(focusable());
      if (!items.length) { event.preventDefault(); return; }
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
        <button
          type="button"
          className="review-panel-backdrop border-0 p-0 cursor-pointer"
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
        className={`review-panel rukh-writing-review ${open ? "review-panel--open" : ""} min-[901px]:sticky min-[901px]:top-0 min-[901px]:self-stretch min-[901px]:max-h-full min-[901px]:p-[18px] min-[901px]:rounded-[15px] min-w-0 min-h-0 flex flex-col gap-[13px] overflow-auto border border-border bg-card [scrollbar-width:thin] [scrollbar-color:var(--rukh-border-strong)_transparent]`}
        aria-label="Writing review and suggestions"
      >
        <div className="review-panel__header flex items-start justify-between gap-3 pb-[13px] border-b border-border max-[560px]:items-center">
          <div>
            <h2 id="writing-review-heading" className="m-0 text-foreground text-[16px] font-bold tracking-[-0.025em]">
              Suggestions
            </h2>
            <p className="review-count m-0 mt-1 text-muted-foreground text-[10px]">{suggestions.length} suggestions</p>
          </div>
          <button
            type="button"
            className="review-close hidden max-[900px]:inline-flex items-center justify-center w-9 h-9 border border-border rounded-[9px] bg-card text-muted-foreground text-[20px] cursor-pointer hover:bg-muted hover:text-foreground"
            ref={reviewCloseRef}
            aria-label="Close writing review"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p className="review-panel__status m-0 px-[11px] py-[10px] border border-border rounded-[10px] bg-muted text-muted-foreground text-[10px] leading-[1.55]" role="status" aria-live="polite">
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
          <button
            type="button"
            className="button-secondary inline-flex items-center justify-center min-h-[36px] px-[11px] border border-border rounded-[8px] bg-card text-foreground text-[10px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
            onClick={() => void onRetry()}
          >
            Retry backend
          </button>
        ) : null}
        <div
          className="review-tabs flex flex-nowrap gap-1 max-w-full p-1 overflow-x-auto border border-border rounded-[10px] bg-muted [scrollbar-width:thin]"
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
            <button
              key={filter}
              type="button"
              aria-pressed={reviewFilter === filter}
              className={
                reviewFilter === filter
                  ? "review-tab review-tab--active flex-none min-h-[32px] px-[10px] border border-border rounded-[7px] bg-card text-primary text-[10px] font-semibold whitespace-nowrap shadow-[0_1px_2px_rgba(32,41,31,0.05)] cursor-pointer"
                  : "review-tab flex-none min-h-[32px] px-[10px] border border-transparent rounded-[7px] bg-transparent text-muted-foreground text-[10px] font-semibold whitespace-nowrap cursor-pointer hover:text-foreground"
              }
              onClick={() => setFilter({ value: filter, reset: filterReset })}
            >
              {label} <strong className="ml-[3px] text-[9px] font-bold">{count}</strong>
            </button>
          ))}
        </div>
        <div className="review-actions flex items-center flex-wrap gap-2 max-[560px]:items-stretch">
          <button
            type="button"
            className="button-secondary inline-flex items-center justify-center min-h-[36px] px-[11px] border border-border rounded-[8px] bg-card text-foreground text-[10px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted max-[560px]:flex-1 max-[640px]:min-h-[44px]"
            onClick={onApplySafe}
          >
            Apply safe suggestions
          </button>
          <button
            type="button"
            className="text-button inline-flex items-center justify-center min-h-[34px] px-[7px] border-0 rounded-full bg-transparent text-primary text-[10px] font-bold cursor-pointer hover:underline max-[640px]:min-h-[44px]"
            onClick={onDismissAll}
          >
            Dismiss all
          </button>
        </div>
        {bulkApplyResult ? (
          <p className="quiet-note m-0 text-muted-foreground text-[12px]" role="status">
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
                    ? "review-suggestion review-suggestion--active border border-primary rounded-[11px] bg-muted shadow-[0_0_0_2px_var(--rukh-accent-soft)] transition-[border-color,background-color] duration-150"
                    : "review-suggestion border border-border rounded-[11px] transition-[border-color,background-color] duration-150"
                }
                onMouseEnter={() =>
                  onHighlight(suggestion.id)
                }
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
                  onRewrite={(intent) =>
                    void onRewrite(intent, suggestion)
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state px-[14px] py-[22px] border border-dashed border-border-strong rounded-[11px] bg-muted text-muted-foreground text-[11px] leading-[1.7] text-center">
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
        {correctedText &&
        correctedText !== text ? (
          <details className="corrected-preview p-3 border border-border rounded-[10px] bg-muted">
            <summary className="text-primary text-[10px] font-bold cursor-pointer">Corrected text preview</summary>
            <p className="m-0 mt-2.5 text-foreground font-writing text-[11px] leading-[1.7] whitespace-pre-wrap">{correctedText}</p>
          </details>
        ) : null}
      </aside>

    </>
  );
}
