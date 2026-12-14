import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { RewriteIntent, Suggestion } from "@shared/schemas/contracts";
import { getReplacementOptions } from "../../lib/suggestionAdapter";
import { buildInlineSegments, displaySuggestionType } from "./suggestionDisplay";

function issueTone(type: string) {
  switch (type.toLowerCase()) {
    case "grammar":
      return { text: "text-[var(--writing-grammar)]", dot: "bg-[var(--writing-grammar)]" };
    case "punctuation":
    case "clarity":
      return { text: "text-[var(--writing-clarity)]", dot: "bg-[var(--writing-clarity)]" };
    case "spacing":
      return { text: "text-[var(--writing-success)]", dot: "bg-[var(--writing-success)]" };
    default:
      return { text: "text-[var(--writing-spelling)]", dot: "bg-[var(--writing-spelling)]" };
  }
}

export function InlineSuggestion({ suggestion, close, apply, dismiss, rewrite, dialogRef }: {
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
      className="correction-popover absolute left-0 top-[calc(100%+10px)] z-50 grid gap-2.5 w-[min(300px,calc(100vw-32px))] p-[14px] border border-border rounded-[var(--rukh-radius-md)] bg-card shadow-md font-sans text-[0.9rem] leading-[1.45] no-underline text-foreground"
      role="dialog"
      aria-label={`Suggestion for ${suggestion.original_text}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
    >
      <button
        type="button"
        className="popover-close inline-grid place-items-center justify-self-end w-9 h-9 border-0 rounded-full bg-muted text-foreground cursor-pointer hover:bg-border"
        aria-label="Close suggestion"
        onClick={close}
      >
        ×
      </button>
      <span className={`correction-type inline-flex items-center gap-[7px] text-[0.77rem] font-extrabold uppercase tracking-[0.04em] ${tone.text}`}>
        <span className={`issue-dot inline-block w-2 h-2 rounded-full ${tone.dot}`} aria-hidden="true" />
        {displaySuggestionType(suggestion)}
      </span>
      <span className="correction-change flex items-center gap-2 font-bold [&>strong]:text-success">
        <span>{suggestion.original_text}</span>
        {replacement !== undefined ? <span aria-hidden="true">→</span> : null}
        {replacement !== undefined ? <strong>{replacement || "Delete"}</strong> : null}
      </span>
      <span className="correction-copy">
        {suggestion.suggestion_reason_short_bn ??
          suggestion.explanation_bn ??
          "এই অংশটি সংশোধন করলে লেখা আরও পরিষ্কার হবে।"}
      </span>
      <span className="correction-actions flex items-center gap-2.5 flex-wrap max-[640px]:items-stretch">
        {replacement !== undefined ? (
          <button
            type="button"
            className="button-primary button-compact inline-flex items-center justify-center min-h-[34px] px-3 border-0 rounded-[8px] bg-primary text-primary-foreground text-[11px] font-bold cursor-pointer hover:bg-primary-hover max-[640px]:w-full max-[640px]:min-h-[44px]"
            aria-label={replacement === "" ? `Delete ${suggestion.original_text}` : undefined}
            onClick={() => apply(replacement)}
          >
            Apply
          </button>
        ) : null}
        <button
          type="button"
          className="button-secondary button-compact inline-flex items-center justify-center min-h-[34px] px-3 border border-border rounded-[8px] bg-card text-foreground text-[11px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted max-[640px]:w-full max-[640px]:min-h-[44px]"
          onClick={dismiss}
        >
          Ignore
        </button>
        <button
          type="button"
          className="text-button inline-flex items-center justify-center min-h-[34px] px-2 border-0 rounded-full bg-transparent text-primary text-[11px] font-bold cursor-pointer hover:underline max-[640px]:w-full max-[640px]:min-h-[44px]"
          onClick={() => rewrite("clarity")}
        >
          Explain
        </button>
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
    <article
      className="editor-card rukh-writing-document grid min-h-0 p-[22px] gap-[15px] border border-border rounded-[15px] bg-card max-[1200px]:p-[17px] max-[560px]:p-[14px]"
      aria-busy={isChecking}
    >
      <div className="editor-card__header flex items-start justify-between gap-[18px] max-[560px]:grid max-[560px]:gap-[9px]">
        <div>
          <p className="eyebrow m-0 mb-1.5 text-primary text-[9px] font-bold uppercase tracking-[0.12em]">Document</p>
          <h1 className="m-0 text-foreground text-[clamp(18px,1.5vw,21px)] font-bold tracking-[-0.035em] leading-[1.3]">
            Write in Bangla with context-aware review
          </h1>
          <p className="editor-card__subtitle max-w-[560px] m-0 mt-[7px] text-muted-foreground text-[11px] leading-[1.6]">
            Keep your draft in focus while spelling, grammar, clarity and flow suggestions stay alongside it.
          </p>
        </div>
        <p className="editor-card__status flex-none max-w-[220px] m-0 px-[10px] py-[7px] border border-border rounded-full bg-muted text-muted-foreground text-[10px] leading-[1.4] max-[560px]:max-w-full max-[560px]:justify-self-start">
          {suggestions.length
            ? `${suggestions.length} suggestions ready.`
            : "Start writing; quick checks run quietly."}
        </p>
      </div>
      <div className="editor-frame relative flex-1 min-h-[clamp(420px,57vh,690px)] overflow-hidden border border-border rounded-[12px] bg-card dark:bg-surface-raised shadow-[inset_0_1px_2px_rgba(32,41,31,0.025)] max-[900px]:min-h-[56dvh] max-[560px]:min-h-[52dvh]">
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
      <div className="editor-statusbar flex items-center flex-wrap gap-[14px] min-h-[34px] pt-[7px] px-[2px] border-t border-border text-muted-foreground text-[10px]">
        <span>{wordCount} words</span>
        <span>{text.length} characters</span>
        <span className="ml-auto text-primary font-semibold">{sourceLabel}</span>
      </div>
    </article>
  );
}
