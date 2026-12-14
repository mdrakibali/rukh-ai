import type {
  RewriteIntent,
  Suggestion,
  SuggestionAlternative,
} from "@shared/schemas/contracts";
import { getReplacementOptions } from "../lib/suggestionAdapter";

interface SuggestionCardProps {
  suggestion: Suggestion;
  debugMode?: boolean;
  onApply: (
    candidate: Suggestion | SuggestionAlternative,
    replacement: string,
  ) => void;
  onDismiss: () => void;
  onIgnoreForever: () => void;
  onAddToDictionary?: () => void;
  onRewrite: (intent: RewriteIntent) => void;
  position?: number;
  total?: number;
}

function categoryTone(category: string) {
  switch (category) {
    case "grammar":
      return {
        border: "border-l-[3px] border-l-[var(--writing-grammar)]",
        text: "text-[var(--writing-grammar)]",
        dot: "bg-[var(--writing-grammar)]",
      };
    case "clarity":
    case "punctuation":
      return {
        border: "border-l-[3px] border-l-[var(--writing-clarity)]",
        text: "text-[var(--writing-clarity)]",
        dot: "bg-[var(--writing-clarity)]",
      };
    case "spacing":
      return {
        border: "border-l-[3px] border-l-[var(--writing-success)]",
        text: "text-[var(--writing-success)]",
        dot: "bg-[var(--writing-success)]",
      };
    default:
      return {
        border: "border-l-[3px] border-l-[var(--writing-spelling)]",
        text: "text-[var(--writing-spelling)]",
        dot: "bg-[var(--writing-spelling)]",
      };
  }
}

export function SuggestionCard({
  suggestion,
  debugMode = false,
  onApply,
  onDismiss,
  onIgnoreForever,
  onAddToDictionary,
  onRewrite,
}: SuggestionCardProps) {
  const primaryExplanation =
    suggestion.suggestion_reason_short_bn ??
    suggestion.explanation_bn ??
    suggestion.explanation_en;
  const replacementOptions = getReplacementOptions(suggestion);
  const alternatives = Array.isArray(suggestion.alternatives)
    ? suggestion.alternatives
    : [];
  const rewriteIntents = Array.isArray(suggestion.rewrite_intents)
    ? suggestion.rewrite_intents
    : [];
  const sourceTrace = Array.isArray(suggestion.source_trace)
    ? suggestion.source_trace
    : [];
  const primaryReplacement = replacementOptions[0] ?? "";
  const hasReplacement = replacementOptions.length > 0;
  const suggestionType = displaySuggestionType(suggestion);
  const category = suggestionType.toLowerCase();
  const tone = categoryTone(category);

  return (
    <article
      className={`suggestion-card grid gap-2.5 p-[13px] border-0 rounded-[11px] bg-transparent ${tone.border}`}
      data-category={category}
    >
      <div className="suggestion-card__header flex items-center justify-between gap-2">
        <span className={`suggestion-card__type inline-flex items-center gap-[7px] text-[10px] font-bold uppercase tracking-[0.04em] ${tone.text}`}>
          <span className={`issue-dot inline-block w-2 h-2 rounded-full ${tone.dot}`} aria-hidden="true" />
          {suggestionType}
        </span>
        <span className="chip suggestion-card__source inline-flex items-center px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[9px] font-semibold">
          {displaySuggestionSource(suggestion)}
        </span>
      </div>

      <div className="suggestion-card__change flex items-center flex-wrap gap-[7px] text-[12px] font-bold leading-[1.6]">
        <span className="text-muted-foreground line-through [text-decoration-color:var(--writing-spelling)]">
          {suggestion.original_text}
        </span>
        {hasReplacement ? <span aria-hidden="true">→</span> : null}
        {hasReplacement ? <strong className="text-success font-bold">{primaryReplacement || "Delete"}</strong> : null}
      </div>

      <p className="suggestion-card__summary m-0 text-muted-foreground text-[10px] leading-[1.65]">{primaryExplanation}</p>

      <div className="suggestion-card__footer flex items-center flex-wrap gap-[7px]">
        {hasReplacement ? (
          <button
            type="button"
            className="button-primary inline-flex items-center justify-center min-h-[32px] px-[11px] border-0 rounded-[8px] bg-primary text-primary-foreground text-[10px] font-bold cursor-pointer hover:bg-primary-hover"
            onClick={() => onApply(suggestion, primaryReplacement)}
          >
            Apply
          </button>
        ) : null}
        <button
          type="button"
          className="button-secondary inline-flex items-center justify-center min-h-[32px] px-[11px] border border-border rounded-[8px] bg-card text-foreground text-[10px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
          onClick={onDismiss}
        >
          Ignore
        </button>
        <details className="explain-details text-[10px] text-muted-foreground">
          <summary className="cursor-pointer">Explain</summary>
          <p className="m-0 mt-1">{suggestion.explanation_bn || suggestion.explanation_en}</p>
        </details>
        <details className="suggestion-menu relative">
          <summary className="cursor-pointer list-none px-1.5 py-1 rounded text-muted-foreground hover:bg-muted" aria-label="More options">
            •••
          </summary>
          <div className="suggestion-menu__content flex flex-wrap gap-1.5 mt-1">
            <button
              type="button"
              className="text-button inline-flex items-center min-h-[30px] px-1.5 border-0 bg-transparent text-primary text-[10px] font-bold cursor-pointer hover:underline"
              onClick={onIgnoreForever}
            >
              Ignore forever
            </button>
            {onAddToDictionary ? (
              <button
                type="button"
                className="text-button inline-flex items-center min-h-[30px] px-1.5 border-0 bg-transparent text-primary text-[10px] font-bold cursor-pointer hover:underline"
                onClick={onAddToDictionary}
              >
                Add to dictionary
              </button>
            ) : null}
          </div>
        </details>
      </div>

      {alternatives.length > 0 ? (
        <details className="suggestion-card__details text-muted-foreground text-[10px]">
          <summary className="cursor-pointer">Other replacements</summary>
          <div className="suggestion-card__alternatives grid gap-2 mt-2">
            {alternatives.map((alternative) => (
              <div
                key={alternative.id}
                className="suggestion-card__alternative grid gap-1"
              >
                <div className="suggestion-card__options flex items-center flex-wrap gap-2">
                  {(alternative.replacement_options ?? []).map((option) => (
                    <button
                      key={`${alternative.id}:${option}`}
                      type="button"
                      className="button-secondary inline-flex items-center justify-center min-h-[30px] px-2.5 border border-border rounded-[8px] bg-card text-foreground text-[10px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
                      onClick={() => onApply(alternative, option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <p className="m-0">
                  {alternative.explanation_bn || alternative.explanation_en}
                </p>
              </div>
            ))}
          </div>
        </details>
      ) : null}

      {rewriteIntents.length ? (
        <div className="suggestion-card__rewrite-row flex items-center flex-wrap gap-2">
          {rewriteIntents.map((intent) => (
            <button
              key={intent}
              type="button"
              className="button-secondary button-compact inline-flex items-center justify-center min-h-[30px] px-2.5 border border-border rounded-[8px] bg-card text-foreground text-[10px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
              onClick={() => onRewrite(intent)}
            >
              {rewriteIntentLabel(intent)}
            </button>
          ))}
        </div>
      ) : null}


      {debugMode ? (
        <details className="suggestion-card__details text-muted-foreground text-[10px]">
          <summary className="cursor-pointer">Debug details</summary>
          <p className="m-0 mt-1">confidence: {Math.round(suggestion.confidence * 100)}%</p>
          <p className="m-0">source: {suggestion.source}</p>
          <p className="m-0">severity: {suggestion.severity}</p>
          <p className="m-0">provider: {suggestion.provider ?? "local"}</p>
          {suggestion.metadata ? <p className="m-0">metadata: {JSON.stringify(suggestion.metadata)}</p> : null}
          <p className="m-0">
            span: {suggestion.span_start}–{suggestion.span_end}
          </p>
          {sourceTrace.length ? (
            <p className="m-0">source_trace: {sourceTrace.join(" → ")}</p>
          ) : null}
        </details>
      ) : null}
    </article>
  );
}

function displaySuggestionType(suggestion: Suggestion): string {
  const value =
    `${suggestion.ui_group ?? suggestion.category ?? suggestion.subtype}`.toLowerCase();
  if (value.includes("punctuation")) {
    return "Punctuation";
  }
  if (value.includes("spacing") || value.includes("space")) {
    return "Spacing";
  }
  if (value.includes("grammar")) {
    return "Grammar";
  }
  if (
    value.includes("clarity") ||
    value.includes("style") ||
    value.includes("tone") ||
    value.includes("register")
  ) {
    return "Clarity";
  }
  return "Spelling";
}

function rewriteIntentLabel(intent: RewriteIntent): string {
  switch (intent) {
    case "clarity":
      return "Clarity";
    case "formal":
      return "Formal";
    case "concise":
      return "Shorter";
    case "friendly":
      return "Simpler";
    case "professional":
      return "Professional";
    default:
      return intent;
  }
}

function displaySuggestionSource(suggestion: Suggestion): string {
  if (suggestion.source === "hybrid") {
    return "Local + AI";
  }
  if (suggestion.source === "model") {
    return "AI";
  }
  if (suggestion.source === "demo_fixture") {
    return "Prepared demo annotation";
  }
  return "Local rule";
}
