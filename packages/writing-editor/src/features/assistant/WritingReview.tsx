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
      {open && <button type="button" className="review-panel-backdrop" aria-label="Dismiss writing review panel" onClick={onClose} />}
      <aside
        ref={reviewPanelRef}
        id="writing-review-panel"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-labelledby="writing-review-heading"
        className={`review-panel rukh-writing-review ${open ? "review-panel--open" : ""}`}
        aria-label="Writing review and suggestions"
      >
        <div className="review-panel__header">
          <div>
            <h2 id="writing-review-heading">Suggestions</h2>
            <p className="review-count">{suggestions.length} suggestions</p>
          </div>
          <button
            type="button"
            className="review-close"
            ref={reviewCloseRef}
            aria-label="Close writing review"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p className="review-panel__status" role="status" aria-live="polite">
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
            className="button-secondary"
            onClick={() => void onRetry()}
          >
            Retry backend
          </button>
        ) : null}
        <div
          className="review-tabs"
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
                  ? "review-tab review-tab--active"
                  : "review-tab"
              }
              onClick={() => setFilter({ value: filter, reset: filterReset })}
            >
              {label} <strong>{count}</strong>
            </button>
          ))}
        </div>
        <div className="review-actions">
          <button
            type="button"
            className="button-secondary"
            onClick={onApplySafe}
          >
            Apply safe suggestions
          </button>
          <button
            type="button"
            className="text-button"
            onClick={onDismissAll}
          >
            Dismiss all
          </button>
        </div>
        {bulkApplyResult ? (
          <p className="quiet-note" role="status">
            {bulkApplyResult}
          </p>
        ) : null}
        {filteredSuggestions.length ? (
          <div className="suggestion-list">
            {filteredSuggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className={
                  activeSuggestionId === suggestion.id
                    ? "review-suggestion review-suggestion--active"
                    : "review-suggestion"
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
          <div className="empty-state">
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
          <details className="corrected-preview">
            <summary>Corrected text preview</summary>
            <p>{correctedText}</p>
          </details>
        ) : null}
      </aside>

    </>
  );
}
