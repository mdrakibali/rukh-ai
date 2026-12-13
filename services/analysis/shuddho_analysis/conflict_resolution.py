from __future__ import annotations

from collections import defaultdict
from collections.abc import Callable, Sequence

from shared.schemas.python_models import Suggestion, SuggestionAlternative, SuggestionKind, SuggestionSource
from shared.utils.text import stable_id

from .interval_selection import (
    EditCandidate,
    build_edit_candidates as _build_edit_candidates,
    weighted_interval_selection as _weighted_interval_selection,
)


def resolve_same_span_conflicts(suggestions: Sequence[Suggestion]) -> list[Suggestion]:
    if not suggestions:
        return []

    grouped: dict[tuple[int, int], list[tuple[int, Suggestion]]] = defaultdict(list)
    for index, suggestion in enumerate(suggestions):
        grouped[(suggestion.span_start, suggestion.span_end)].append((index, suggestion))

    resolved: list[tuple[int, Suggestion]] = []
    for (span_start, span_end), indexed_group in grouped.items():
        ordered_group = [
            suggestion
            for _, suggestion in sorted(
                indexed_group,
                key=lambda item: (_same_span_priority_key(item[1]), item[0]),
            )
        ]
        primary = ordered_group[0]
        primary_replacements = tuple(primary.replacement_options)
        alternatives: list[SuggestionAlternative] = []
        seen_alternatives: set[tuple[str, ...]] = {primary_replacements}

        for alternative in ordered_group[1:]:
            alternative_key = tuple(alternative.replacement_options)
            if alternative_key in seen_alternatives:
                continue
            seen_alternatives.add(alternative_key)
            alternatives.append(_to_alternative(alternative))

        resolved.append(
            (
                min(index for index, _ in indexed_group),
                primary.model_copy(
                    update={
                        "conflict_group_id": stable_id("conflict", f"{span_start}:{span_end}:{primary.original_text}"),
                        "is_primary": True,
                        "primary_reason": _primary_reason(primary, ordered_group) if alternatives else None,
                        "alternatives": alternatives,
                    }
                ),
            )
        )

    return [suggestion for _, suggestion in sorted(resolved, key=lambda item: item[0])]


def build_best_corrected_text(
    text: str,
    suggestions: Sequence[Suggestion],
    *,
    is_safe_auto_apply_suggestion: Callable[[str, Suggestion], bool],
) -> str:
    safe_suggestions = sorted(
        (
            suggestion
            for suggestion in suggestions
            if suggestion.is_primary and is_safe_auto_apply_suggestion(text, suggestion)
        ),
        key=lambda suggestion: (suggestion.span_start, suggestion.span_end, suggestion.rule_id),
    )
    if not safe_suggestions:
        return text

    candidates = _build_edit_candidates(text, safe_suggestions)
    if not candidates:
        return text

    selected = _weighted_interval_selection(candidates)
    if not selected:
        return text

    parts: list[str] = []
    cursor = 0
    for candidate in sorted(selected, key=lambda item: (item.start, item.end)):
        if candidate.start < cursor:
            continue
        parts.append(text[cursor:candidate.start])
        parts.append(candidate.replacement)
        cursor = candidate.end

    parts.append(text[cursor:])
    corrected_text = "".join(parts)
    return corrected_text if corrected_text else text


def _same_span_priority_key(suggestion: Suggestion) -> tuple[int, int, int, int, float, str]:
    kind = suggestion.suggestion_kind or SuggestionKind.NO_SUGGESTION
    kind_rank = {
        SuggestionKind.GRAMMAR_ERROR: 0,
        SuggestionKind.PUNCTUATION_ERROR: 1,
        SuggestionKind.SPACING_ERROR: 1,
        SuggestionKind.TRUE_SPELLING_ERROR: 2,
        SuggestionKind.ORTHOGRAPHY_VARIANT: 3,
        SuggestionKind.STYLE_SUGGESTION: 4,
        SuggestionKind.NAMED_ENTITY_OR_USER_WORD: 5,
        SuggestionKind.NO_SUGGESTION: 6,
    }[kind]
    source_rank = {
        SuggestionSource.HYBRID: 0,
        SuggestionSource.RULE: 1,
        SuggestionSource.SPELL: 2,
        SuggestionSource.MODEL: 3,
    }[suggestion.source]
    return (
        kind_rank,
        0 if suggestion.replacement_options else 1,
        0 if suggestion.is_contextual else 1,
        source_rank,
        -suggestion.confidence,
        suggestion.rule_id,
    )


def _primary_reason(primary: Suggestion, group: Sequence[Suggestion]) -> str | None:
    if len(group) <= 1:
        return None

    competing_kinds = {suggestion.suggestion_kind for suggestion in group[1:]}
    if primary.suggestion_kind == SuggestionKind.GRAMMAR_ERROR and competing_kinds & {
        SuggestionKind.TRUE_SPELLING_ERROR,
        SuggestionKind.ORTHOGRAPHY_VARIANT,
    }:
        return "Context here supports the agreement fix, so spelling-only variants stay as alternatives."
    if primary.suggestion_kind in {SuggestionKind.PUNCTUATION_ERROR, SuggestionKind.SPACING_ERROR}:
        return "This localized punctuation fix is the cleanest primary correction for this span."
    if primary.suggestion_kind == SuggestionKind.TRUE_SPELLING_ERROR and SuggestionKind.ORTHOGRAPHY_VARIANT in competing_kinds:
        return "The dictionary-backed spelling fix is stronger here than the orthography-only variant."
    return "This is the strongest localized correction for this exact span."


def _to_alternative(suggestion: Suggestion) -> SuggestionAlternative:
    return SuggestionAlternative(
        id=suggestion.id,
        rule_id=suggestion.rule_id,
        category=suggestion.category,
        subtype=suggestion.subtype,
        original_text=suggestion.original_text,
        replacement_options=list(suggestion.replacement_options),
        confidence=suggestion.confidence,
        explanation_bn=suggestion.explanation_bn,
        explanation_en=suggestion.explanation_en,
        source=suggestion.source,
        severity=suggestion.severity,
        feedback_key=suggestion.feedback_key,
        suggestion_kind=suggestion.suggestion_kind,
        suppression_key=suggestion.suppression_key,
        is_variant_only=suggestion.is_variant_only,
        source_trace=list(suggestion.source_trace or []),
    )
