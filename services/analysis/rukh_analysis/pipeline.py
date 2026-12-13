from __future__ import annotations

import logging

from services.normalizer.shuddho_normalizer.normalizer import BanglaNormalizer
from services.rules.shuddho_rules.engine import RuleEngine
from services.spell.shuddho_spell.engine import SpellEngine
from services.suggestion_manager.shuddho_suggestion_manager.manager import SuggestionManager
from shared.schemas.python_models import (
    AnalyzeMode,
    AnalyzeResponse,
)

from .candidate_generator import CandidateGenerator
from .conflict_resolution import resolve_same_span_conflicts
from .corrector_service import CorrectorService
from .detector import DetectorService
from .models import AnalysisArtifacts
from .pipeline_gates import (
    apply_request_mode as _apply_request_mode,
    build_corrected_text,
    build_runtime_warnings as _build_runtime_warnings,
    derive_backend_warning as _derive_backend_warning,
    derive_runtime_profile as _derive_runtime_profile,
    is_safe_auto_apply_suggestion,
    used_corrector_in_visible_output as _used_corrector_in_visible_output,
    used_detector_in_visible_output as _used_detector_in_visible_output,
)
from .ranking import SuggestionRankingPipeline
from .suggestion_validation import validate_suggestions
from .span_resolution import enrich_suggestions_with_text_context, split_sentences
from .ui_enrichment import SuggestionUiEnricher

logger = logging.getLogger(__name__)


class AnalysisPipeline:
    def __init__(
        self,
        *,
        normalizer: BanglaNormalizer,
        spell_engine: SpellEngine,
        rule_engine: RuleEngine,
        suggestion_manager: SuggestionManager,
        detector_service: DetectorService | None = None,
        corrector_service: CorrectorService | None = None,
        candidate_generator: CandidateGenerator | None = None,
        ranking_pipeline: SuggestionRankingPipeline | None = None,
        ui_enricher: SuggestionUiEnricher | None = None,
    ) -> None:
        self.normalizer = normalizer
        self.spell_engine = spell_engine
        self.rule_engine = rule_engine
        self.suggestion_manager = suggestion_manager
        self.detector_service = detector_service or DetectorService()
        self.corrector_service = corrector_service or CorrectorService.from_environment()
        self.candidate_generator = candidate_generator or CandidateGenerator(spell_engine=spell_engine)
        if getattr(self.candidate_generator, "spell_engine", None) is None:
            self.candidate_generator.spell_engine = spell_engine
        self.ranking_pipeline = ranking_pipeline or SuggestionRankingPipeline()
        self.ui_enricher = ui_enricher or SuggestionUiEnricher(auto_apply_checker=is_safe_auto_apply_suggestion)

    def analyze(
        self,
        text: str,
        personal_dictionary: list[str] | None = None,
        mode: AnalyzeMode = AnalyzeMode.STANDARD,
    ) -> AnalyzeResponse:
        artifacts = self.analyze_artifacts(text, personal_dictionary, mode=mode)
        return AnalyzeResponse(
            text=text,
            normalized_text=artifacts.normalized.text,
            corrected_text=build_corrected_text(text, artifacts.merged_suggestions),
            suggestions=artifacts.merged_suggestions,
            analysis_profile=artifacts.analysis_profile,
            runtime_source=artifacts.analysis_profile,
            runtime_warnings=artifacts.runtime_warnings,
            used_detector=artifacts.used_detector,
            used_corrector=artifacts.used_corrector,
            backend_warning=artifacts.backend_warning,
            lexicon_source=self.spell_engine.lexicon_source,
            lexicon_version=self.spell_engine.lexicon_version,
            sentence_count=len(artifacts.sentence_spans),
            request_mode_applied=mode,
        )

    def analyze_artifacts(
        self,
        text: str,
        personal_dictionary: list[str] | None = None,
        *,
        mode: AnalyzeMode = AnalyzeMode.STANDARD,
    ) -> AnalysisArtifacts:
        logger.debug(
            "Starting local analysis mode=%s text_length=%s detector_loaded=%s corrector_loaded=%s",
            mode.value,
            len(text),
            self.detector_service.is_loaded(),
            self.corrector_service.is_loaded(),
        )
        sentence_spans = split_sentences(text)
        normalized = self.normalizer.normalize(text)
        rule_suggestions = self.rule_engine.analyze(text)
        detector_findings = self.detector_service.detect(
            text=text,
            normalized=normalized,
            rule_suggestions=rule_suggestions,
        )
        spell_suggestions = self.spell_engine.analyze(normalized.text, personal_dictionary)
        corrector_suggestions = self.corrector_service.suggest(
            text,
            mode=mode,
            personal_dictionary=personal_dictionary,
        )
        candidates = self.candidate_generator.generate(
            spell_suggestions=spell_suggestions,
            rule_suggestions=rule_suggestions,
            detector_findings=detector_findings,
            corrector_suggestions=corrector_suggestions,
            text=text,
            personal_dictionary=personal_dictionary,
            mode=mode,
        )
        prepared_suggestions = self.suggestion_manager.prepare_candidates(
            original_text=text,
            normalized=normalized,
            spell_suggestions=candidates.spell_suggestions,
            rule_suggestions=candidates.rule_suggestions,
            detector_suggestions=candidates.detector_suggestions,
            corrector_suggestions=candidates.corrector_suggestions,
        )
        ranked_suggestions = self.ranking_pipeline.rank(prepared_suggestions, text=text, mode=mode)
        merged_suggestions = _apply_request_mode(
            self.suggestion_manager.finalize_ranked(ranked_suggestions),
            mode=mode,
        )
        merged_suggestions = resolve_same_span_conflicts(merged_suggestions)
        merged_suggestions = enrich_suggestions_with_text_context(
            text,
            merged_suggestions,
            sentences=sentence_spans,
        )
        merged_suggestions = validate_suggestions(text, merged_suggestions, mode=mode, logger=logger)
        merged_suggestions = self.ui_enricher.enrich(text, merged_suggestions)

        detector_runtime = self.detector_service.runtime_status()
        corrector_runtime = self.corrector_service.runtime_status()
        analysis_profile = _derive_runtime_profile(detector_runtime.loaded, corrector_runtime.loaded)
        backend_warning = _derive_backend_warning(detector_runtime, corrector_runtime)
        return AnalysisArtifacts(
            text=text,
            normalized=normalized,
            rule_suggestions=rule_suggestions,
            detector_findings=detector_findings,
            spell_suggestions=spell_suggestions,
            candidates=candidates,
            prepared_suggestions=prepared_suggestions,
            ranked_suggestions=ranked_suggestions,
            merged_suggestions=merged_suggestions,
            sentence_spans=sentence_spans,
            used_detector=bool(detector_runtime.loaded),
            used_corrector=bool(corrector_runtime.loaded),
            backend_warning=backend_warning,
            runtime_warnings=_build_runtime_warnings(detector_runtime, corrector_runtime),
            analysis_profile=analysis_profile,
        )
