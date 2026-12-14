import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { RewriteIntent, Suggestion } from "@shared/schemas/contracts";
import { getReplacementOptions } from "../../lib/suggestionAdapter";
import { Button } from "@rukh/design-system";
import {
  buildInlineSegments,
  displaySuggestionType,
} from "./suggestionDisplay";
function issueTone(type: string) {
  switch (type.toLowerCase()) {
    case "grammar":
      return {
        text: "text-[var(--writing-grammar)]",
        dot: "bg-[var(--writing-grammar)]",
      };
    case "punctuation":
    case "clarity":
      return {
        text: "text-[var(--writing-clarity)]",
        dot: "bg-[var(--writing-clarity)]",
      };
    case "spacing":
      return {
        text: "text-[var(--writing-success)]",
        dot: "bg-[var(--writing-success)]",
      };
    default:
      return {
        text: "text-[var(--writing-spelling)]",
        dot: "bg-[var(--writing-spelling)]",
      };
  }
}

export function InlineSuggestion({
  suggestion,
  close,
  apply,
  dismiss,
  rewrite,
  dialogRef,
}: {
  suggestion: Suggestion;
  close: () => void;
  apply: (replacement: string) => void;
  dismiss: () => void;
  rewrite: (intent: RewriteIntent) => void;
  dialogRef?: RefObject<HTMLSpanElement>;
}) {
  const replacement = getReplacementOptions(suggestion)[0];
  const tone = issueTone(displaySuggestionType(suggestion));
  return (
    <span
      ref={dialogRef}
      className="correction-popover left-0 gap-2.5 absolute top-[calc(100%+10px)] z-50 grid w-[min(300px,calc(100vw-32px))] rounded-[var(--rukh-radius-md)] border border-border bg-card p-[14px] font-sans text-[0.9rem] leading-[1.45] text-foreground no-underline shadow-md"
      role="dialog"
      aria-label={`Suggestion for ${suggestion.original_text}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
    >
      <Button
        type="button"
        className="popover-close w-9 h-9 inline-grid cursor-pointer place-items-center justify-self-end rounded-full border-0 bg-muted text-foreground hover:bg-border"
        aria-label="Close suggestion"
        onClick={close}
      >
        ×
      </Button>
      <span
        className={`correction-type font-extrabold inline-flex items-center gap-[7px] text-[0.77rem] tracking-[0.04em] uppercase ${tone.text}`}
      >
        <span
          className={`issue-dot w-2 h-2 inline-block rounded-full ${tone.dot}`}
          aria-hidden="true"
        />
        {displaySuggestionType(suggestion)}
      </span>
      <span className="correction-change gap-2 font-bold flex items-center [&>strong]:text-success">
        <span>{suggestion.original_text}</span>
        {replacement !== undefined ? <span aria-hidden="true">→</span> : null}
        {replacement !== undefined ? (
          <strong>{replacement || "Delete"}</strong>
        ) : null}
      </span>
      <span className="correction-copy">
        {suggestion.suggestion_reason_short_bn ??
          suggestion.explanation_bn ??
          "এই অংশটি সংশোধন করলে লেখা আরও পরিষ্কার হবে।"}
      </span>
      <span className="correction-actions gap-2.5 flex flex-wrap items-center max-[640px]:items-stretch">
        {replacement !== undefined ? (
          <Button
            type="button"
            className="button-primary button-compact px-3 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-[8px] border-0 bg-primary text-[11px] text-primary-foreground hover:bg-primary-hover max-[640px]:min-h-[44px] max-[640px]:w-full"
            aria-label={
              replacement === ""
                ? `Delete ${suggestion.original_text}`
                : undefined
            }
            onClick={() => apply(replacement)}
          >
            Apply
          </Button>
        ) : null}
        <Button
          type="button"
          className="button-secondary button-compact px-3 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card text-[11px] text-foreground hover:border-border-strong hover:bg-muted max-[640px]:min-h-[44px] max-[640px]:w-full"
          onClick={dismiss}
        >
          Ignore
        </Button>
        <Button
          type="button"
          className="text-button px-2 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[11px] text-primary hover:underline max-[640px]:min-h-[44px] max-[640px]:w-full"
          onClick={() => rewrite("clarity")}
        >
          Explain
        </Button>
      </span>
    </span>
  );
}

export function WritingCanvas({
  text,
  onTextChange,
  suggestions,
  isChecking,
  wordCount,
  sourceSummary,
  textareaRef,
  activeId,
  onHighlight,
  onClose,
  onSelectionChange,
  onApply,
  onDismiss,
  onRewrite,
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
  const dismissedSelection = useRef<{ start: number; end: number } | null>(
    null,
  );
  const focusSuggestion = useRef<string | null>(null);
  const segments = useMemo(
    () => buildInlineSegments(text, suggestions),
    [text, suggestions],
  );
  const sourceLabel = {
    hybrid: "Local + AI",
    ai: "AI",
    local: "Local",
    none: "Ready",
  }[sourceSummary];

  function closeAndReturnFocus() {
    const textarea = textareaRef.current;
    dismissedSelection.current = textarea
      ? { start: textarea.selectionStart, end: textarea.selectionEnd }
      : null;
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
    return segments.find(
      ({ suggestion }) =>
        suggestion &&
        start >= suggestion.span_start &&
        start <= suggestion.span_end,
    )?.suggestion;
  }

  function reportSelection(explicit = false) {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const { selectionStart: start, selectionEnd: end } = textarea;
    onSelectionChange(start, end);
    if (
      !explicit &&
      dismissedSelection.current?.start === start &&
      dismissedSelection.current.end === end
    )
      return;
    dismissedSelection.current = null;
    const match = suggestionAtCaret(start);
    if (match) onHighlight(match.id);
  }

  return (
    <article
      className="editor-card rukh-writing-document min-h-0 grid gap-[15px] rounded-[15px] border border-border bg-card p-[22px] max-[1200px]:p-[17px] max-[560px]:p-[14px]"
      aria-busy={isChecking}
    >
      <div className="editor-card__header flex items-start justify-between gap-[18px] max-[560px]:grid max-[560px]:gap-[9px]">
        <div>
          <p className="eyebrow m-0 mb-1.5 font-bold text-[9px] tracking-[0.12em] text-primary uppercase">
            Document
          </p>
          <h1 className="m-0 font-bold text-[clamp(18px,1.5vw,21px)] leading-[1.3] tracking-[-0.035em] text-foreground">
            Write in Bangla with context-aware review
          </h1>
          <p className="editor-card__subtitle m-0 mt-[7px] max-w-[560px] text-[11px] leading-[1.6] text-muted-foreground">
            Keep your draft in focus while spelling, grammar, clarity and flow
            suggestions stay alongside it.
          </p>
        </div>
        <p className="editor-card__status m-0 max-w-[220px] flex-none rounded-full border border-border bg-muted px-[10px] py-[7px] text-[10px] leading-[1.4] text-muted-foreground max-[560px]:max-w-full max-[560px]:justify-self-start">
          {suggestions.length
            ? `${suggestions.length} suggestions ready.`
            : "Start writing; quick checks run quietly."}
        </p>
      </div>
      <div className="editor-frame relative min-h-[clamp(420px,57vh,690px)] flex-1 overflow-hidden rounded-[12px] border border-border bg-card shadow-[inset_0_1px_2px_rgba(32,41,31,0.025)] max-[900px]:min-h-[56dvh] max-[560px]:min-h-[52dvh] dark:bg-surface-raised">
        <div ref={highlightLayer} className="editor-highlight-layer">
          {segments.map(({ key, suggestion, text: mirroredText }) => {
            if (!suggestion)
              return (
                <span key={key} aria-hidden="true">
                  {mirroredText}
                </span>
              );
            const type = displaySuggestionType(suggestion);
            return (
              <span
                key={key}
                className={`inline-issue ${type.toLowerCase()}`}
                data-issue-type={type}
              >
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
            if (
              !event.nativeEvent.isComposing &&
              event.key !== "Escape" &&
              event.key !== "F2"
            )
              reportSelection();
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
              const firstAction =
                dialogRef.current?.querySelector<HTMLButtonElement>("button");
              const match = suggestionAtCaret(
                event.currentTarget?.selectionStart,
              );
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
      <div className="editor-statusbar flex min-h-[34px] flex-wrap items-center gap-[14px] border-t border-border px-[2px] pt-[7px] text-[10px] text-muted-foreground">
        <span>{wordCount} words</span>
        <span>{text.length} characters</span>
        <span className="font-semibold ml-auto text-primary">
          {sourceLabel}
        </span>
      </div>
    </article>
  );
}
