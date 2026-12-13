from __future__ import annotations
from collections.abc import Callable
from services.analysis.shuddho_analysis.corrector_service import CorrectorService
from services.analysis.shuddho_analysis.detector import DetectorService
from services.analysis.shuddho_analysis.incremental_cache import ContentHashCache
from services.analysis.shuddho_analysis.pipeline import AnalysisPipeline, build_corrected_text
from services.analysis.shuddho_analysis.preferences import UserPreferencesService
from services.analysis.shuddho_analysis.rewrite_service import RewriteService
from services.analysis.shuddho_analysis.tone import ToneAnalyzer
from services.feedback.shuddho_feedback.store import FeedbackStore
from services.spell.shuddho_spell.engine import SpellEngine
from shared.schemas.python_models import AnalyzeRequest, AnalyzeResponse, RewriteRequest, RewriteResponse, Suggestion, ToneAnalysisRequest, ToneAnalysisResponse
from .diagnostic_values import _dedupe_strings
from .health_status import _derive_degraded_reasons


def _merge_personal_dictionaries(*sources: list[str]) -> list[str]:
    merged: list[str] = []
    seen: set[str] = set()
    for source in sources:
        for entry in source:
            normalized = " ".join(entry.split())
            if not normalized or normalized in seen:
                continue
            seen.add(normalized)
            merged.append(normalized)
    return merged


def _filter_suppressed_suggestions(suggestions: list[Suggestion], suppressed_keys: set[str]) -> list[Suggestion]:
    return [
        suggestion
        for suggestion in suggestions
        if suggestion.suppression_key not in suppressed_keys
    ]


def analyze(payload: AnalyzeRequest, *,
    _preferences_service: Callable[[], UserPreferencesService],
    feedback_store: FeedbackStore,
    analysis_pipeline: AnalysisPipeline,
    analyze_cache: ContentHashCache[AnalyzeResponse],
    spell_engine: SpellEngine,
    BACKEND_VERSION: str,
) -> AnalyzeResponse:
    preferences_service = _preferences_service()
    preferences = preferences_service.load(payload.user_id)
    stored_personal_dictionary = (
        feedback_store.load_personal_dictionary(user_id=payload.user_id)
        if hasattr(feedback_store, "load_personal_dictionary")
        else []
    )
    effective_personal_dictionary = _merge_personal_dictionaries(
        payload.personal_dictionary,
        stored_personal_dictionary,
        preferences.personal_dictionary if preferences is not None else [],
    )
    cache_key = analyze_cache.build_key(
        namespace="analyze",
        payload={
            "text": payload.text,
            "personal_dictionary": effective_personal_dictionary,
            "mode": payload.mode.value,
        },
    )
    response = analyze_cache.get_or_create(
        cache_key,
        lambda: analysis_pipeline.analyze(
            payload.text,
            effective_personal_dictionary,
            payload.mode,
        ),
    )
    response = response.model_copy(
        update={
            "backend_version": BACKEND_VERSION,
            "lexicon_source": spell_engine.lexicon_source,
            "lexicon_version": spell_engine.lexicon_version,
        }
    )
    suppressed_keys = feedback_store.load_suppressed_keys(user_id=payload.user_id)
    visible_suggestions = _filter_suppressed_suggestions(response.suggestions, suppressed_keys)
    visible_suggestions = preferences_service.filter_suggestions(visible_suggestions, preferences)
    return response.model_copy(
        update={
            "suggestions": visible_suggestions,
            "corrected_text": build_corrected_text(response.text, visible_suggestions),
        }
    )


def rewrite(payload: RewriteRequest, *,
    _preferences_service: Callable[[], UserPreferencesService],
    _rewrite_service: Callable[[], RewriteService],
    rewrite_cache: ContentHashCache[RewriteResponse],
    detector_service: DetectorService,
    corrector_service: CorrectorService,
) -> RewriteResponse:
    preferences = _preferences_service().load(payload.user_id)
    cache_key = rewrite_cache.build_key(
        namespace="rewrite",
        payload={
            "request": payload.model_dump(mode="json"),
            "preferences": preferences.model_dump(mode="json") if preferences is not None else None,
        },
    )
    response = rewrite_cache.get_or_create(
        cache_key,
        lambda: _rewrite_service().rewrite(payload, preferences),
    )
    degraded_reasons = _derive_degraded_reasons(
        detector_service.runtime_status(),
        corrector_service.runtime_status(),
    )
    if not degraded_reasons:
        return response
    return response.model_copy(
        update={
            "warnings": _dedupe_strings([*response.warnings, *degraded_reasons]),
        }
    )


def analyze_tone(payload: ToneAnalysisRequest, *,
    tone_analyzer: ToneAnalyzer,
    tone_cache: ContentHashCache[ToneAnalysisResponse],
) -> ToneAnalysisResponse:
    cache_key = tone_cache.build_key(
        namespace="tone",
        payload=payload.model_dump(mode="json"),
    )
    return tone_cache.get_or_create(
        cache_key,
        lambda: tone_analyzer.analyze(payload.text),
    )
