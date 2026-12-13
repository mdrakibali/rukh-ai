from __future__ import annotations
from collections.abc import Callable
import os
from typing import Any
from services.api.shuddho_api.llm_deepseek import DEEPSEEK_ENDPOINT, max_output_tokens as deepseek_max_output_tokens
from services.api.shuddho_api.llm_provider import resolve_llm_config, resolve_llm_response_mode


def provider_safe_state(
    provider: str | None,
    model: str,
    configured: bool,
    api_key: str | None,
    status: str,
    warnings: list[str],
    *,
    llm_provider_state: dict[str, dict[str, Any]],
    llm_failures: dict[str, list[float]],
    _is_circuit_open: Callable[[str, str], bool],
) -> dict[str, Any] | None:
    if not provider:
        return None
    key = f"{provider}:{model}"
    operational = llm_provider_state.get(key, {})
    circuit_open = _is_circuit_open(provider, model)
    return {
        "provider": provider,
        "model": model,
        "configured": configured,
        "configuration_status": "ready" if configured else status,
        "api_key_present": bool(api_key),
        "circuit_open": circuit_open,
        "status": operational.get("last_request_status") or ("ready" if configured and not circuit_open else status),
        "last_request_status": operational.get("last_request_status"),
        "last_http_status": operational.get("last_http_status"),
        "last_attempt_at": operational.get("last_attempt_at"),
        "consecutive_failures": operational.get("consecutive_failures", len(llm_failures.get(key, []))),
        "warnings": list(warnings),
    }


def _dependency_diagnostics(config: Any) -> dict[str, Any]:
    import httpx

    google_genai_installed = False
    google_genai_version = None
    try:
        import google.genai as google_genai  # type: ignore
        google_genai_installed = True
        google_genai_version = getattr(google_genai, "__version__", None)
    except Exception:
        google_genai_installed = False
    return {
        "transport": "httpx" if config.provider == "deepseek" else "google-genai" if config.provider == "gemma" else None,
        "httpx_version": httpx.__version__,
        "google_genai_installed": google_genai_installed,
        "google_genai_version": google_genai_version,
        "provider_configured": config.configured,
        "provider": config.provider,
        "model": config.model,
        "api_key_present": bool(config.api_key),
        "fallback_provider": config.fallback_provider,
        "fallback_model": config.fallback_model,
        "fallback_api_key_present": bool(config.fallback_api_key),
    }


def build_review_debug(*,
    _is_circuit_open: Callable[[str, str], bool],
    _provider_safe_state: Callable[..., dict[str, Any] | None],
) -> dict:
    config = resolve_llm_config(os.environ)
    response_mode = resolve_llm_response_mode(config, os.environ)
    primary = _provider_safe_state(config.provider, config.model, config.configured, config.api_key, config.status, config.warnings)
    fallback = _provider_safe_state(config.fallback_provider, config.fallback_model, config.fallback_configured, config.fallback_api_key, config.fallback_status, config.fallback_warnings)
    primary_open = _is_circuit_open(config.provider, config.model)
    fallback_open = bool(config.fallback_provider and _is_circuit_open(config.fallback_provider, config.fallback_model))
    if not config.enabled:
        debug_status = "unavailable"
    elif not config.configured:
        debug_status = "configuration_error" if config.status == "configuration_error" else config.status
    elif primary_open and (not config.fallback_provider or fallback_open):
        debug_status = "circuit_open"
    else:
        debug_status = "ready"
    return {
        "enabled": config.enabled,
        "configured": config.configured,
        "provider": config.provider,
        "model": config.model,
        "status": debug_status,
        "warnings": [*config.warnings, *response_mode.warnings],
        "dependencies": _dependency_diagnostics(config),
        "api_key_present": bool(config.api_key),
        "has_api_key": bool(config.api_key),
        "primary": primary,
        "fallback": fallback,
        "fallback_provider": config.fallback_provider,
        "fallback_model": config.fallback_model,
        "fallback_configured": config.fallback_configured,
        "on_check": os.environ.get("SHUDDHO_LLM_ON_CHECK", "manual").strip().lower(),
        "endpoint": DEEPSEEK_ENDPOINT if config.provider == "deepseek" else "https://generativelanguage.googleapis.com",
        "interactive_timeout_seconds": float(os.environ.get("SHUDDHO_LLM_INTERACTIVE_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "45"))),
        "background_timeout_seconds": float(os.environ.get("SHUDDHO_LLM_BACKGROUND_TIMEOUT_SECONDS", "50")),
        "timeout_seconds": float(os.environ.get("SHUDDHO_LLM_TOTAL_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "50"))),
        "gemma_timeout_seconds": float(os.environ.get("SHUDDHO_GEMMA_TIMEOUT_SECONDS", "40")),
        "deepseek_timeout_seconds": float(os.environ.get("SHUDDHO_DEEPSEEK_TIMEOUT_SECONDS", "15")),
        "cache_ttl_seconds": int(os.environ.get("SHUDDHO_LLM_CACHE_TTL_SECONDS", "86400")),
        "timeout_settings": {
            "interactive_seconds": float(os.environ.get("SHUDDHO_LLM_INTERACTIVE_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "45"))),
            "background_seconds": float(os.environ.get("SHUDDHO_LLM_BACKGROUND_TIMEOUT_SECONDS", "60")),
            "default_seconds": float(os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "35")),
        },
        "circuit_open": primary_open,
        "circuit_state": "open" if _is_circuit_open(config.provider, config.model) else "closed",
        "thinking_level": "disabled" if config.provider == "deepseek" else os.environ.get("SHUDDHO_GEMMA_THINKING_LEVEL", "minimal"),
        "response_mode": response_mode.effective,
        "requested_response_mode": response_mode.requested,
        "effective_response_mode": response_mode.effective,
        "max_output_tokens": int(os.environ.get("SHUDDHO_LLM_MAX_COMPLETION_TOKENS", "1400")),
        "max_candidates": int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATES", "8")),
        "max_candidate_chars": int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATE_CHARS", "2200")),
        "max_ai_text_chars": int(os.environ.get("SHUDDHO_MAX_AI_TEXT_CHARS", "5000")),
    }


def build_safe_review_status(*,
    _is_circuit_open: Callable[[str, str], bool],
    _provider_safe_state: Callable[..., dict[str, Any] | None],
) -> dict[str, Any]:
    config = resolve_llm_config(os.environ)
    response_mode = resolve_llm_response_mode(config, os.environ)
    primary_open = _is_circuit_open(config.provider, config.model)
    primary = _provider_safe_state(config.provider, config.model, config.configured, config.api_key, config.status, config.warnings)
    fallback = _provider_safe_state(config.fallback_provider, config.fallback_model, config.fallback_configured, config.fallback_api_key, config.fallback_status, config.fallback_warnings)
    return {
        "enabled": config.enabled,
        "provider": config.provider,
        "model": config.model,
        "configured": config.configured,
        "api_key_present": bool(config.api_key),
        "primary": primary,
        "fallback": fallback,
        "circuit_open": primary_open,
        "warnings": [*config.warnings, *response_mode.warnings],
        "status": config.status,
        "dependencies": _dependency_diagnostics(config),
        "cache_enabled": True,
        "on_check": os.environ.get("SHUDDHO_LLM_ON_CHECK", "manual").strip().lower(),
        "interactive_timeout_seconds": float(os.environ.get("SHUDDHO_LLM_INTERACTIVE_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "45"))),
        "background_timeout_seconds": float(os.environ.get("SHUDDHO_LLM_BACKGROUND_TIMEOUT_SECONDS", "50")),
        "timeout_seconds": float(os.environ.get("SHUDDHO_LLM_TOTAL_TIMEOUT_SECONDS", os.environ.get("SHUDDHO_LLM_TIMEOUT_SECONDS", "50"))),
        "gemma_timeout_seconds": float(os.environ.get("SHUDDHO_GEMMA_TIMEOUT_SECONDS", "40")),
        "deepseek_timeout_seconds": float(os.environ.get("SHUDDHO_DEEPSEEK_TIMEOUT_SECONDS", "15")),
        "cache_ttl_seconds": int(os.environ.get("SHUDDHO_LLM_CACHE_TTL_SECONDS", "86400")),
        "thinking_level": "disabled" if config.provider == "deepseek" else os.environ.get("SHUDDHO_GEMMA_THINKING_LEVEL", "minimal"),
        "response_mode": response_mode.effective,
        "requested_response_mode": response_mode.requested,
        "effective_response_mode": response_mode.effective,
        "max_output_tokens": deepseek_max_output_tokens() if config.provider == "deepseek" else int(os.environ.get("SHUDDHO_LLM_MAX_COMPLETION_TOKENS", "1400")),
        "max_candidates": int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATES", "8")),
        "max_candidate_chars": int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATE_CHARS", "2200")),
        "max_ai_text_chars": int(os.environ.get("SHUDDHO_MAX_AI_TEXT_CHARS", "5000")),
    }
