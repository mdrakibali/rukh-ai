"""Provider selection and backend credential configuration."""
from __future__ import annotations

import os
from dataclasses import dataclass, field

from shared.env import resolve_prefixed_env

DEFAULT_GEMMA_MODEL = "gemma-4-26b-a4b-it"
DEFAULT_DEEPSEEK_MODEL = "deepseek-flash"


@dataclass(frozen=True)
class LlmProviderConfig:
    enabled: bool
    provider: str
    model: str
    api_key: str | None = field(repr=False)
    configured: bool
    warnings: list[str] = field(default_factory=list)
    status: str = "completed"
    # Retained as empty diagnostics fields to preserve the health response contract.
    fallback_provider: str | None = None
    fallback_model: str = ""
    fallback_api_key: str | None = field(default=None, repr=False)
    fallback_configured: bool = False
    fallback_status: str = "disabled"
    fallback_warnings: list[str] = field(default_factory=list)

def _truthy(value: str | None) -> bool | None:
    if value is None or value.strip() == "" or value.strip().lower() == "auto": return None
    return value.strip().lower() in {"1", "true", "yes", "on"}

def resolve_llm_config(env: dict[str, str] | None = None) -> LlmProviderConfig:
    environ = env if env is not None else os.environ
    provider = (
        resolve_prefixed_env("LLM_PROVIDER", default="deepseek", environ=environ) or "deepseek"
    ).strip().lower()
    enabled_flag = _truthy(resolve_prefixed_env("ENABLE_LLM", environ=environ))
    if provider in {"disabled", "none", "off"}:
        return LlmProviderConfig(False, "disabled", "", None, False, ["llm_disabled"], "disabled")
    if provider not in {"gemma", "deepseek"}:
        return LlmProviderConfig(False, provider, "", None, False, ["unsupported_llm_provider"], "unsupported_provider")
    if provider == "deepseek":
        model = (environ.get("DEEPSEEK_MODEL") or DEFAULT_DEEPSEEK_MODEL).strip()
        key = (environ.get("DEEPSEEK_API_KEY") or "").strip() or None
        missing_warning = "deepseek_api_key_missing"
        model_prefix = "deepseek-"
    else:
        model = (environ.get("GEMMA_MODEL") or DEFAULT_GEMMA_MODEL).strip()
        key = (environ.get("GOOGLE_API_KEY") or "").strip() or None
        missing_warning = "google_api_key_missing"
        model_prefix = "gemma-"
    if not model.lower().startswith(model_prefix):
        return LlmProviderConfig(False, provider, model, None, False, [f"unsupported_model_{provider}_only"], "unsupported_provider")
    warnings = [] if key else [missing_warning]
    configured = bool(key)
    status = "completed" if configured else "missing_key"
    enabled = bool(key) if enabled_flag is None else enabled_flag
    if not enabled:
        status = "disabled"
        warnings.append("llm_disabled")
    return LlmProviderConfig(enabled, provider, model, key, configured, warnings, status)
