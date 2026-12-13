from __future__ import annotations

import re
from collections.abc import Iterable, Sequence
from dataclasses import dataclass
from itertools import combinations, permutations

from shared.schemas.python_models import Suggestion, SuggestionKind, SuggestionSource


MAX_COMPOSITE_CLUSTER_SIZE = 5
MULTISPACE_PATTERN = re.compile(r"[^\S\r\n]{2,}")
SPACE_BEFORE_PUNCTUATION_PATTERN = re.compile(r"\s+([,.;:!?।])")
DUPLICATE_PUNCTUATION_PATTERN = re.compile(r"([,.;:!?।])\1+")
REPEATED_WORD_PATTERN = re.compile(r"(?<![\u0980-\u09FFA-Za-z])([\u0980-\u09FF]{2,})\s+\1(?![\u0980-\u09FFA-Za-z])")


@dataclass(frozen=True)
class EditCandidate:
    start: int
    end: int
    replacement: str
    score: float


def build_edit_candidates(text: str, suggestions: Sequence[Suggestion]) -> list[EditCandidate]:
    candidates: dict[tuple[int, int, str], EditCandidate] = {}

    for suggestion in suggestions:
        replacement = suggestion.replacement_options[0]
        candidate = EditCandidate(
            start=suggestion.span_start,
            end=suggestion.span_end,
            replacement=replacement,
            score=_safe_edit_weight(suggestion),
        )
        candidates[(candidate.start, candidate.end, candidate.replacement)] = candidate

    for cluster in _overlap_clusters(suggestions):
        if len(cluster) <= 1 or len(cluster) > MAX_COMPOSITE_CLUSTER_SIZE:
            continue
        for candidate in _composite_candidates_for_cluster(text, cluster):
            key = (candidate.start, candidate.end, candidate.replacement)
            existing = candidates.get(key)
            if existing is None or candidate.score > existing.score:
                candidates[key] = candidate

    return sorted(candidates.values(), key=lambda candidate: (candidate.end, candidate.start, -candidate.score))


def weighted_interval_selection(candidates: Sequence[EditCandidate]) -> list[EditCandidate]:
    if not candidates:
        return []

    ordered = sorted(candidates, key=lambda candidate: (candidate.end, candidate.start, -candidate.score))
    predecessors = [_predecessor_index(ordered, index) for index in range(len(ordered))]
    best_scores = [0.0] * (len(ordered) + 1)
    take = [False] * len(ordered)

    for index, candidate in enumerate(ordered, start=1):
        include_score = candidate.score + best_scores[predecessors[index - 1] + 1]
        exclude_score = best_scores[index - 1]
        if include_score > exclude_score:
            best_scores[index] = include_score
            take[index - 1] = True
        else:
            best_scores[index] = exclude_score

    selected: list[EditCandidate] = []
    index = len(ordered)
    while index > 0:
        candidate = ordered[index - 1]
        predecessor = predecessors[index - 1]
        include_score = candidate.score + best_scores[predecessor + 1]
        if take[index - 1] and include_score >= best_scores[index - 1]:
            selected.append(candidate)
            index = predecessor + 1
        else:
            index -= 1

    selected.reverse()
    return selected


def _overlap_clusters(suggestions: Sequence[Suggestion]) -> list[list[Suggestion]]:
    clusters: list[list[Suggestion]] = []
    current: list[Suggestion] = []
    current_end = -1

    for suggestion in sorted(suggestions, key=lambda item: (item.span_start, item.span_end)):
        if not current or suggestion.span_start >= current_end:
            if current:
                clusters.append(current)
            current = [suggestion]
            current_end = suggestion.span_end
            continue

        current.append(suggestion)
        current_end = max(current_end, suggestion.span_end)

    if current:
        clusters.append(current)

    return clusters


def _composite_candidates_for_cluster(text: str, cluster: Sequence[Suggestion]) -> Iterable[EditCandidate]:
    cluster_start = min(suggestion.span_start for suggestion in cluster)
    cluster_end = max(suggestion.span_end for suggestion in cluster)
    cluster_text = text[cluster_start:cluster_end]
    generated: dict[str, EditCandidate] = {}

    for subset_size in range(2, len(cluster) + 1):
        for subset in combinations(cluster, subset_size):
            if not _subset_contains_overlap(subset):
                continue
            for replacement in _compose_subset(cluster_text, cluster_start, subset):
                if replacement == cluster_text:
                    continue
                score = sum(_safe_edit_weight(suggestion) for suggestion in subset)
                score += _cleanup_bonus(cluster_text, replacement)
                candidate = EditCandidate(
                    start=cluster_start,
                    end=cluster_end,
                    replacement=replacement,
                    score=round(score, 4),
                )
                existing = generated.get(replacement)
                if existing is None or candidate.score > existing.score:
                    generated[replacement] = candidate

    return generated.values()


def _compose_subset(cluster_text: str, cluster_start: int, subset: Sequence[Suggestion]) -> set[str]:
    composed: set[str] = set()
    for ordering in permutations(subset):
        candidate = _apply_order(cluster_text, cluster_start, ordering)
        if candidate is not None:
            composed.add(candidate)
    return composed


def _apply_order(cluster_text: str, cluster_start: int, ordering: Sequence[Suggestion]) -> str | None:
    current = cluster_text
    prior_edits: list[tuple[int, int, int]] = []

    for suggestion in ordering:
        needle = suggestion.original_text
        replacement = suggestion.replacement_options[0]
        if not needle:
            return None

        expected_index = _expected_current_index(suggestion, cluster_start, prior_edits)
        occurrences = _find_occurrences(current, needle)
        if not occurrences:
            return None

        selected_index = min(occurrences, key=lambda occurrence: (abs(occurrence - expected_index), occurrence))
        current = f"{current[:selected_index]}{replacement}{current[selected_index + len(needle):]}"
        prior_edits.append(
            (
                suggestion.span_start - cluster_start,
                suggestion.span_end - cluster_start,
                len(replacement) - len(needle),
            )
        )

    return current


def _expected_current_index(
    suggestion: Suggestion,
    cluster_start: int,
    prior_edits: Sequence[tuple[int, int, int]],
) -> int:
    relative_start = suggestion.span_start - cluster_start
    shift = sum(delta for start, end, delta in prior_edits if end <= relative_start)
    return max(relative_start + shift, 0)


def _find_occurrences(text: str, needle: str) -> list[int]:
    occurrences: list[int] = []
    cursor = 0
    while True:
        index = text.find(needle, cursor)
        if index < 0:
            break
        occurrences.append(index)
        cursor = index + 1
    return occurrences


def _predecessor_index(candidates: Sequence[EditCandidate], index: int) -> int:
    candidate = candidates[index]
    left = 0
    right = index - 1
    result = -1

    while left <= right:
        middle = (left + right) // 2
        if candidates[middle].end <= candidate.start:
            result = middle
            left = middle + 1
        else:
            right = middle - 1

    return result


def _cleanup_bonus(original_text: str, replacement: str) -> float:
    before = _local_error_count(original_text)
    after = _local_error_count(replacement)
    return round((before - after) * 0.12, 4)


def _local_error_count(text: str) -> int:
    return sum(
        len(pattern.findall(text))
        for pattern in (
            MULTISPACE_PATTERN,
            SPACE_BEFORE_PUNCTUATION_PATTERN,
            DUPLICATE_PUNCTUATION_PATTERN,
            REPEATED_WORD_PATTERN,
        )
    )


def _subset_contains_overlap(suggestions: Sequence[Suggestion]) -> bool:
    for index, left in enumerate(suggestions):
        for right in suggestions[index + 1 :]:
            if left.span_start < right.span_end and right.span_start < left.span_end:
                return True
    return False


def _safe_edit_weight(suggestion: Suggestion) -> float:
    kind = suggestion.suggestion_kind or SuggestionKind.NO_SUGGESTION
    kind_bonus = {
        SuggestionKind.GRAMMAR_ERROR: 1.18,
        SuggestionKind.PUNCTUATION_ERROR: 1.1,
        SuggestionKind.SPACING_ERROR: 1.1,
        SuggestionKind.TRUE_SPELLING_ERROR: 1.0,
        SuggestionKind.ORTHOGRAPHY_VARIANT: 0.6,
        SuggestionKind.STYLE_SUGGESTION: 0.4,
        SuggestionKind.NAMED_ENTITY_OR_USER_WORD: 0.2,
        SuggestionKind.NO_SUGGESTION: 0.2,
    }[kind]
    source_bonus = {
        SuggestionSource.HYBRID: 0.08,
        SuggestionSource.RULE: 0.06,
        SuggestionSource.SPELL: 0.04,
        SuggestionSource.MODEL: 0.0,
    }[suggestion.source]
    contextual_bonus = 0.04 if suggestion.is_contextual else 0.0
    return round(kind_bonus + source_bonus + contextual_bonus + suggestion.confidence, 4)
