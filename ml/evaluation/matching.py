from __future__ import annotations

from shared.schemas.python_models import Suggestion
from shared.utils.spans import find_sentence_local_matches

from .dataset_schema import GoldExample, GoldSuggestion


def resolve_expected_span(example: GoldExample, expected: GoldSuggestion) -> tuple[int, int] | None:
    if expected.span_start is not None and expected.span_end is not None:
        if 0 <= expected.span_start < expected.span_end <= len(example.input):
            if example.input[expected.span_start : expected.span_end] == expected.original_text:
                return expected.span_start, expected.span_end
    if not expected.original_text:
        return None
    matches = find_sentence_local_matches(example.input, expected.original_text)
    if not matches:
        return None
    if expected.occurrence_index is not None and 0 <= expected.occurrence_index < len(matches):
        m = matches[expected.occurrence_index]
        return m.start, m.end
    if expected.anchor_before is not None or expected.anchor_after is not None:
        anchored = [
            m
            for m in matches
            if (expected.anchor_before is None or example.input[max(0, m.start - len(expected.anchor_before)) : m.start] == expected.anchor_before)
            and (expected.anchor_after is None or example.input[m.end : m.end + len(expected.anchor_after)] == expected.anchor_after)
        ]
        if len(anchored) == 1:
            return anchored[0].start, anchored[0].end
    if len(matches) == 1:
        return matches[0].start, matches[0].end
    return None


def match_predictions_one_to_one(
    example: GoldExample,
    predicted: list[Suggestion],
) -> tuple[int, int, int, int, int]:
    """Return (matched_exact, matched_spans, matched_replacements, det_expected, det_repl_matches)."""
    used_exact: set[int] = set()
    used_span: set[int] = set()
    used_repl: set[int] = set()

    matched_exact = 0
    matched_spans = 0
    matched_replacements = 0
    det_expected = 0
    det_repl_matches = 0

    for expected in example.expected_suggestions:
        span = resolve_expected_span(example, expected)
        if expected.safe_auto_apply:
            det_expected += 1

        # 1. Span match (1-to-1)
        span_idx = _find_prediction(predicted, expected, span, used=used_span, require_replacement=False, require_subtype=False)
        if span_idx is not None:
            used_span.add(span_idx)
            matched_spans += 1

        # 2. Replacement match (1-to-1)
        repl_idx = _find_prediction(predicted, expected, span, used=used_repl, require_replacement=True, require_subtype=False)
        if repl_idx is not None:
            used_repl.add(repl_idx)
            matched_replacements += 1
            if expected.safe_auto_apply:
                det_repl_matches += 1

        # 3. Exact match (span + subtype/category + replacement, 1-to-1)
        exact_idx = _find_prediction(predicted, expected, span, used=used_exact, require_replacement=True, require_subtype=True)
        if exact_idx is not None:
            used_exact.add(exact_idx)
            matched_exact += 1

    return matched_exact, matched_spans, matched_replacements, det_expected, det_repl_matches


def _find_prediction(
    predicted: list[Suggestion],
    expected: GoldSuggestion,
    expected_span: tuple[int, int] | None,
    *,
    used: set[int],
    require_replacement: bool,
    require_subtype: bool,
) -> int | None:
    valid_replacements = {expected.replacement, *expected.acceptable_replacements}
    for idx, suggestion in enumerate(predicted):
        if idx in used:
            continue
        if not _span_matches(suggestion, expected, expected_span):
            continue
        if require_subtype and not _category_subtype_matches(suggestion, expected):
            continue
        if require_replacement and (
            not suggestion.replacement_options or not any(opt in valid_replacements for opt in suggestion.replacement_options)
        ):
            continue
        return idx
    return None


def _span_matches(suggestion: Suggestion, expected: GoldSuggestion, expected_span: tuple[int, int] | None) -> bool:
    if expected_span is not None:
        return suggestion.span_start == expected_span[0] and suggestion.span_end == expected_span[1]
    return suggestion.original_text == expected.original_text


def _category_subtype_matches(suggestion: Suggestion, expected: GoldSuggestion) -> bool:
    if suggestion.subtype == expected.subtype:
        return True
    return suggestion.category.value == expected.category
