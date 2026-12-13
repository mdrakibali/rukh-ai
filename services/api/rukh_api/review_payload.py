from __future__ import annotations

import hashlib
import json
from typing import Any
from .diagnostic_values import _safe_timings, _dedupe_strings


def _normalize_job_status(status: str) -> str:
    return "completed" if status == "succeeded" else status


def _canonical_llm_job_payload(
    *,
    job_id: str,
    status: str,
    provider: str,
    model: str,
    suggestions: list[dict[str, Any]],
    local_suggestion_count: int,
    warnings: list[str] | None = None,
    response_mode: str = "none",
    called: bool = False,
    configured: bool = False,
    parsed: bool = False,
    http_status: int | None = None,
    usage: dict[str, Any] | None = None,
    timings: dict[str, Any] | None = None,
    provider_attempts: list[dict[str, Any]] | None = None,
    ai_raw_suggestion_count: int = 0,
    ai_valid_suggestion_count: int = 0,
    ai_rejected_suggestion_count: int = 0,
    ai_empty_reason: str | None = None,
    correctedText: str | None = None,
    documentAssessment: dict[str, Any] | None = None,
) -> dict[str, Any]:
    normalized_status = _normalize_job_status(status)
    used = normalized_status in {"completed", "completed_empty", "completed_rejected"} and parsed
    attempted = normalized_status not in {"queued", "skipped", "not_requested"}
    warn = _dedupe_strings(warnings or [])
    safe_timings = _safe_timings(timings or {})
    attempts = provider_attempts or []
    payload = {
        "job_id": job_id,
        "status": normalized_status,
        "llm_status": normalized_status,
        "llm_requested": True,
        "llm_attempted": attempted,
        "llm_used": used,
        "llm_provider": provider,
        "llm_model": model,
        "llm_response_mode": response_mode,
        "provider": provider,
        "model": model,
        "suggestions": suggestions,
        "local_suggestion_count": local_suggestion_count,
        "ai_suggestion_count": ai_valid_suggestion_count,
        "ai_raw_suggestion_count": ai_raw_suggestion_count,
        "ai_valid_suggestion_count": ai_valid_suggestion_count,
        "ai_rejected_suggestion_count": ai_rejected_suggestion_count,
        "rejected_ai_suggestion_count": ai_rejected_suggestion_count,
        "ai_empty_reason": ai_empty_reason,
        "correctedText": correctedText,
        "documentAssessment": documentAssessment or {},
        "warnings": warn,
        "usage": usage or {},
        "timings": safe_timings,
        "provider_attempts": attempts,
    }
    payload["llm"] = {
        "requested": True, "attempted": attempted, "used": used, "called": called,
        "configured": configured, "parsed": parsed, "status": normalized_status,
        "provider": provider, "model": model, "response_mode": response_mode,
        "http_status": http_status, "job_id": job_id, "warnings": warn,
        "provider_attempts": attempts, "ai_raw_suggestion_count": ai_raw_suggestion_count,
        "ai_valid_suggestion_count": ai_valid_suggestion_count,
        "ai_rejected_suggestion_count": ai_rejected_suggestion_count,
        "ai_empty_reason": ai_empty_reason, "usage": usage or {}, "timings": safe_timings,
    }
    return payload


def _active_job_key(text: str, local_suggestions: list[dict], provider: str, model: str, fallback_provider: str | None, fallback_model: str, mode: str) -> str:
    from services.api.shuddho_api.ai_review_schema import PROMPT_SCHEMA_VERSION
    normalized = " ".join(text.split())
    blob = json.dumps({"text": normalized, "provider": provider, "model": model, "fallback_provider": fallback_provider, "fallback_model": fallback_model, "mode": mode, "local": local_suggestions, "schema": PROMPT_SCHEMA_VERSION}, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(blob.encode("utf-8")).hexdigest()


def _cache_key(text: str, local_suggestions: list[dict], candidates: list[dict], provider: str, model: str, fallback_provider: str | None = None, fallback_model: str = "") -> str:
    from services.api.shuddho_api.ai_review_schema import PROMPT_SCHEMA_VERSION
    normalized = " ".join(text.split())
    blob = normalized + json.dumps(local_suggestions, sort_keys=True, ensure_ascii=False) + json.dumps(candidates, sort_keys=True, ensure_ascii=False) + provider + model + str(fallback_provider or "") + fallback_model + PROMPT_SCHEMA_VERSION + "v2"
    return hashlib.sha256(blob.encode("utf-8")).hexdigest()
