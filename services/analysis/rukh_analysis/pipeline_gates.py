from __future__ import annotations

from shared.schemas.python_models import (
    AnalysisProfile,
    AnalyzeMode,
    Suggestion,
    SuggestionCategory,
    SuggestionKind,
    SuggestionSeverity,
    SuggestionSource,
)

from .conflict_resolution import build_best_corrected_text
from .suggestion_validation import (
    is_explicit_deletion_suggestion,
    looks_generic_explanation,
    minimum_confidence_for_suggestion,
)


def apply_request_mode(suggestions: list[Suggestion], *, mode: AnalyzeMode) -> list[Suggestion]:
    visible_suggestions = [
        suggestion
        for suggestion in suggestions
        if _mode_allows_visibility(suggestion, mode=mode)
    ]
    gated_suggestions = [
        suggestion
        for suggestion in visible_suggestions
        if _passes_precision_gate(suggestion, mode=mode)
    ]

    hard_suggestions = [
        suggestion
        for suggestion in gated_suggestions
        if suggestion.category not in {
            SuggestionCategory.REGISTER,
            SuggestionCategory.CLARITY,
            SuggestionCategory.REWRITE_ONLY,
        }
    ]
    style_suggestions = [
        suggestion
        for suggestion in gated_suggestions
        if suggestion.category in {
            SuggestionCategory.REGISTER,
            SuggestionCategory.CLARITY,
        }
    ]

    if mode == AnalyzeMode.FORMAL:
        style_suggestions = sorted(style_suggestions, key=_formal_style_sort_key)

    return [*hard_suggestions, *style_suggestions]


def build_corrected_text(text: str, suggestions: list[Suggestion]) -> str:
    return build_best_corrected_text(
        text,
        suggestions,
        is_safe_auto_apply_suggestion=is_safe_auto_apply_suggestion,
    )


def is_safe_auto_apply_suggestion(text: str, suggestion: Suggestion) -> bool:
    if suggestion.category in {
        SuggestionCategory.REGISTER,
        SuggestionCategory.CLARITY,
        SuggestionCategory.REWRITE_ONLY,
    }:
        return False
    if suggestion.rule_id.startswith("DET_"):
        return False
    if suggestion.source == SuggestionSource.MODEL and suggestion.suggestion_kind == SuggestionKind.GRAMMAR_ERROR:
        return False
    if suggestion.suggestion_kind in {
        SuggestionKind.STYLE_SUGGESTION,
        SuggestionKind.ORTHOGRAPHY_VARIANT,
        SuggestionKind.NAMED_ENTITY_OR_USER_WORD,
        SuggestionKind.NO_SUGGESTION,
    }:
        return False
    if len(suggestion.replacement_options) != 1:
        return False
    if suggestion.span_start < 0 or suggestion.span_end > len(text) or suggestion.span_start >= suggestion.span_end:
        return False

    original_text = text[suggestion.span_start:suggestion.span_end]
    replacement = suggestion.replacement_options[0]
    if original_text != suggestion.original_text or replacement == original_text:
        return False
    is_deletion = is_explicit_deletion_suggestion(suggestion)
    if replacement == "" and not is_deletion:
        return False
    if "\n" in replacement:
        return False
    if suggestion.confidence < _auto_apply_confidence_threshold(suggestion):
        return False

    if is_deletion:
        return suggestion.suggestion_kind in {
            SuggestionKind.SPACING_ERROR,
            SuggestionKind.PUNCTUATION_ERROR,
        } or suggestion.subtype == "repeated_word"
    if suggestion.suggestion_kind == SuggestionKind.PUNCTUATION_ERROR:
        return _is_precise_punctuation_edit(original_text, replacement)
    if suggestion.suggestion_kind == SuggestionKind.SPACING_ERROR:
        return _is_precise_spacing_edit(original_text, replacement)
    if suggestion.suggestion_kind == SuggestionKind.GRAMMAR_ERROR:
        return _is_precise_local_edit(original_text, replacement, text)
    return True


def _mode_allows_visibility(suggestion: Suggestion, *, mode: AnalyzeMode) -> bool:
    if suggestion.suggestion_kind in {
        SuggestionKind.NO_SUGGESTION,
        SuggestionKind.NAMED_ENTITY_OR_USER_WORD,
    }:
        return False
    if not suggestion.optional_mode_visibility:
        return True
    return mode in set(suggestion.optional_mode_visibility)


def _passes_precision_gate(suggestion: Suggestion, *, mode: AnalyzeMode) -> bool:
    threshold = minimum_confidence_for_suggestion(suggestion, mode=mode)
    if suggestion.source == SuggestionSource.HYBRID:
        threshold = max(threshold - 0.02, 0.0)
    if _is_high_precision_style_suggestion(suggestion):
        threshold -= {
            AnalyzeMode.STANDARD: 0.06,
            AnalyzeMode.STRICT: 0.04,
            AnalyzeMode.FORMAL: 0.02,
        }[mode]
    if not suggestion.replacement_options:
        threshold += 0.08 if mode == AnalyzeMode.STANDARD else 0.03
    if suggestion.severity == SuggestionSeverity.HIGH:
        threshold -= 0.03
    if suggestion.source == SuggestionSource.MODEL and _is_rewrite_like_suggestion(suggestion):
        threshold += 0.18
    if suggestion.source == SuggestionSource.MODEL and looks_generic_explanation(suggestion.explanation_bn, suggestion):
        threshold += 0.08
    if suggestion.source == SuggestionSource.MODEL and suggestion.source_trace and "anchor_nearest_safe" in suggestion.source_trace:
        threshold += 0.04
    return suggestion.confidence >= threshold


def _auto_apply_confidence_threshold(suggestion: Suggestion) -> float:
    thresholds = {
        SuggestionSource.RULE: 0.0,
        SuggestionSource.SPELL: 0.97,
        SuggestionSource.HYBRID: 0.97,
        SuggestionSource.MODEL: 0.98,
    }
    threshold = thresholds[suggestion.source]
    if suggestion.suggestion_kind == SuggestionKind.GRAMMAR_ERROR and suggestion.source in {
        SuggestionSource.MODEL,
        SuggestionSource.HYBRID,
    }:
        threshold = max(threshold, 0.99)
    return threshold


def _formal_style_sort_key(suggestion: Suggestion) -> tuple[int, int, float, int]:
    return (
        0 if suggestion.replacement_options else 1,
        0 if suggestion.severity != SuggestionSeverity.LOW else 1,
        -suggestion.confidence,
        suggestion.span_start,
    )


def _is_high_precision_style_suggestion(suggestion: Suggestion) -> bool:
    return (
        suggestion.suggestion_kind == SuggestionKind.STYLE_SUGGESTION
        and suggestion.subtype in {"number_unit_spacing", "mixed_digit_style"}
        and bool(suggestion.replacement_options)
    )


def _is_precise_local_edit(
    original: str,
    replacement: str,
    text: str,
    *,
    mode: AnalyzeMode = AnalyzeMode.STANDARD,
) -> bool:
    normalized_original = original.strip()
    normalized_replacement = replacement.strip()
    if not normalized_original or not normalized_replacement:
        return False
    if normalized_original == normalized_replacement:
        return False
    if normalized_replacement == text.strip() and normalized_original != text.strip():
        return False
    if _is_rewrite_like_replacement(normalized_original, normalized_replacement, text, mode=mode):
        return False
    return True


def _is_rewrite_like_replacement(original: str, replacement: str, text: str, *, mode: AnalyzeMode) -> bool:
    if not original or not replacement:
        return True
    text_tokens = max(len(text.split()), 1)
    replacement_tokens = len(replacement.split())
    token_limit = 6 if mode == AnalyzeMode.STANDARD else 8
    char_limit = (
        max(int(len(original) * 2.2), len(original) + 6, 16)
        if mode == AnalyzeMode.STANDARD
        else max(int(len(original) * 2.5), len(original) + 8, 24)
    )
    if replacement_tokens > token_limit:
        return True
    if len(replacement) > char_limit:
        return True
    if len(replacement) >= max(len(text.strip()) * 0.4, len(original) + 12) and len(text.strip()) > len(original):
        return True
    if replacement_tokens >= max(text_tokens - 1, 1) and replacement != original:
        return True
    return False


def _is_rewrite_like_suggestion(suggestion: Suggestion) -> bool:
    if not suggestion.replacement_options:
        return True
    original = suggestion.original_text.strip()
    replacement = suggestion.replacement_options[0].strip()
    if not original or not replacement:
        return True
    return len(replacement.split()) > 6 or len(replacement) > max(int(len(original) * 2.2), len(original) + 6, 16)


def _is_precise_punctuation_edit(original: str, replacement: str) -> bool:
    return len(original.strip()) <= 6 and len(replacement.strip()) <= 8


def _is_precise_spacing_edit(original: str, replacement: str) -> bool:
    if not replacement:
        return False
    return len(replacement) <= max(len(original) + 2, 8)


def build_runtime_warnings(detector_runtime, corrector_runtime) -> list[str]:  # type: ignore[no-untyped-def]
    warnings: list[str] = []
    if detector_runtime.status != "ready":
        warnings.append(f"detector_{detector_runtime.status}")
    if corrector_runtime.status != "ready":
        warnings.append(f"corrector_{corrector_runtime.status}")
    return warnings


def derive_backend_warning(detector_runtime, corrector_runtime) -> str | None:  # type: ignore[no-untyped-def]
    if corrector_runtime.status != "ready":
        return "Sentence-level corrector is not loaded. Shuddho is running rules + spelling only."
    if detector_runtime.status != "ready":
        return "Detector is not loaded. Shuddho is using rules, spelling, and exact span anchors only."
    return None


def used_detector_in_visible_output(suggestions: list[Suggestion]) -> bool:
    for suggestion in suggestions:
        if suggestion.rule_id.startswith("DET_"):
            return True
        if suggestion.source in {SuggestionSource.MODEL, SuggestionSource.HYBRID} and any(
            trace.startswith("detector_") for trace in (suggestion.source_trace or [])
        ):
            return True
    return False


def used_corrector_in_visible_output(suggestions: list[Suggestion]) -> bool:
    return any("corrector_seq2seq" in (suggestion.source_trace or []) for suggestion in suggestions)


def derive_runtime_profile(detector_ready: bool, corrector_ready: bool) -> AnalysisProfile:
    if detector_ready and corrector_ready:
        return AnalysisProfile.FULL_LOCAL
    if detector_ready:
        return AnalysisProfile.BACKEND_WITHOUT_CORRECTOR
    if corrector_ready:
        return AnalysisProfile.BACKEND_WITHOUT_DETECTOR
    return AnalysisProfile.BACKEND_RULES_AND_SPELL_ONLY
