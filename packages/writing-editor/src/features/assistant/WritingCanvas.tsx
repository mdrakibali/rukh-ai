import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { RewriteIntent, Suggestion } from "@shared/schemas/contracts";
import { getReplacementOptions } from "../../lib/suggestionAdapter";
import { buildInlineSegments, displaySuggestionType } from "./suggestionDisplay";

export function InlineSuggestion({ suggestion, close, apply, dismiss, rewrite, dialogRef }: {
  suggestion: Suggestion;
  close: () => void;
  apply: (replacement: string) => void;
  dismiss: () => void;
  rewrite: (intent: RewriteIntent) => void;
  dialogRef?: RefObject<HTMLSpanElement>;
}) {
  const replacement = getReplacementOptions(suggestion)[0];
  return (
    <span
      ref={dialogRef}
      className="correction-popover"
      role="dialog"
      aria-label={`Suggestion for ${suggestion.original_text}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
    >
      <button type="button" className="popover-close" aria-label="Close suggestion" onClick={close}>×</button>
      <span className="correction-type">
        <span className="issue-dot" aria-hidden="true" />
        {displaySuggestionType(suggestion)}
      </span>
      <span className="correction-change">
        <span>{suggestion.original_text}</span>
        {replacement !== undefined ? <span aria-hidden="true">→</span> : null}
        {replacement !== undefined ? <strong>{replacement || "Delete"}</strong> : null}
      </span>
      <span className="correction-copy">
        {suggestion.suggestion_reason_short_bn ??
          suggestion.explanation_bn ??
          "এই অংশটি সংশোধন করলে লেখা আরও পরিষ্কার হবে।"}
      </span>
      <span className="correction-actions">
        {replacement !== undefined ? (
          <button
            type="button"
            className="button-primary button-compact"
            aria-label={replacement === "" ? `Delete ${suggestion.original_text}` : undefined}
            onClick={() => apply(replacement)}
          >
            Apply
          </button>
        ) : null}
        <button type="button" className="button-secondary button-compact" onClick={dismiss}>Ignore</button>
        <button type="button" className="text-button" onClick={() => rewrite("clarity")}>Explain</button>
      </span>
    </span>
  );
}

export function WritingCanvas({
  text, onTextChange, suggestions, isChecking, wordCount, sourceSummary, textareaRef,
  activeId, onHighlight, onClose, onSelectionChange, onApply, onDismiss, onRewrite,
}: {
  text: string;
  onTextChange: (value: string) => void;
  suggestions: Suggestion[];
  isChecking: boolean;
  wordCount: number;
  sourceSummary: "local" | "ai" | "hybrid" | "none";
  textareaRef: RefObject<HTMLTextAreaElement>;
  activeId: string | null;
  onHighlight: (suggestionId: string) => void;
  onClose: () => void;
  onSelectionChange: (start: number, end: number) => void;
  onApply: (suggestion: Suggestion, replacement: string) => void;
  onDismiss: (suggestion: Suggestion) => void;
  onRewrite: (intent: RewriteIntent, suggestion?: Suggestion) => Promise<void>;
}) {
  const highlightLayer = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLSpanElement>(null);
  const dismissedSelection = useRef<{ start: number; end: number } | null>(null);
  const focusSuggestion = useRef<string | null>(null);
  const segments = useMemo(() => buildInlineSegments(text, suggestions), [text, suggestions]);
  const sourceLabel = { hybrid: "Local + AI", ai: "AI", local: "Local", none: "Ready" }[sourceSummary];

  function closeAndReturnFocus() {
    const textarea = textareaRef.current;
    dismissedSelection.current = textarea ? { start: textarea.selectionStart, end: textarea.selectionEnd } : null;
    focusSuggestion.current = null;
    onClose();
    textareaRef.current?.focus();
  }

  useEffect(() => {
    if (!activeId || focusSuggestion.current !== activeId) return;
    focusSuggestion.current = null;
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [activeId]);

  function suggestionAtCaret(start: number) {
    return segments.find(({ suggestion }) =>
      suggestion && start >= suggestion.span_start && start <= suggestion.span_end,
    )?.suggestion;
  }

  function reportSelection(explicit = false) {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const { selectionStart: start, selectionEnd: end } = textarea;
    onSelectionChange(start, end);
    if (!explicit && dismissedSelection.current?.start === start && dismissedSelection.current.end === end) return;
    dismissedSelection.current = null;
    const match = suggestionAtCaret(start);
    if (match) onHighlight(match.id);
  }

  return (
    <article className="editor-card rukh-writing-document" aria-busy={isChecking}>
      <div className="editor-card__header">
        <div>
          <p className="eyebrow">Document</p>
          <h1>Write in Bangla with context-aware review</h1>
          <p className="editor-card__subtitle">Keep your draft in focus while spelling, grammar, clarity and flow suggestions stay alongside it.</p>
        </div>
        <p className="editor-card__status">
          {suggestions.length
            ? `${suggestions.length} suggestions ready.`
            : "Start writing; quick checks run quietly."}
        </p>
      </div>
      <div className="editor-frame">
        <div ref={highlightLayer} className="editor-highlight-layer">
          {segments.map(({ key, suggestion, text: mirroredText }) => {
            if (!suggestion) return <span key={key} aria-hidden="true">{mirroredText}</span>;
            const type = displaySuggestionType(suggestion);
            return (
              <span key={key} className={`inline-issue ${type.toLowerCase()}`} data-issue-type={type}>
                <span
                  aria-hidden="true"
                  onMouseEnter={() => onHighlight(suggestion.id)}
                  onClick={() => onHighlight(suggestion.id)}
                >
                  {mirroredText}
                </span>
                {activeId === suggestion.id ? (
                  <InlineSuggestion
                    suggestion={suggestion}
                    dialogRef={dialogRef}
                    close={closeAndReturnFocus}
                    apply={(replacement) => onApply(suggestion, replacement)}
                    dismiss={() => {
                      onDismiss(suggestion);
                      closeAndReturnFocus();
                    }}
                    rewrite={(intent) => void onRewrite(intent, suggestion)}
                  />
                ) : null}
              </span>
            );
          })}
        </div>
        <textarea
          ref={textareaRef}
          className="editor-textarea"
          aria-label="Bangla editor"
          aria-keyshortcuts="F2"
          placeholder="এখানে বাংলা লেখা শুরু করুন। Rukh Writing Assistant বানান, ব্যাকরণ, স্পষ্টতা ও প্রবাহ নিয়ে পরামর্শ দেবে।"
          value={text}
          onChange={(event) => {
            dismissedSelection.current = null;
            onTextChange(event.target.value);
          }}
          onSelect={() => reportSelection()}
          onClick={() => reportSelection(true)}
          onKeyUp={(event) => {
            if (!event.nativeEvent.isComposing && event.key !== "Escape" && event.key !== "F2") reportSelection();
          }}
          onScroll={({ currentTarget }) => {
            if (!highlightLayer.current) return;
            highlightLayer.current.scrollTop = currentTarget.scrollTop;
            highlightLayer.current.scrollLeft = currentTarget.scrollLeft;
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Escape") closeAndReturnFocus();
            if (event.key === "F2") {
              const firstAction = dialogRef.current?.querySelector<HTMLButtonElement>("button");
              const match = suggestionAtCaret(event.currentTarget?.selectionStart);
              if (!firstAction && !match) return;
              event.preventDefault();
              dismissedSelection.current = null;
              if (firstAction) firstAction.focus();
              else if (match) {
                focusSuggestion.current = match.id;
                onHighlight(match.id);
              }
            }
          }}
        />
      </div>
      <div className="editor-statusbar">
        <span>{wordCount} words</span>
        <span>{text.length} characters</span>
        <span>{sourceLabel}</span>
      </div>
    </article>
  );
}
