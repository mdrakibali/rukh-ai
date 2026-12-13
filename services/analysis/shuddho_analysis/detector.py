from __future__ import annotations

import logging
import os
from collections.abc import Sequence
from pathlib import Path
from typing import Any

from ml.detector.labels import DETECTOR_LABEL_TO_CATEGORY, normalize_detector_label
from ml.detector.runtime import BanglaDetectorRuntime, DetectorPrediction
from services.normalizer.shuddho_normalizer.normalizer import NormalizedText
from shared.schemas.python_models import Suggestion, SuggestionSeverity, SuggestionSource

from .detector_backends import (
    DEFAULT_CONFIDENCE_THRESHOLD,
    BanglaBertTokenClassifierScaffold,
    DetectorRuntimeStatus,
    DetectorTokenPrediction,
    RuntimeSpanDetectorAdapter,
    TokenSpanDetectorBackend,
)
from .models import DetectorFinding

logger = logging.getLogger(__name__)

DETECTOR_ENABLED_ENV_VAR = "SHUDDHO_DETECTOR_ENABLED"
DETECTOR_CHECKPOINT_ENV_VAR = "SHUDDHO_DETECTOR_CHECKPOINT"
DETECTOR_THRESHOLD_ENV_VAR = "SHUDDHO_DETECTOR_THRESHOLD"
LEGACY_DETECTOR_THRESHOLD_ENV_VAR = "SHUDDHO_DETECTOR_CONFIDENCE_THRESHOLD"
RUNTIME_CHECKPOINT_REQUIRED_FILES = ("metadata.json", "best_model.pt")
SCAFFOLD_CHECKPOINT_MARKER_FILES = ("config.json",)
REPO_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_CHECKPOINT_RELATIVE_PATH = Path("artifacts") / "detector" / "detector-base"
DEFAULT_CHECKPOINT_DISPLAY_PATH = DEFAULT_CHECKPOINT_RELATIVE_PATH.as_posix()
DETECTOR_ENABLED_AUTO_VALUE = "auto"


class DetectorService:
    def __init__(
        self,
        runtime: Any | None = None,
        *,
        backend: TokenSpanDetectorBackend | None = None,
        confidence_threshold: float = DEFAULT_CONFIDENCE_THRESHOLD,
        checkpoint_path: str | None = None,
        enabled: bool | None = None,
        status: str | None = None,
        reason: str | None = None,
        checkpoint_exists: bool | None = None,
    ) -> None:
        self.confidence_threshold = confidence_threshold
        self.checkpoint_path = checkpoint_path.strip() if checkpoint_path else None
        self.backend = backend or self._coerce_backend(
            runtime,
            confidence_threshold=confidence_threshold,
            checkpoint_path=self.checkpoint_path,
        )
        self.runtime = runtime if backend is None else getattr(backend, "runtime", runtime)
        self.enabled = self.backend is not None if enabled is None else enabled
        if checkpoint_exists is None:
            _, resolved_checkpoint_path = self._resolve_checkpoint_path(self.checkpoint_path)
            checkpoint_exists = bool(resolved_checkpoint_path and resolved_checkpoint_path.exists())
        self.checkpoint_exists = checkpoint_exists
        if self.backend is not None and status is None:
            status = "ready"
        self.status = status or ("disabled" if not self.enabled else "unavailable")
        self.reason = None if self.status == "ready" else reason

    def is_loaded(self) -> bool:
        return self.backend is not None

    def is_enabled(self) -> bool:
        return self.enabled

    @property
    def backend_name(self) -> str:
        if self.backend is None:
            return "disabled"
        return getattr(self.backend, "backend_name", "detector_backend")

    def runtime_status(self) -> DetectorRuntimeStatus:
        return DetectorRuntimeStatus(
            enabled=self.enabled,
            loaded=self.is_loaded(),
            status=self.status,
            reason=self.reason,
            checkpoint=self.checkpoint_path,
            checkpoint_exists=self.checkpoint_exists,
            backend_name=self.backend_name,
            threshold=self.confidence_threshold,
        )

    @classmethod
    def from_environment(
        cls,
        environ: Mapping[str, str] | None = None,
    ) -> "DetectorService":
        environment = os.environ if environ is None else environ
        explicit_checkpoint = environment.get(DETECTOR_CHECKPOINT_ENV_VAR)
        threshold_value = environment.get(DETECTOR_THRESHOLD_ENV_VAR)
        threshold_env_var = DETECTOR_THRESHOLD_ENV_VAR
        if threshold_value is None:
            threshold_value = environment.get(LEGACY_DETECTOR_THRESHOLD_ENV_VAR)
            threshold_env_var = LEGACY_DETECTOR_THRESHOLD_ENV_VAR

        confidence_threshold = cls._resolve_confidence_threshold(
            threshold_value,
            env_var_name=threshold_env_var,
        )
        enabled_mode = cls._resolve_enabled_mode(environment.get(DETECTOR_ENABLED_ENV_VAR))
        configured_checkpoint = cls._configured_checkpoint_path(explicit_checkpoint)
        normalized_checkpoint_path, resolved_checkpoint_path = cls._resolve_checkpoint_path(configured_checkpoint)
        checkpoint_exists = bool(resolved_checkpoint_path and resolved_checkpoint_path.exists())

        logger.info(
            "Detector environment initialization enabled_mode=%s checkpoint=%s checkpoint_exists=%s threshold=%.2f",
            enabled_mode,
            normalized_checkpoint_path,
            checkpoint_exists,
            confidence_threshold,
        )
        if (explicit_checkpoint is None or not explicit_checkpoint.strip()) and not checkpoint_exists:
            logger.warning(
                "%s is not set and the default detector artifact was not found at '%s'. Set %s or build the detector artifact before expecting contextual detector suggestions.",
                DETECTOR_CHECKPOINT_ENV_VAR,
                DEFAULT_CHECKPOINT_DISPLAY_PATH,
                DETECTOR_CHECKPOINT_ENV_VAR,
            )

        if enabled_mode == "false":
            logger.warning(
                "%s is disabled via %s; detector-backed suggestions will be skipped.",
                DETECTOR_ENABLED_ENV_VAR,
                environment.get(DETECTOR_ENABLED_ENV_VAR),
            )
            return cls(
                confidence_threshold=confidence_threshold,
                checkpoint_path=normalized_checkpoint_path,
                enabled=False,
                status="disabled",
                reason=f"{DETECTOR_ENABLED_ENV_VAR}=false disabled detector startup.",
                checkpoint_exists=checkpoint_exists,
            )

        return cls.from_checkpoint_path(
            normalized_checkpoint_path,
            confidence_threshold=confidence_threshold,
            enabled=True,
        )

    @classmethod
    def from_checkpoint_path(
        cls,
        checkpoint_path: str | None,
        *,
        confidence_threshold: float = DEFAULT_CONFIDENCE_THRESHOLD,
        enabled: bool = True,
    ) -> "DetectorService":
        normalized_checkpoint_path, resolved_checkpoint_path = cls._resolve_checkpoint_path(checkpoint_path)
        checkpoint_exists = bool(resolved_checkpoint_path and resolved_checkpoint_path.exists())
        if not normalized_checkpoint_path or resolved_checkpoint_path is None:
            logger.warning(
                "No detector checkpoint path could be resolved; detector-backed suggestions will be skipped.",
            )
            return cls(
                confidence_threshold=confidence_threshold,
                checkpoint_path=normalized_checkpoint_path,
                enabled=enabled,
                status="missing_checkpoint",
                reason="No detector checkpoint path is configured.",
                checkpoint_exists=False,
            )

        try:
            backend = cls._load_backend_from_checkpoint(
                normalized_checkpoint_path,
                confidence_threshold=confidence_threshold,
            )
        except FileNotFoundError as error:
            logger.warning(
                "Detector checkpoint was not found or is incomplete at '%s' (%s); detector runtime is disabled and analyze requests will fall back to rules and spell checks only. Native checkpoints require %s. Fix by setting %s to a valid artifact directory or creating '%s'.",
                normalized_checkpoint_path,
                error,
                ", ".join(RUNTIME_CHECKPOINT_REQUIRED_FILES),
                DETECTOR_CHECKPOINT_ENV_VAR,
                DEFAULT_CHECKPOINT_DISPLAY_PATH,
            )
            return cls(
                confidence_threshold=confidence_threshold,
                checkpoint_path=normalized_checkpoint_path,
                enabled=enabled,
                status="missing_checkpoint",
                reason=f"Detector checkpoint could not be loaded from '{normalized_checkpoint_path}': {error}",
                checkpoint_exists=checkpoint_exists,
            )
        except (OSError, RuntimeError, KeyError, ValueError) as error:
            logger.warning(
                "Detector checkpoint at '%s' could not be loaded (%s); detector runtime is disabled and analyze requests will fall back to rules and spell checks only. Fix the checkpoint contents or point %s to a valid detector artifact.",
                normalized_checkpoint_path,
                error,
                DETECTOR_CHECKPOINT_ENV_VAR,
            )
            return cls(
                confidence_threshold=confidence_threshold,
                checkpoint_path=normalized_checkpoint_path,
                enabled=enabled,
                status="load_failed",
                reason=f"Detector checkpoint failed to load from '{normalized_checkpoint_path}': {error}",
                checkpoint_exists=checkpoint_exists,
            )

        return cls(
            backend=backend,
            confidence_threshold=confidence_threshold,
            checkpoint_path=normalized_checkpoint_path,
            enabled=enabled,
            status="ready",
            checkpoint_exists=checkpoint_exists,
        )

    def detect_token_spans(self, text: str) -> list[DetectorTokenPrediction]:
        if not self.is_loaded():
            return []

        try:
            return list(self.backend.predict_token_spans(text))
        except (ImportError, OSError, RuntimeError, ValueError) as error:
            logger.warning("Detector backend '%s' failed during token prediction (%s). Falling back to no detector output.", self.backend_name, error)
            return []

    def detect(
        self,
        *,
        text: str,
        normalized: NormalizedText,
        rule_suggestions: list[Suggestion],
        spell_suggestions: list[Suggestion] | None = None,
    ) -> list[DetectorFinding]:
        del normalized
        if not self.is_loaded():
            return []

        try:
            predictions = list(self.backend.predict(text))
        except (ImportError, OSError, RuntimeError, ValueError) as error:
            logger.warning("Detector backend '%s' failed during span prediction (%s). Falling back to no detector output.", self.backend_name, error)
            return []

        spell_candidates = spell_suggestions or []
        findings: list[DetectorFinding] = []
        for prediction in predictions:
            if prediction.confidence < self.confidence_threshold:
                continue
            if any(self._overlaps_suggestion(prediction.start, prediction.end, suggestion) for suggestion in rule_suggestions):
                continue
            if any(self._overlaps_actionable_spell(prediction.start, prediction.end, suggestion) for suggestion in spell_candidates):
                continue

            category = DETECTOR_LABEL_TO_CATEGORY.get(prediction.label)
            if category is None:
                continue

            findings.append(
                DetectorFinding(
                    rule_id=f"DET_{prediction.label.upper()}",
                    category=category,
                    subtype=f"detector_{prediction.label}",
                    span_start=prediction.start,
                    span_end=prediction.end,
                    original_text=text[prediction.start : prediction.end],
                    replacement_options=(),
                    confidence=round(prediction.confidence, 2),
                    explanation_bn=f"Detector highlighted a likely {prediction.label} issue in this span.",
                    explanation_en=f"The detector estimated a {prediction.label} issue in this span.",
                    severity=SuggestionSeverity.LOW,
                    source=SuggestionSource.MODEL,
                )
            )
        return findings

    @classmethod
    def _load_backend_from_checkpoint(
        cls,
        checkpoint_path: str,
        *,
        confidence_threshold: float,
    ) -> TokenSpanDetectorBackend:
        _, checkpoint_dir = cls._resolve_checkpoint_path(checkpoint_path)
        if checkpoint_dir is None:
            raise FileNotFoundError(checkpoint_path)
        if not checkpoint_dir.exists():
            raise FileNotFoundError(checkpoint_dir)

        if (checkpoint_dir / "metadata.json").exists():
            missing_runtime_files = cls._missing_runtime_checkpoint_files(checkpoint_dir)
            if missing_runtime_files:
                raise FileNotFoundError(
                    f"missing required detector checkpoint files: {', '.join(missing_runtime_files)}"
                )

            runtime = BanglaDetectorRuntime.load(str(checkpoint_dir))
            return RuntimeSpanDetectorAdapter(
                runtime,
                checkpoint_path=str(checkpoint_dir),
                confidence_threshold=confidence_threshold,
            )

        if cls._looks_like_transformers_checkpoint(checkpoint_dir):
            return BanglaBertTokenClassifierScaffold.load(
                checkpoint_dir,
                confidence_threshold=confidence_threshold,
            )

        raise FileNotFoundError(
            f"missing required detector checkpoint files: {', '.join(cls._missing_runtime_checkpoint_files(checkpoint_dir))}"
        )

    @staticmethod
    def _looks_like_transformers_checkpoint(checkpoint_dir: Path) -> bool:
        return any((checkpoint_dir / marker).exists() for marker in SCAFFOLD_CHECKPOINT_MARKER_FILES)

    @staticmethod
    def _missing_runtime_checkpoint_files(checkpoint_dir: Path) -> list[str]:
        return [
            filename
            for filename in RUNTIME_CHECKPOINT_REQUIRED_FILES
            if not (checkpoint_dir / filename).exists()
        ]

    def _coerce_backend(
        self,
        runtime: Any | None,
        *,
        confidence_threshold: float,
        checkpoint_path: str | None,
    ) -> TokenSpanDetectorBackend | None:
        if runtime is None:
            return None
        if isinstance(runtime, TokenSpanDetectorBackend):
            return runtime
        return RuntimeSpanDetectorAdapter(
            runtime,
            checkpoint_path=checkpoint_path,
            confidence_threshold=confidence_threshold,
        )

    def _overlaps_suggestion(self, start: int, end: int, suggestion: Suggestion) -> bool:
        return start < suggestion.span_end and suggestion.span_start < end

    def _overlaps_actionable_spell(self, start: int, end: int, suggestion: Suggestion) -> bool:
        if suggestion.source != SuggestionSource.SPELL:
            return False
        if not suggestion.replacement_options:
            return False
        if suggestion.confidence < max(self.confidence_threshold, 0.86):
            return False
        return self._overlaps_suggestion(start, end, suggestion)

    @staticmethod
    def _resolve_confidence_threshold(value: str | None, *, env_var_name: str) -> float:
        if value is None or not value.strip():
            return DEFAULT_CONFIDENCE_THRESHOLD

        try:
            threshold = float(value)
        except ValueError:
            logger.warning(
                "Invalid %s value '%s'; expected a number between 0.0 and 1.0. Falling back to %.2f.",
                env_var_name,
                value,
                DEFAULT_CONFIDENCE_THRESHOLD,
            )
            return DEFAULT_CONFIDENCE_THRESHOLD

        if not 0.0 <= threshold <= 1.0:
            logger.warning(
                "Out-of-range %s value %.4f; expected a number between 0.0 and 1.0. Falling back to %.2f.",
                env_var_name,
                threshold,
                DEFAULT_CONFIDENCE_THRESHOLD,
            )
            return DEFAULT_CONFIDENCE_THRESHOLD

        return threshold

    @staticmethod
    def _configured_checkpoint_path(explicit_checkpoint: str | None) -> str:
        if explicit_checkpoint and explicit_checkpoint.strip():
            return explicit_checkpoint.strip()
        return DEFAULT_CHECKPOINT_DISPLAY_PATH

    @staticmethod
    def _resolve_checkpoint_path(checkpoint_path: str | None) -> tuple[str | None, Path | None]:
        if checkpoint_path is None or not checkpoint_path.strip():
            return None, None

        normalized_checkpoint_path = checkpoint_path.strip()
        resolved_checkpoint_path = Path(normalized_checkpoint_path)
        if not resolved_checkpoint_path.is_absolute():
            resolved_checkpoint_path = REPO_ROOT / resolved_checkpoint_path
        return normalized_checkpoint_path, resolved_checkpoint_path

    @staticmethod
    def _resolve_enabled_mode(value: str | None) -> str:
        if value is None or not value.strip():
            return DETECTOR_ENABLED_AUTO_VALUE

        normalized = value.strip().lower()
        if normalized in {"1", "true", "yes", "on"}:
            return "true"
        if normalized in {"0", "false", "no", "off"}:
            return "false"
        if normalized == DETECTOR_ENABLED_AUTO_VALUE:
            return DETECTOR_ENABLED_AUTO_VALUE

        logger.warning(
            "Invalid %s value '%s'; expected auto/true/false. Falling back to auto.",
            DETECTOR_ENABLED_ENV_VAR,
            value,
        )
        return DETECTOR_ENABLED_AUTO_VALUE
