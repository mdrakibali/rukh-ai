"""Provider admission, result caching and reporting for synchronous reviews."""
from __future__ import annotations

import logging
import os
import time
from collections.abc import Callable
from typing import Any

from services.analysis.shuddho_analysis.incremental_cache import ContentHashCache
from shared.llm.config import LlmProviderConfig

from .diagnostic_values import _dedupe_strings, _safe_timings
from .http_models import AiCheckResponse
from .llm_candidates import build_llm_candidates
from .llm_provider import LlmProviderResult, resolve_llm_config
from .review_payload import _cache_key
from .review_result import _classify_ai_result_after_validation, _sentences_for_ai


def _provider_configured(config: Any, fallback: bool = False) -> dict[str, Any]:
    return {
        "provider": config.fallback_provider if fallback else config.provider,
        "model": config.fallback_model if fallback else config.model,
        "api_key": config.fallback_api_key if fallback else config.api_key,
        "configured": config.fallback_configured if fallback else config.configured,
        "status": config.fallback_status if fallback else config.status,
        "warnings": list(config.fallback_warnings if fallback else config.warnings),
    }


def _provider_attempt(role: str, result: dict[str, Any]) -> dict[str, Any]:
    return {
        "role": role,
        "provider": result.get("provider"),
        "model": result.get("model"),
        "called": bool(result.get("called")),
        "configured": bool(result.get("configured")),
        "status": result.get("status"),
        "http_status": result.get("http_status"),
        "error_code": result.get("error_code"),
        "retry_after_seconds": result.get("retry_after_seconds"),
        "duration_ms": (result.get("timings") or {}).get("llm_ms"),
        "warnings": result.get("warnings") or [],
    }


def run_configured_provider(
    provider_config: dict[str, Any],
    text: str,
    request_id: str,
    sentences: list[dict[str, Any]],
    local_suggestions: list[dict[str, Any]],
    candidates: list[dict[str, Any]],
    timeout_seconds: float,
    *,
    is_circuit_open: Callable[[str, str], bool],
    run_gemma_check: Callable[..., Any],
    run_deepseek_check: Callable[..., Any],
) -> dict[str, Any]:
    provider = provider_config.get("provider")
    model = provider_config.get("model") or ""
    if not provider_config.get("configured") or not provider_config.get("api_key"):
        warning = {"gemma": "google_api_key_missing", "deepseek": "deepseek_api_key_missing"}.get(str(provider), "unsupported_llm_provider")
        status = provider_config.get("status") or "missing_key"
        return LlmProviderResult(provider=str(provider or "disabled"), model=model, configured=False, status=status, warnings=[*(provider_config.get("warnings") or []), warning], response_mode="none").model_dump()
    if is_circuit_open(str(provider), model):
        return LlmProviderResult(provider=str(provider), model=model, called=False, configured=True, status="circuit_open", warnings=["llm_circuit_open"], response_mode="none").model_dump()
    if provider == "gemma":
        return run_gemma_check(text=text, model=model, api_key=provider_config.get("api_key") or "", timeout_seconds=timeout_seconds, request_id=request_id, sentences=sentences, local_suggestions=local_suggestions, candidates=candidates)
    if provider == "deepseek":
        return run_deepseek_check(text=text, model=model, api_key=provider_config.get("api_key") or "", timeout_seconds=timeout_seconds, request_id=request_id, sentences=sentences, local_suggestions=local_suggestions, candidates=candidates)
    return LlmProviderResult(provider=str(provider or "disabled"), model=model, status="unsupported_provider", warnings=["unsupported_llm_provider"]).model_dump()


def run_provider_chain(
    config: LlmProviderConfig,
    text: str,
    request_id: str,
    sentences: list[dict[str, Any]],
    local_suggestions: list[dict[str, Any]],
    candidates: list[dict[str, Any]],
    timeout: float,
    *,
    run_configured_provider: Callable[..., dict[str, Any]],
    record_provider_attempt: Callable[[dict[str, Any]], None],
) -> dict[str, Any]:
    total_deadline = max(1.0, float(timeout))
    primary_env = "SHUDDHO_DEEPSEEK_TIMEOUT_SECONDS" if config.provider == "deepseek" else "SHUDDHO_GEMMA_TIMEOUT_SECONDS"
    default_timeout = "15" if config.provider == "deepseek" else "30"
    primary_timeout = min(total_deadline, max(1.0, float(os.environ.get(primary_env, os.environ.get("SHUDDHO_LLM_PRIMARY_TIMEOUT_SECONDS", default_timeout)) or default_timeout)))
    primary_cfg = _provider_configured(config)
    result = run_configured_provider(primary_cfg, text, request_id, sentences, local_suggestions, candidates, primary_timeout)
    record_provider_attempt(result)
    result = _classify_ai_result_after_validation(text, result)
    attempts = [_provider_attempt("primary", result)]
    result["provider_attempts"] = attempts
    return result


def run_ai_check(
    text: str,
    request_id: str,
    local_suggestions: list[dict[str, Any]] | None = None,
    timeout_seconds: float | None = None,
    *,
    cache: ContentHashCache[dict[str, Any]] | dict[str, dict[str, Any]],
    run_provider: Callable[..., dict[str, Any]],
    logger: logging.Logger,
) -> AiCheckResponse:
    config = resolve_llm_config(os.environ)
    base = {"provider": config.provider, "model": config.model, "llm_enabled": config.enabled, "configured": config.configured, "warnings": list(config.warnings), "status": config.status if config.status != "completed" else "attempted"}
    if not config.enabled:
        return AiCheckResponse(**{**base, "status": config.status if config.status != "completed" else "disabled", "warnings": _dedupe_strings([*config.warnings, "llm_disabled"] if not config.warnings else config.warnings)})
    if not text.strip():
        return AiCheckResponse(**{**base, "status": "skipped", "warnings": _dedupe_strings([*config.warnings, "llm_empty_text_skipped"])})

    timeout = timeout_seconds if timeout_seconds is not None else float(os.environ.get("SHUDDHO_LLM_TOTAL_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "50")) or "50")
    max_ai_chars = int(os.environ.get("SHUDDHO_MAX_AI_TEXT_CHARS", "5000") or "5000")
    ai_text = text[:max_ai_chars]
    truncation_warnings = ["llm_text_truncated"] if len(text) > max_ai_chars else []
    locals_for_prompt = local_suggestions or []
    candidates = build_llm_candidates(ai_text, locals_for_prompt, max_sentences=int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATES", "8")), max_chars=int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATE_CHARS", "2200")), max_text_chars=int(os.environ.get("SHUDDHO_MAX_AI_TEXT_CHARS", "5000")))
    sentences = _sentences_for_ai(ai_text)
    cache_key = _cache_key(ai_text, locals_for_prompt, candidates, config.provider, config.model, config.fallback_provider, config.fallback_model)
    cache_ttl = int(os.environ.get("SHUDDHO_LLM_CACHE_TTL_SECONDS", "86400") or "86400")
    cached = cache.get(cache_key, ttl_seconds=cache_ttl) if isinstance(cache, ContentHashCache) else cache.get(cache_key)
    if cached and cached.get("kind") == "provider_result" and time.time() - cached.get("created_at", 0) < cache_ttl:
        result = dict(cached.get("result") or {})
        result.setdefault("called", True)
        result.setdefault("configured", True)
        result["timings"] = {**(result.get("timings") or {}), "cache_hit": True}
    else:
        result = run_provider(config, ai_text, request_id, sentences, locals_for_prompt, candidates, timeout)
        if result.get("status") in {"completed", "completed_empty", "completed_rejected"}:
            entry = {"kind": "provider_result", "created_at": time.time(), "result": result, "provider": result.get("provider"), "model": result.get("model")}
            if isinstance(cache, ContentHashCache):
                cache.set(cache_key, entry, ttl_seconds=cache_ttl)
            else:
                cache[cache_key] = entry
    warnings = _dedupe_strings([*config.warnings, *truncation_warnings, *(result.get("warnings") or [])])
    logger.info("ai_check_complete request_id=%s provider=%s model=%s status=%s http_status=%s text_length=%s sent_length=%s llm_ms=%s warnings=%s", request_id, result.get("provider") or config.provider, result.get("model") or config.model, result.get("status"), result.get("http_status"), len(text), len(ai_text), (result.get("timings") or {}).get("llm_ms"), len(warnings))
    return AiCheckResponse(suggestions=result.get("suggestions", []) or [], correctedText=result.get("correctedText"), documentAssessment=result.get("documentAssessment") or {}, warnings=warnings, provider=result.get("provider") or config.provider, model=result.get("model") or config.model, llm_enabled=config.enabled, configured=bool(result.get("configured", config.configured)), called=bool(result.get("called")), parsed=bool(result.get("parsed")), status=str(result.get("status") or "failed"), response_mode=str(result.get("response_mode") or "none"), http_status=result.get("http_status"), usage=result.get("usage") or {}, timings=_safe_timings(result.get("timings")), provider_attempts=result.get("provider_attempts") or [], diagnostics=result.get("diagnostics") or {}, ai_raw_suggestion_count=int(result.get("ai_raw_suggestion_count") or 0), ai_valid_suggestion_count=int(result.get("ai_valid_suggestion_count") or len(result.get("suggestions") or [])), ai_rejected_suggestion_count=int(result.get("ai_rejected_suggestion_count") or result.get("rejected_ai_suggestion_count") or 0), rejected_ai_suggestion_count=int(result.get("rejected_ai_suggestion_count") or result.get("ai_rejected_suggestion_count") or 0), ai_empty_reason=result.get("ai_empty_reason"))
