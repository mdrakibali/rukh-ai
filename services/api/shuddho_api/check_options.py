from __future__ import annotations
import os
from typing import Any
from .http_models import ApiCheckRequest


def _as_bool(value: Any) -> bool:
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.strip().lower() in {"1", "true", "yes", "on"}
    if isinstance(value, (int, float)):
        return bool(value)
    return False


def _should_run_llm(options: dict[str, Any]) -> bool:
    if not isinstance(options, dict):
        return os.environ.get("SHUDDHO_CHECK_STRATEGY", "").strip().lower() == "ai_first"
    explicit_keys = ["includeLLM", "includeAi", "includeAI", "ai", "llm"]
    for key in explicit_keys:
        if key in options:
            return _as_bool(options.get(key))
    return os.environ.get("SHUDDHO_CHECK_STRATEGY", "").strip().lower() == "ai_first"


def _should_run_async_llm(options: dict[str, Any]) -> bool:
    if not isinstance(options, dict):
        return False
    return bool(
        _as_bool(options.get("asyncLLM"))
        or _as_bool(options.get("asyncAi"))
        or _as_bool(options.get("asyncAI"))
    )


def _llm_mode(options: dict[str, Any], include_llm: bool) -> str:
    if not isinstance(options, dict):
        return "smart" if include_llm else "fast"
    value = options.get("llmMode") or options.get("mode")
    if isinstance(value, str) and value.strip():
        return value.strip()
    return "smart" if include_llm else "fast"


def _llm_allowed_on_check(include_llm: bool) -> tuple[bool, str]:
    mode = os.environ.get("SHUDDHO_LLM_ON_CHECK", "manual").strip().lower()
    if mode in {"never", "off", "false"}:
        return False, "env_never"
    if mode in {"always", "true"}:
        return True, "env_always"
    if mode == "manual":
        return bool(include_llm), "manual_requested" if include_llm else "manual_not_requested"
    return bool(include_llm), "default_manual"


def _normalize_api_check_payload(payload: ApiCheckRequest) -> dict[str, Any]:
    options = dict(payload.options or {})
    extra = getattr(payload, "__pydantic_extra__", None) or {}
    for key in ["includeLLM", "includeAi", "includeAI", "asyncLLM", "asyncAi", "asyncAI", "llmMode", "mode", "ai", "llm"]:
        if key in extra and key not in options:
            options[key] = extra[key]
    personal_dictionary = getattr(payload, "personalDictionary", None)
    if personal_dictionary is None:
        personal_dictionary = getattr(payload, "personal_dictionary", [])
    legacy_mode = extra.get("mode")
    if not isinstance(legacy_mode, str) or legacy_mode not in {"standard", "strict", "formal"}:
        legacy_mode = "standard"
    return {
        "text": payload.text,
        "language": payload.language or "bn",
        "documentId": getattr(payload, "document_id", None) or getattr(payload, "documentId", None),
        "revision": getattr(payload, "revision", None),
        "dialect": getattr(payload, "dialect", None),
        "userId": getattr(payload, "user_id", None) or getattr(payload, "userId", None),
        "personalDictionary": personal_dictionary,
        "writingMode": getattr(payload, "writingMode", None) or legacy_mode,
        "client": getattr(payload, "client", None),
        "consent": getattr(payload, "consent", None),
        "options": options,
    }


def _canonical_bool_options(options: dict[str, Any]) -> dict[str, bool]:
    if not isinstance(options, dict):
        return {}
    cleaned: dict[str, bool] = {}
    for key, value in options.items():
        if key in {"mode", "llmMode"}:
            continue
        if isinstance(value, bool):
            cleaned[key] = value
        elif isinstance(value, str) and value.strip().lower() in {
            "true",
            "false",
            "1",
            "0",
            "yes",
            "no",
            "on",
            "off",
        }:
            cleaned[key] = _as_bool(value)
    return cleaned
