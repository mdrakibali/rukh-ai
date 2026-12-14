import type { AnalyzeResponse, Suggestion } from "@shared/schemas/contracts";
import { getReplacementOptions } from "../../lib/suggestionAdapter";
import { applySuggestionTransaction } from "../../lib/suggestionTransaction";

type InlineSegment = {
  key: string;
  text: string;
  suggestion: Suggestion | null;
};

type SafeApplyResult = {
  text: string;
  applied: number;
  skipped: number;
  appliedIds: string[];
};

export function buildInlineSegments(
  text: string,
  suggestions: Suggestion[],
): InlineSegment[] {
  const ordered = suggestions
    .filter(
      (suggestion) =>
        Number.isInteger(suggestion.span_start) &&
        Number.isInteger(suggestion.span_end) &&
        suggestion.span_start >= 0 &&
        suggestion.span_end > suggestion.span_start &&
        suggestion.span_end <= text.length,
    )
    .sort((a, b) => a.span_start - b.span_start || a.span_end - b.span_end);

  const segments: InlineSegment[] = [];
  let cursor = 0;

  ordered.forEach((suggestion) => {
    if (suggestion.span_start < cursor) {
      return;
    }
    if (suggestion.span_start > cursor) {
      segments.push({
        key: `text:${cursor}:${suggestion.span_start}`,
        text: text.slice(cursor, suggestion.span_start),
        suggestion: null,
      });
    }
    segments.push({
      key: `issue:${suggestion.id}`,
      text: text.slice(suggestion.span_start, suggestion.span_end),
      suggestion,
    });
    cursor = suggestion.span_end;
  });

  if (cursor < text.length || segments.length === 0) {
    segments.push({
      key: `text:${cursor}:end`,
      text: text.slice(cursor),
      suggestion: null,
    });
  }

  return segments;
}

export function displaySuggestionType(suggestion: Suggestion): string {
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

export function describeSuggestionSources(
  suggestions: Suggestion[],
  analysis: AnalyzeResponse,
): "local" | "ai" | "hybrid" | "none" {
  if (!suggestions.length) {
    return "none";
  }
  const hasAi = suggestions.some((suggestion) => {
    const metadata = (suggestion.metadata ?? {}) as Record<string, unknown>;
    const sources = Array.isArray(metadata.sources)
      ? metadata.sources.map(String)
      : [];
    return (
      suggestion.source === "model" ||
      suggestion.source === "hybrid" ||
      suggestion.provider === "gemma" ||
      suggestion.provider === "deepseek" ||
      sources.includes("ai")
    );
  });
  const localCount = Number(analysis.local_suggestion_count ?? 0);
  const aiCount = Number(analysis.ai_suggestion_count ?? 0);
  if ((hasAi || aiCount > 0) && localCount > 0) {
    return "hybrid";
  }
  if (hasAi || aiCount > 0) {
    return "ai";
  }
  return "local";
}
export function applySafeSuggestionBatch(
  text: string,
  suggestions: Suggestion[],
): SafeApplyResult {
  const candidates = suggestions
    .filter((suggestion) => getReplacementOptions(suggestion).length > 0)
    .sort((a, b) => a.span_start - b.span_start || a.span_end - b.span_end);
  const selected: Suggestion[] = [];
  let skipped = 0;

  for (const suggestion of candidates) {
    const validSpan =
      Number.isInteger(suggestion.span_start) &&
      Number.isInteger(suggestion.span_end) &&
      suggestion.span_start >= 0 &&
      suggestion.span_end > suggestion.span_start &&
      suggestion.span_end <= text.length;
    const stale =
      !validSpan ||
      text.slice(suggestion.span_start, suggestion.span_end) !==
        suggestion.original_text;
    const overlaps = selected.some(
      (range) =>
        suggestion.span_start < range.span_end &&
        suggestion.span_end > range.span_start,
    );
    if (stale || overlaps) {
      skipped += 1;
      continue;
    }
    selected.push(suggestion);
  }

  let draft = text;
  const appliedIds: string[] = [];
  for (const suggestion of [...selected].sort(
    (a, b) => b.span_start - a.span_start,
  )) {
    const replacement = getReplacementOptions(suggestion)[0];
    if (replacement === undefined) continue;
    const transaction = applySuggestionTransaction(
      draft,
      suggestion,
      replacement,
      [],
    );
    if (!transaction.ok) {
      skipped += 1;
      continue;
    }
    draft = transaction.text;
    appliedIds.push(suggestion.id);
  }

  return { text: draft, applied: appliedIds.length, skipped, appliedIds };
}
