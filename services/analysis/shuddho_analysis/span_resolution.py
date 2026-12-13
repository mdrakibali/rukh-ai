from __future__ import annotations

from shared.schemas.python_models import Suggestion, SuggestionSource
from shared.utils.spans import (
    ANCHOR_WINDOW,
    SAFE_NEAREST_RESOLUTION_CONFIDENCE,
    SENTENCE_PATTERN,
    ResolvedSentenceSpan,
    SentenceLocalMatch,
    SentenceSpan,
    build_anchor_context,
    find_sentence_local_matches,
    resolve_sentence_span,
    split_sentences,
)


def enrich_suggestions_with_text_context(
    text: str,
    suggestions: list[Suggestion],
    *,
    sentences: list[SentenceSpan] | None = None,
) -> list[Suggestion]:
    if not suggestions:
        return []

    sentences = sentences if sentences is not None else split_sentences(text)
    enriched: list[Suggestion] = []
    for suggestion in suggestions:
        sentence = _find_sentence_for_span(sentences, suggestion.span_start, suggestion.span_end)
        if sentence is None:
            enriched.append(
                suggestion.model_copy(
                    update={
                        "source_trace": suggestion.source_trace or _default_source_trace(suggestion),
                    }
                )
            )
            continue

        occurrence_index = _resolve_occurrence_index(sentence, suggestion)
        anchor_before, anchor_after = build_anchor_context(
            sentence.text,
            max(0, suggestion.span_start - sentence.start),
            max(0, suggestion.span_end - sentence.start),
        )
        enriched.append(
            suggestion.model_copy(
                update={
                    "sentence_index": sentence.sentence_index,
                    "sentence_start": sentence.start,
                    "sentence_end": sentence.end,
                    "occurrence_index": occurrence_index,
                    "anchor_before": anchor_before,
                    "anchor_after": anchor_after,
                    "source_trace": suggestion.source_trace or _default_source_trace(suggestion),
                }
            )
        )
    return enriched


def _find_sentence_for_span(
    sentences: list[SentenceSpan],
    span_start: int,
    span_end: int,
) -> SentenceSpan | None:
    for sentence in sentences:
        if sentence.start <= span_start and span_end <= sentence.end:
            return sentence
    return None


def _resolve_occurrence_index(sentence: SentenceSpan, suggestion: Suggestion) -> int | None:
    sentence_local_start = suggestion.span_start - sentence.start
    sentence_local_end = suggestion.span_end - sentence.start
    if sentence_local_start < 0 or sentence_local_end > len(sentence.text):
        return None
    if sentence.text[sentence_local_start:sentence_local_end] != suggestion.original_text:
        return None
    matches = find_sentence_local_matches(sentence.text, suggestion.original_text)
    for match in matches:
        if match.start == sentence_local_start and match.end == sentence_local_end:
            return match.occurrence_index
    return None


def _default_source_trace(suggestion: Suggestion) -> list[str]:
    if suggestion.source == SuggestionSource.RULE:
        return ["rule_engine"]
    if suggestion.source == SuggestionSource.SPELL:
        return ["spell_engine"]
    if suggestion.source == SuggestionSource.HYBRID:
        return ["hybrid_consensus"]
    return ["model_runtime"]

