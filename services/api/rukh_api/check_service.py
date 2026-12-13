from __future__ import annotations
from collections.abc import Callable
import logging
import os
import time
from datetime import datetime, timezone
from typing import Any
from fastapi.encoders import jsonable_encoder
from fastapi.responses import JSONResponse
from pydantic import ValidationError
from services.analysis.shuddho_analysis.corrector_service import CorrectorService
from services.analysis.shuddho_analysis.detector import DetectorService
from services.api.shuddho_api.adapters import analyze_to_check_response
from services.api.shuddho_api.llm_provider import resolve_llm_config
from services.api.shuddho_api.suggestion_merge import build_canonical_preview, merge_suggestions, validate_ai_suggestions
from shared.schemas.python_models import AnalyzeRequest, AnalyzeResponse, CanonicalCheckRequest, CanonicalCheckResponse
from .http_models import AiCheckResponse, ApiCheckRequest
from .diagnostic_values import _safe_timings, _dedupe_strings
from .check_options import _should_run_llm, _should_run_async_llm, _llm_mode, _llm_allowed_on_check, _normalize_api_check_payload, _canonical_bool_options
from .review_result import _sentences_for_ai
from .http_errors import _validation_error_details


def check(payload: ApiCheckRequest, *,
    analyze: Callable[[AnalyzeRequest], AnalyzeResponse],
    _create_llm_review_job: Callable[..., dict],
    _run_ai_check: Callable[..., AiCheckResponse],
    corrector_service: CorrectorService,
    detector_service: DetectorService,
    response_model: type[CanonicalCheckResponse],
    logger: logging.Logger,
) -> CanonicalCheckResponse:
    normalized = _normalize_api_check_payload(payload)
    all_options = normalized.get("options") or {}
    include_llm = _should_run_llm(all_options)
    async_llm = _should_run_async_llm(all_options)
    llm_mode = _llm_mode(all_options, include_llm)
    canonical_normalized = {**normalized, "options": _canonical_bool_options(all_options)}
    try:
        canonical_payload = CanonicalCheckRequest(**canonical_normalized)
    except ValidationError as exc:
        details = _validation_error_details(exc)
        logger.error("CANONICAL_PAYLOAD_VALIDATION_ERROR error_types=%s", [item["type"] for item in details])
        return JSONResponse(status_code=422, content={"error": "canonical_payload_validation_error", "message": "Normalized request still failed internal schema validation.", "detail": details})

    started_at = time.time()
    request_id = datetime.now(timezone.utc).isoformat()
    logger.info("CHECK_START request_id=%s text_length=%s includeLLM=%s asyncLLM=%s mode=%s", request_id, len(canonical_payload.text), include_llm, async_llm, llm_mode)

    local_started = time.time()
    legacy = analyze(AnalyzeRequest(
        text=canonical_payload.text, user_id=canonical_payload.userId,
        personal_dictionary=normalized["personalDictionary"], mode=normalized["writingMode"],
    ))
    local_ms = int((time.time() - local_started) * 1000)
    response = analyze_to_check_response(legacy, request_id=request_id, text=canonical_payload.text, document_id=canonical_payload.documentId, revision=canonical_payload.revision)
    response_payload = response.model_dump(mode="json")
    local_suggestions = list(response_payload.get("suggestions") or [])
    local_count = len(local_suggestions)
    detector_runtime = detector_service.runtime_status()
    corrector_runtime = corrector_service.runtime_status()
    local_runtime_warnings = response_payload.get("warnings") or []
    corrector_missing_warning = (
        "sentence_level_corrector_unavailable"
        if (corrector_runtime.status != "ready" or not corrector_runtime.loaded)
        and "corrector_missing_checkpoint" not in local_runtime_warnings
        else None
    )

    config = resolve_llm_config(os.environ)
    llm_env_mode = os.environ.get("SHUDDHO_LLM_ON_CHECK", "manual").strip().lower()
    llm_requested = include_llm or llm_env_mode in {"always", "true"}
    if llm_requested and not include_llm and llm_env_mode in {"always", "true"} and llm_mode in {"none", "fast"}:
        llm_mode = "review_candidates"
    llm_allowed, llm_reason = _llm_allowed_on_check(llm_requested)
    ai = AiCheckResponse(provider=config.provider, model=config.model, llm_enabled=config.enabled, configured=config.configured, warnings=list(config.warnings), status="skipped")
    validated_ai: list[dict[str, Any]] = []
    merge_warnings: list[str] = []
    llm_ms: float | None = None
    job_id: str | None = None
    rejected_count = 0
    raw_ai_count = 0
    ai_empty_reason: str | None = None

    llm_block: dict[str, Any] = {
        "requested": llm_requested,
        "attempted": False,
        "used": False,
        "status": "skipped",
        "provider": config.provider,
        "model": config.model,
        "job_id": None,
        "warnings": list(config.warnings),
        "error": None,
        "cache_hit": False,
        "mode": llm_mode,
        "called": False,
        "configured": config.configured,
        "parsed": False,
        "http_status": None,
        "response_mode": "none",
        "llm_ms": None,
        "skip_reason": None,
    }

    if not llm_requested:
        ai.status = "skipped"
        llm_block["skip_reason"] = "include_llm_false"
        ai.warnings = []
    elif not llm_allowed:
        ai.status = "skipped"
        llm_block["skip_reason"] = llm_reason
    elif not canonical_payload.text.strip():
        ai.status = "skipped"
        ai.warnings.append("llm_empty_text_skipped")
        llm_block["skip_reason"] = "empty_text"
    elif not config.enabled or config.status in {"disabled", "missing_key", "unsupported_provider"} or not config.configured:
        ai.status = config.status
        ai.warnings = _dedupe_strings([*ai.warnings, *(config.warnings or [])])
        llm_block.update({"status": ai.status, "warnings": ai.warnings, "error": ai.warnings[0] if ai.warnings else None})
    elif async_llm:
        job = _create_llm_review_job(canonical_payload.text, canonical_payload.language, local_suggestions, llm_mode, request_id=request_id)
        job_id = job["job_id"]
        ai.status = "attempted"
        llm_block.update({"status": "queued", "job_id": job_id, "used": False, "attempted": True})
    else:
        llm_started = time.time()
        ai = _run_ai_check(canonical_payload.text, request_id, local_suggestions=local_suggestions, timeout_seconds=float(os.environ.get("SHUDDHO_LLM_INTERACTIVE_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "45")) or "45"))
        llm_ms = float(int((time.time() - llm_started) * 1000))
        llm_block.update({"status": ai.status, "warnings": list(ai.warnings), "error": ai.warnings[0] if ai.warnings and ai.status not in {"completed", "completed_empty"} else None, "llm_ms": llm_ms, "attempted": bool(ai.called)})
        if ai.status in {"completed", "completed_empty", "completed_rejected"}:
            sentences = _sentences_for_ai(canonical_payload.text)
            raw_ai_count = int(ai.ai_raw_suggestion_count or len(ai.suggestions or []))
            validated_ai, validation_warnings = validate_ai_suggestions(canonical_payload.text, ai.suggestions, sentences)
            rejected_count = max(0, raw_ai_count - len(validated_ai))
            if raw_ai_count == 0:
                ai_empty_reason = "model_returned_no_suggestions"
            elif not validated_ai:
                ai_empty_reason = "all_ai_suggestions_rejected"
            if ai.suggestions and rejected_count == len(ai.suggestions):
                validation_warnings = _dedupe_strings([*validation_warnings, "ai_suggestions_rejected"])
                ai.status = "completed_rejected"
            elif ai.status == "completed" and not validated_ai:
                ai.status = "completed_empty"
            merged_suggestions, merge_warnings = merge_suggestions(canonical_payload.text, local_suggestions, validated_ai, ai.provider, ai.model)
            response_payload["suggestions"] = merged_suggestions
            llm_block["used"] = ai.called and ai.parsed
            ai.warnings = _dedupe_strings([*ai.warnings, *validation_warnings, *merge_warnings])
        elif ai.status in {"timeout", "truncated", "invalid_json", "invalid_schema", "provider_error", "auth_or_forbidden", "credits_or_payment_required", "model_not_found", "content_filter", "network_error", "rate_limited", "failed", "circuit_open", "dependency_missing"}:
            ai_empty_reason = ai.status

    all_warnings = _dedupe_strings([
        *(response_payload.get("warnings") or []),
        *([corrector_missing_warning] if corrector_missing_warning else []),
        *ai.warnings,
        *merge_warnings,
    ])
    if llm_requested and ai.status not in {"completed", "completed_empty", "completed_rejected", "skipped", "attempted"} and not all_warnings:
        all_warnings.append(f"llm_{ai.status}")
    response_payload["warnings"] = all_warnings
    response_payload["llm_requested"] = llm_requested
    response_payload["llm_attempted"] = bool(ai.called or async_llm and job_id)
    response_payload["llm_used"] = bool(ai.status in {"completed", "completed_empty", "completed_rejected"} and ai.called and ai.parsed)
    response_payload["llm_model"] = ai.model
    response_payload["llm_status"] = ai.status if not (async_llm and job_id) else "queued"
    response_payload["llm_provider"] = ai.provider
    response_payload["llm_response_mode"] = ai.response_mode or llm_mode
    response_payload["usage"] = ai.usage
    response_payload["provider_attempts"] = ai.provider_attempts
    response_payload["rejected_ai_suggestion_count"] = rejected_count
    response_payload["ai_raw_suggestion_count"] = raw_ai_count
    response_payload["ai_valid_suggestion_count"] = len(validated_ai)
    response_payload["ai_rejected_suggestion_count"] = rejected_count
    response_payload["ai_empty_reason"] = ai_empty_reason
    if ai.status in {"completed", "completed_empty", "completed_rejected"} and "llm_text_truncated" not in ai.warnings:
        response_payload["correctedText"] = build_canonical_preview(canonical_payload.text, response_payload["suggestions"])
    else:
        response_payload["correctedText"] = response_payload.get("correctedText") or canonical_payload.text
    response_payload["documentAssessment"] = ai.documentAssessment if ai.status in {"completed", "completed_empty", "completed_rejected"} and ai.documentAssessment else response_payload.get("documentAssessment") or {}
    timings: dict[str, int | float | bool] = {
        "local_ms": local_ms,
        "llm_ms": llm_ms or 0,
        "total_ms": int((time.time() - started_at) * 1000),
        "cache_hit": bool(ai.timings.get("cache_hit")),
    }
    response_payload["timings"] = _safe_timings(timings)
    llm_block.update({
        "status": response_payload["llm_status"],
        "provider": ai.provider,
        "model": ai.model,
        "warnings": all_warnings if ai.status not in {"completed", "completed_empty"} else ai.warnings,
        "rejection_warnings": [warning for warning in all_warnings if warning.startswith("ai_suggestion") or warning == "ai_suggestions_rejected"],
        "called": ai.called,
        "configured": ai.configured,
        "parsed": ai.parsed,
        "http_status": ai.http_status,
        "response_mode": ai.response_mode,
        "llm_ms": llm_ms,
        "timings": ai.timings,
        "usage": ai.usage,
        "diagnostics": ai.diagnostics,
        "cache_hit": bool(ai.timings.get("cache_hit")),
        "attempted": response_payload["llm_attempted"],
        "ai_raw_suggestion_count": raw_ai_count,
        "ai_valid_suggestion_count": len(validated_ai),
        "ai_rejected_suggestion_count": rejected_count,
        "ai_empty_reason": ai_empty_reason,
    })
    response_payload["llm"] = llm_block
    response_payload["local_suggestion_count"] = local_count
    response_payload["ai_suggestion_count"] = len(validated_ai)
    response_payload["diagnostics"] = {
        "backendReachable": True,
        "backendStatus": "ok",
        "detectorLoaded": detector_runtime.loaded,
        "correctorLoaded": corrector_runtime.loaded,
        "correctorReason": corrector_runtime.reason,
        "llmEnabled": config.enabled,
        "llmConfigured": config.configured,
        "llmProvider": config.provider,
        "llmModel": config.model,
        "ai_raw_suggestion_count": raw_ai_count,
        "ai_valid_suggestion_count": len(validated_ai),
        "ai_rejected_suggestion_count": rejected_count,
        "ai_empty_reason": ai_empty_reason,
        "llm": {
            "requested": response_payload["llm_requested"],
            "attempted": response_payload["llm_attempted"],
            "used": response_payload["llm_used"],
            "status": response_payload["llm_status"],
            "provider": ai.provider,
            "model": ai.model,
            "called": ai.called,
            "configured": ai.configured,
            "parsed": ai.parsed,
            "http_status": ai.http_status,
            "rejected_ai_suggestion_count": rejected_count,
            "ai_raw_suggestion_count": raw_ai_count,
            "ai_valid_suggestion_count": len(validated_ai),
            "ai_rejected_suggestion_count": rejected_count,
            "ai_empty_reason": ai_empty_reason,
            "response_mode": ai.response_mode,
            "warnings": all_warnings,
            "rejection_warnings": [warning for warning in all_warnings if warning.startswith("ai_suggestion") or warning == "ai_suggestions_rejected"],
            "error": llm_block.get("error"),
            "skip_reason": llm_block.get("skip_reason"),
            "llm_ms": llm_ms,
            "timings": ai.timings,
            "usage": ai.usage,
            "diagnostics": ai.diagnostics,
            "cache_hit": bool(ai.timings.get("cache_hit")),
            "job_id": job_id,
        },
        "local": {"local_engine_mode": os.environ.get("SHUDDHO_LOCAL_ENGINE_MODE", "fallback"), "suggestion_count": local_count},
    }
    logger.info(
        "CHECK_LLM_STATUS request_id=%s includeLLM=%s llm_requested=%s llm_attempted=%s llm_used=%s llm_status=%s llm_provider=%s llm_model=%s llm_http_status=%s local_suggestion_count=%s ai_suggestion_count=%s rejected_ai_suggestion_count=%s warnings=%s",
        request_id,
        include_llm,
        response_payload["llm_requested"],
        response_payload["llm_attempted"],
        response_payload["llm_used"],
        response_payload["llm_status"],
        ai.provider,
        ai.model,
        ai.http_status,
        local_count,
        len(validated_ai),
        rejected_count,
        all_warnings,
    )
    logger.info("LLM_MERGE_DONE request_id=%s provider=%s model=%s status=%s http_status=%s local_count=%s ai_count=%s rejected_count=%s total_count=%s timings=%s warnings=%s", request_id, ai.provider, ai.model, response_payload["llm_status"], ai.http_status, local_count, len(validated_ai), rejected_count, len(response_payload.get("suggestions") or []), response_payload["timings"], all_warnings)
    try:
        return response_model(**response_payload)
    except ValidationError as exc:
        logger.error("CANONICAL_RESPONSE_VALIDATION_ERROR error_types=%s", [item["type"] for item in _validation_error_details(exc)])
        response_payload["warnings"] = _dedupe_strings([*(response_payload.get("warnings") or []), "canonical_response_validation_error"])
        return JSONResponse(status_code=200, content=jsonable_encoder(response_payload))
