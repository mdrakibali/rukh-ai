from __future__ import annotations

import logging
import os
import subprocess
import threading
import time
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Literal

from fastapi import APIRouter, FastAPI, Query, Request
from fastapi.exceptions import RequestValidationError
from fastapi.encoders import jsonable_encoder
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, ValidationError, field_validator
from fastapi.middleware.cors import CORSMiddleware

from services.analysis.rukh_analysis.candidate_generator import CandidateGenerator
from services.analysis.rukh_analysis.corrector_service import CorrectorRuntimeStatus, CorrectorService
from services.analysis.rukh_analysis.detector import DetectorRuntimeStatus, DetectorService
from services.analysis.rukh_analysis.incremental_cache import ContentHashCache
from services.analysis.rukh_analysis.pipeline import AnalysisPipeline, build_corrected_text
from services.analysis.rukh_analysis.preferences import UserPreferencesService
from services.analysis.rukh_analysis.ranking import SuggestionRankingPipeline
from services.analysis.rukh_analysis.rewrite_service import RewriteService
from services.analysis.rukh_analysis.tone import ToneAnalyzer
from services.feedback.rukh_feedback.store import FeedbackStore
from services.normalizer.rukh_normalizer.normalizer import BanglaNormalizer
from services.rules.rukh_rules.engine import RuleEngine
from services.spell.rukh_spell.engine import SpellEngine
from services.suggestion_manager.rukh_suggestion_manager.manager import SuggestionManager
from services.api.rukh_api.adapters import analyze_to_check_response
from services.api.rukh_api.llm_gemma import DEFAULT_GEMMA_MODEL, run_gemma_check
from services.api.rukh_api.llm_deepseek import DEEPSEEK_ENDPOINT, max_output_tokens as deepseek_max_output_tokens, run_deepseek_check
from services.api.rukh_api.llm_candidates import build_llm_candidates, split_bangla_sentences
from services.api.rukh_api.llm_provider import resolve_llm_config, resolve_llm_response_mode, LlmProviderResult
from services.api.rukh_api.suggestion_merge import build_canonical_preview, merge_suggestions, validate_ai_suggestions
from shared.env import resolve_prefixed_env
from shared.schemas.python_models import (
    AnalysisProfile,
    AnalyzeMode,
    AnalyzeRequest,
    AnalyzeResponse,
    CorrectorHealth,
    DetectorHealth,
    FeedbackRecord,
    FeedbackRequest,
    HealthDeepResponse,
    HealthResponse,
    LexiconHealth,
    RewriteRequest,
    RewriteResponse,
    Suggestion,
    ToneAnalysisRequest,
    ToneAnalysisResponse,
    UserPreferences,
    CanonicalCheckRequest,
    CanonicalCheckResponse,
)

from .http_models import (
    AiCheckResponse as AiCheckResponse,
    ApiCheckRequest as ApiCheckRequest,
    ApiPreferences as ApiPreferences,
    LlmReviewRequest as LlmReviewRequest,
)
from .bootstrap import (
    _load_dotenv_file as _load_dotenv_file,
    _parse_allowed_origins as _parse_allowed_origins,
    DEFAULT_ALLOWED_ORIGINS as DEFAULT_ALLOWED_ORIGINS,
    ALLOWED_ORIGINS_ENV_VAR as ALLOWED_ORIGINS_ENV_VAR,
)
from .diagnostic_values import (
    _safe_timings as _safe_timings,
    _dedupe_strings as _dedupe_strings,
)
from .check_options import (
    _as_bool as _as_bool,
    _should_run_llm as _should_run_llm,
    _should_run_async_llm as _should_run_async_llm,
    _llm_mode as _llm_mode,
    _llm_allowed_on_check as _llm_allowed_on_check,
    _normalize_api_check_payload as _normalize_api_check_payload,
    _canonical_bool_options as _canonical_bool_options,
)
from .local_writing import (
    _merge_personal_dictionaries as _merge_personal_dictionaries,
    _filter_suppressed_suggestions as _filter_suppressed_suggestions,
)
from .review_payload import (
    _normalize_job_status as _normalize_job_status,
    _canonical_llm_job_payload as _canonical_llm_job_payload,
)
from .health_status import (
    _build_corrector_health as _build_corrector_health,
    _derive_analysis_profile as _derive_analysis_profile,
    _derive_degraded_reasons as _derive_degraded_reasons,
    _build_mode_capabilities as _build_mode_capabilities,
    _derive_backend_warning as _derive_backend_warning,
)
from .review_diagnostics import (
    _dependency_diagnostics as _dependency_diagnostics,
)
from .review_result import (
    _sentences_for_ai as _sentences_for_ai,
    _classify_ai_result_after_validation as _classify_ai_result_after_validation,
)
from .http_errors import (
    _validation_error_details as _validation_error_details,
)
from .review_jobs import ReviewJobs
from .review_payload import _active_job_key as _active_job_key, _cache_key as _cache_key
from . import check_service, health_status, local_writing, review_diagnostics, review_service

logger = logging.getLogger(__name__)


REPO_ROOT = Path(__file__).resolve().parents[3]
ENV_FILE_PATH = REPO_ROOT / ".env"
ENV_FILE_LOADED = _load_dotenv_file(ENV_FILE_PATH)
# Dynamic Vercel previews are opt-in and project scoped.  Never allow all
# *.vercel.app origins in production.
SHUDDHO_VERCEL_PREVIEW_REGEX = (
    r"https://shuddho-web-editor-[a-z0-9-]+-rumman52s-projects\.vercel\.app"
)
ALLOWED_ORIGIN_REGEX = (
    r"^(chrome-extension://[a-p]{32}|https?://(localhost|127\.0\.0\.1)(:\d+)?|"
    + SHUDDHO_VERCEL_PREVIEW_REGEX
    + r")$"
    if (resolve_prefixed_env("ALLOW_VERCEL_PREVIEWS", default="false") or "false").strip().lower() in {"1", "true", "yes", "on"}
    else r"^(chrome-extension://[a-p]{32}|https?://(localhost|127\.0\.0\.1)(:\d+)?)$"
)
STARTUP_TIMESTAMP = datetime.now(timezone.utc)
LLM_PROVIDER_ENV_VAR = "SHUDDHO_LLM_PROVIDER"
LLM_ENABLED_ENV_VAR = "SHUDDHO_ENABLE_LLM"
LOG_RAW_TEXT_ENV_VAR = "SHUDDHO_LOG_RAW_TEXT"
MAX_AI_CHECK_CHARS = int(resolve_prefixed_env("MAX_AI_TEXT_CHARS", default="5000") or "5000")


class AiCheckRequest(BaseModel):
    text: str
    language: Literal["bn"] = "bn"

    @field_validator("text")
    @classmethod
    def validate_text(cls, value: str) -> str:
        if not value or not value.strip():
            raise ValueError("text must not be empty")
        if len(value) > MAX_AI_CHECK_CHARS:
            raise ValueError(f"text too large; max {MAX_AI_CHECK_CHARS} chars")
        return value


def _resolve_backend_version(base_version: str) -> str:
    git_sha = _git_short_sha()
    if not git_sha:
        return base_version
    return f"{base_version}+git.{git_sha}"


def _git_short_sha() -> str | None:
    try:
        result = subprocess.run(
            ["git", "rev-parse", "--short", "HEAD"],
            cwd=REPO_ROOT,
            capture_output=True,
            check=False,
            text=True,
            timeout=2,
        )
    except (OSError, subprocess.SubprocessError):
        return None
    if result.returncode != 0:
        return None
    value = result.stdout.strip()
    return value or None


logger.info(
    "Shuddho API environment env_file=%s exists=%s loaded=%s",
    ENV_FILE_PATH,
    ENV_FILE_PATH.is_file(),
    ENV_FILE_LOADED,
)
ALLOWED_ORIGINS = _parse_allowed_origins(resolve_prefixed_env("ALLOWED_ORIGINS"))

app = FastAPI(title="Rukh AI API", version="0.1.0")
BACKEND_VERSION = _resolve_backend_version(app.version)


@app.exception_handler(RequestValidationError)
async def request_validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    details = _validation_error_details(exc)
    # Invalid bodies can contain credentials or private text, including when
    # writing diagnostics explicitly opt in to raw text logging.
    logger.error(
        "REQUEST_VALIDATION_ERROR path=%s method=%s error_types=%s",
        request.url.path,
        request.method,
        [item["type"] for item in details],
    )
    return JSONResponse(
        status_code=422,
        content={
            "error": "request_validation_error",
            "message": "Request body did not match backend schema.",
            "detail": details,
        },
    )
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=ALLOWED_ORIGIN_REGEX,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["content-type", "authorization", "x-request-id", "x-user-id", "x-tenant-id", "idempotency-key", "last-event-id"],
    expose_headers=["Location", "Idempotent-Replayed"],
)

# Optional, independently deployed worker and authenticated routes. The free
# writing profile is never used to establish ownership of coworker resources.
from services.coworker.config import enabled as coworker_enabled

if coworker_enabled():
    from services.coworker.api import mount as mount_coworker
    from services.coworker.config import Settings as CoworkerSettings
    from services.coworker.container import Container as CoworkerContainer
    mount_coworker(app, CoworkerContainer.create(CoworkerSettings.from_env()))

normalizer = BanglaNormalizer()
spell_engine = SpellEngine(
    runtime_csv_path=REPO_ROOT / "data" / "runtime" / "lexicon" / "runtime_words.csv"
)
rule_engine = RuleEngine()
suggestion_manager = SuggestionManager()
detector_service = DetectorService.from_environment(os.environ)
corrector_service = CorrectorService.from_environment(os.environ)
candidate_generator = CandidateGenerator()
feedback_store = FeedbackStore()
ranking_pipeline = SuggestionRankingPipeline(feedback_store=feedback_store)
analysis_pipeline = AnalysisPipeline(
    normalizer=normalizer,
    spell_engine=spell_engine,
    rule_engine=rule_engine,
    suggestion_manager=suggestion_manager,
    detector_service=detector_service,
    corrector_service=corrector_service,
    candidate_generator=candidate_generator,
    ranking_pipeline=ranking_pipeline,
)
tone_analyzer = ToneAnalyzer()
analyze_cache: ContentHashCache[AnalyzeResponse] = ContentHashCache(ttl_seconds=8.0, max_entries=128)
rewrite_cache: ContentHashCache[RewriteResponse] = ContentHashCache(ttl_seconds=20.0, max_entries=64)
tone_cache: ContentHashCache[ToneAnalysisResponse] = ContentHashCache(ttl_seconds=20.0, max_entries=64)
llm_provider_cache: ContentHashCache[dict[str, Any]] = ContentHashCache(ttl_seconds=86_400, max_entries=128)
# Backward-compatible alias for tests/utilities; stores provider results only.
llm_cache = llm_provider_cache
llm_failures: dict[str, list[float]] = {}
llm_circuit_until: dict[str, float] = {}
llm_provider_state: dict[str, dict[str, Any]] = {}
# Resolve the compatibility binding when a worker runs so callers can substitute the provider.
review_jobs = ReviewJobs(
    lambda *args, **kwargs: _run_ai_check(*args, **kwargs),
    logger,
    workers=int(os.environ.get("SHUDDHO_LLM_JOB_WORKERS", "4") or "4"),
)
llm_jobs = review_jobs.jobs
llm_active_job_keys = review_jobs.active_keys
llm_jobs_lock = review_jobs.lock
llm_executor = review_jobs.executor


writing_router = APIRouter()


@writing_router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return _build_health_response()


@writing_router.get("/health/deep", response_model=HealthDeepResponse)
def health_deep() -> HealthDeepResponse:
    return _build_health_deep_response()


@writing_router.get("/")
def root() -> dict[str, str]:
    return {"message": "Shuddho API is running"}


@writing_router.get("/version")
def version() -> dict[str, str]:
    commit = (
        os.environ.get("RENDER_GIT_COMMIT")
        or os.environ.get("VERCEL_GIT_COMMIT_SHA")
        or os.environ.get("SOURCE_VERSION")
        or _git_short_sha()
        or "unknown"
    )
    build_time = os.environ.get("BUILD_TIME") or STARTUP_TIMESTAMP.isoformat()
    return {
        "commit": commit,
        "build_time": build_time,
        "llm_pipeline_version": "validation-fix-v1",
    }


@writing_router.post("/analyze", response_model=AnalyzeResponse)
def analyze(payload: AnalyzeRequest) -> AnalyzeResponse:
    return local_writing.analyze(
        payload,
        _preferences_service=_preferences_service,
        feedback_store=feedback_store,
        analysis_pipeline=analysis_pipeline,
        analyze_cache=analyze_cache,
        spell_engine=spell_engine,
        BACKEND_VERSION=BACKEND_VERSION,
    )


@writing_router.post("/feedback", response_model=FeedbackRecord)
@writing_router.post("/api/feedback", response_model=FeedbackRecord)
def feedback(payload: FeedbackRequest) -> FeedbackRecord:
    return feedback_store.save(payload)


@writing_router.get("/api/preferences", response_model=ApiPreferences)
def get_api_preferences(user_id: str = Query(min_length=1, max_length=128)) -> ApiPreferences:
    stored = feedback_store.load_editor_preferences(user_id)
    return ApiPreferences.model_validate(stored or {"user_id": user_id})


@writing_router.put("/api/preferences", response_model=ApiPreferences)
def put_api_preferences(payload: ApiPreferences, user_id: str = Query(min_length=1, max_length=128)) -> ApiPreferences:
    # Profile IDs prevent accidental collisions; they are not authentication.
    # Part 2 replaces this legacy boundary with authenticated account ownership.
    stored = payload.model_copy(update={"user_id": user_id})
    feedback_store.save_editor_preferences(user_id, stored.model_dump(mode="json"))
    return stored

@writing_router.post("/api/check", response_model=CanonicalCheckResponse)
def check_canonical(payload: ApiCheckRequest) -> CanonicalCheckResponse:
    return check_service.check(
        payload,
        analyze=analyze,
        _create_llm_review_job=_create_llm_review_job,
        _run_ai_check=_run_ai_check,
        corrector_service=corrector_service,
        detector_service=detector_service,
        response_model=CanonicalCheckResponse,
        logger=logger,
    )


@writing_router.post("/api/ai/check", response_model=AiCheckResponse)
def ai_check(payload: AiCheckRequest) -> AiCheckResponse:
    request_id = datetime.now(timezone.utc).isoformat()
    logger.info("CHECK_START request_id=%s text_length=%s includeLLM=%s asyncLLM=%s mode=%s", request_id, len(payload.text), True, False, "review_candidates")
    return _run_ai_check(payload.text, request_id)


@writing_router.post("/api/llm/review")
def create_llm_review(payload: LlmReviewRequest) -> dict:
    return _create_llm_review_job(payload.text, payload.language, payload.local_suggestions, payload.mode, payload.request_id)


@writing_router.get("/api/llm/review/{job_id}")
def get_llm_review(job_id: str) -> dict:
    return review_jobs.get(job_id)


@writing_router.get("/api/llm/debug")
def llm_debug() -> dict:
    return review_diagnostics.build_review_debug(
        _is_circuit_open=_is_circuit_open,
        _provider_safe_state=_provider_safe_state,
    )


@writing_router.post("/rewrite", response_model=RewriteResponse)
def rewrite(payload: RewriteRequest) -> RewriteResponse:
    return local_writing.rewrite(
        payload,
        _preferences_service=_preferences_service,
        _rewrite_service=_rewrite_service,
        rewrite_cache=rewrite_cache,
        detector_service=detector_service,
        corrector_service=corrector_service,
    )


@writing_router.post("/tone/analyze", response_model=ToneAnalysisResponse)
def analyze_tone(payload: ToneAnalysisRequest) -> ToneAnalysisResponse:
    return local_writing.analyze_tone(
        payload,
        tone_analyzer=tone_analyzer,
        tone_cache=tone_cache,
    )


@writing_router.post("/api/rewrite", response_model=RewriteResponse)
def rewrite_api(payload: RewriteRequest) -> RewriteResponse:
    return rewrite(payload)


@writing_router.post("/api/tone", response_model=ToneAnalysisResponse)
def tone_api(payload: ToneAnalysisRequest) -> ToneAnalysisResponse:
    return analyze_tone(payload)


@writing_router.post("/api/events")
def events_api(payload: dict) -> dict[str, bool]:
    return {"ok": True}


@writing_router.get("/preferences/{user_id}", response_model=UserPreferences)
def get_preferences(user_id: str) -> UserPreferences:
    return _preferences_service().load(user_id) or UserPreferences(user_id=user_id)


@writing_router.post("/preferences/{user_id}", response_model=UserPreferences)
def save_preferences(user_id: str, payload: UserPreferences) -> UserPreferences:
    return _preferences_service().save(user_id, payload)


def _preferences_service() -> UserPreferencesService:
    return UserPreferencesService(feedback_store)


def _llm_config() -> tuple[bool, str, str, str | None]:
    config = resolve_llm_config(os.environ)
    return config.enabled, config.provider, config.model, config.api_key


def _provider_safe_state(
    provider: str | None, model: str, configured: bool, api_key: str | None, status: str, warnings: list[str],
) -> dict[str, Any] | None:
    return review_diagnostics.provider_safe_state(
        provider, model, configured, api_key, status, warnings,
        llm_provider_state=llm_provider_state,
        llm_failures=llm_failures,
        _is_circuit_open=_is_circuit_open,
    )


def _llm_safe_status() -> dict[str, Any]:
    return review_diagnostics.build_safe_review_status(
        _is_circuit_open=_is_circuit_open,
        _provider_safe_state=_provider_safe_state,
    )


def _log_raw_text_enabled() -> bool:
    return os.environ.get(LOG_RAW_TEXT_ENV_VAR, "false").strip().lower() == "true"


FALLBACK_ELIGIBLE_STATUSES = {"circuit_open", "dependency_missing", "missing_key", "auth_or_forbidden", "credits_or_payment_required", "model_not_found", "timeout", "truncated", "rate_limited", "network_error", "provider_error", "invalid_json", "invalid_schema", "failed"}


def run_configured_provider(
    provider_config: dict[str, Any],
    text: str,
    request_id: str,
    sentences: list[dict[str, Any]],
    local_suggestions: list[dict[str, Any]],
    candidates: list[dict[str, Any]],
    timeout_seconds: float,
) -> dict[str, Any]:
    return review_service.run_configured_provider(
        provider_config, text, request_id, sentences, local_suggestions, candidates, timeout_seconds,
        is_circuit_open=_is_circuit_open, run_gemma_check=run_gemma_check, run_deepseek_check=run_deepseek_check,
    )


def _record_provider_attempt(result: dict[str, Any]) -> None:
    provider = str(result.get("provider") or "")
    model = str(result.get("model") or "")
    if not provider or not model or not result.get("called"):
        return
    key = f"{provider}:{model}"
    status = str(result.get("status") or "failed")
    previous = llm_provider_state.get(key, {})
    failed = status not in {"completed", "completed_empty", "completed_rejected", "circuit_open"}
    consecutive = (int(previous.get("consecutive_failures") or 0) + 1) if failed else 0
    llm_provider_state[key] = {
        "last_request_status": status,
        "last_http_status": result.get("http_status"),
        "last_attempt_at": datetime.now(timezone.utc).isoformat(),
        "consecutive_failures": consecutive,
    }
    if failed:
        _record_llm_failure(provider, model, [*(result.get("warnings") or []), status])


def _run_provider_chain(config: Any, text: str, request_id: str, sentences: list[dict[str, Any]], local_suggestions: list[dict[str, Any]], candidates: list[dict[str, Any]], timeout: float) -> dict[str, Any]:
    return review_service.run_provider_chain(
        config, text, request_id, sentences, local_suggestions, candidates, timeout,
        run_configured_provider=run_configured_provider, record_provider_attempt=_record_provider_attempt,
    )


def _run_ai_check(
    text: str,
    request_id: str,
    local_suggestions: list[dict[str, Any]] | None = None,
    timeout_seconds: float | None = None,
) -> AiCheckResponse:
    return review_service.run_ai_check(
        text, request_id, local_suggestions, timeout_seconds,
        cache=llm_provider_cache, run_provider=_run_provider_chain, logger=logger,
    )


def _create_llm_review_job(text: str, language: str, local_suggestions: list[dict], mode: str, request_id: str | None = None) -> dict:
    return review_jobs.create(text, language, local_suggestions, mode, request_id, run_job=_run_llm_job)


def _run_llm_job(job_id: str, text: str, candidates: list[dict], local_suggestions: list[dict], request_id: str) -> None:
    review_jobs.run(job_id, text, candidates, local_suggestions, request_id)


def _record_llm_failure(provider: str, model: str, warnings: list[str]) -> None:
    failure_markers = ("timeout", "rate", "server", "invalid_json", "failed", "network")
    if not any(any(marker in warning for marker in failure_markers) for warning in warnings):
        return
    key = f"{provider}:{model}"
    now = time.time()
    window = int(os.environ.get("SHUDDHO_LLM_CIRCUIT_WINDOW_SECONDS", "300"))
    llm_failures[key] = [t for t in llm_failures.get(key, []) if now - t <= window] + [now]
    if len(llm_failures[key]) >= int(os.environ.get("SHUDDHO_LLM_CIRCUIT_FAILURE_LIMIT", "5")):
        llm_circuit_until[key] = now + int(os.environ.get("SHUDDHO_LLM_CIRCUIT_COOLDOWN_SECONDS", "180"))


def _is_circuit_open(provider: str, model: str) -> bool:
    return time.time() < llm_circuit_until.get(f"{provider}:{model}", 0)


def _rewrite_service() -> RewriteService:
    return RewriteService(analysis_pipeline)


def _build_health_response() -> HealthResponse:
    return health_status.build_health(
        detector_service=detector_service,
        corrector_service=corrector_service,
        ALLOWED_ORIGINS=ALLOWED_ORIGINS,
        BACKEND_VERSION=BACKEND_VERSION,
        STARTUP_TIMESTAMP=STARTUP_TIMESTAMP,
        MAX_AI_CHECK_CHARS=MAX_AI_CHECK_CHARS,
    )


def _build_health_deep_response() -> HealthDeepResponse:
    return health_status.build_health_deep(
        _build_health_response=_build_health_response,
        _llm_safe_status=_llm_safe_status,
        detector_service=detector_service,
        corrector_service=corrector_service,
        spell_engine=spell_engine,
        BACKEND_VERSION=BACKEND_VERSION,
        STARTUP_TIMESTAMP=STARTUP_TIMESTAMP,
        ENV_FILE_PATH=ENV_FILE_PATH,
        ENV_FILE_LOADED=ENV_FILE_LOADED,
    )


app.include_router(writing_router)


detector_runtime = detector_service.runtime_status()
corrector_runtime = corrector_service.runtime_status()
analysis_profile = _derive_analysis_profile(detector_runtime, corrector_runtime)
degraded_reasons = _derive_degraded_reasons(detector_runtime, corrector_runtime)

logger.info(
    "Shuddho API startup env_file=%s detector_status=%s detector_reason=%s detector_checkpoint=%s detector_checkpoint_exists=%s "
    "corrector_status=%s corrector_reason=%s corrector_checkpoint=%s corrector_checkpoint_exists=%s analysis_profile=%s degraded_reasons=%s allowed_origins=%s backend_version=%s",
    ENV_FILE_PATH,
    detector_runtime.status,
    detector_runtime.reason,
    detector_runtime.checkpoint,
    detector_runtime.checkpoint_exists,
    corrector_runtime.status,
    corrector_runtime.reason,
    corrector_runtime.checkpoint,
    corrector_runtime.checkpoint_exists,
    analysis_profile.value,
    degraded_reasons,
    ALLOWED_ORIGINS,
    BACKEND_VERSION,
)
if degraded_reasons:
    logger.warning(
        "Shuddho API is running in degraded local analysis mode reasons=%s detector_fix=%s corrector_fix=%s",
        degraded_reasons,
        f"Set {DetectorService.__name__} checkpoint via SHUDDHO_DETECTOR_CHECKPOINT or create {DetectorService._configured_checkpoint_path(None)}",
        "Set SHUDDHO_CORRECTOR_CHECKPOINT or train with 'python -m ml.corrector.train --config ml/training/configs/corrector.base.json'",
    )
