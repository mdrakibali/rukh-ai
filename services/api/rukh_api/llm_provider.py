from __future__ import annotations

from dataclasses import dataclass, field
import os
from typing import Any, Protocol

from shared.llm.config import (
    DEFAULT_DEEPSEEK_MODEL as DEFAULT_DEEPSEEK_MODEL,
    DEFAULT_GEMMA_MODEL as DEFAULT_GEMMA_MODEL,
    LlmProviderConfig as LlmProviderConfig,
    resolve_llm_config as resolve_llm_config,
)

LLM_STATUSES = {
    "disabled", "skipped", "missing_key", "unsupported_provider", "attempted",
    "completed", "completed_empty", "completed_rejected", "timeout", "invalid_json",
    "invalid_schema", "provider_error", "auth_or_forbidden", "credits_or_payment_required",
    "model_not_found", "content_filter", "network_error", "rate_limited", "failed",
    "circuit_open", "dependency_missing", "truncated",
}

@dataclass
class LlmProviderResult:
    suggestions: list[dict[str, Any]] = field(default_factory=list)
    correctedText: str | None = None
    documentAssessment: dict[str, Any] = field(default_factory=dict)
    warnings: list[str] = field(default_factory=list)
    provider: str = "disabled"
    model: str = ""
    called: bool = False
    configured: bool = False
    parsed: bool = False
    status: str = "skipped"
    response_mode: str = "none"
    http_status: int | None = None
    usage: dict[str, Any] = field(default_factory=dict)
    timings: dict[str, Any] = field(default_factory=dict)
    ai_raw_suggestion_count: int = 0
    ai_valid_suggestion_count: int = 0
    ai_rejected_suggestion_count: int = 0
    rejected_ai_suggestion_count: int = 0
    ai_empty_reason: str | None = None
    provider_attempts: list[dict[str, Any]] = field(default_factory=list)
    error_code: str | None = None
    retry_after_seconds: float | None = None
    diagnostics: dict[str, Any] = field(default_factory=dict)
    def model_dump(self) -> dict[str, Any]:
        return self.__dict__.copy()

class LlmReviewProvider(Protocol):
    def review(self, text: str, local_suggestions: list[dict[str, Any]], candidates: list[dict[str, Any]], request_id: str, timeout_seconds: float) -> LlmProviderResult: ...


@dataclass(frozen=True)
class LlmResponseMode:
    requested: str
    effective: str
    warnings: tuple[str, ...] = ()


def resolve_llm_response_mode(config: LlmProviderConfig, env: dict[str, str] | None = None) -> LlmResponseMode:
    if config.provider == "gemma":
        from services.api.shuddho_api.gemma_response_mode import resolve_gemma_response_mode
        mode = resolve_gemma_response_mode(env if env is not None else os.environ)
        return LlmResponseMode(mode.requested, mode.effective, mode.warnings)
    if config.provider == "deepseek":
        return LlmResponseMode("json_object", "json_object")
    return LlmResponseMode("none", "none")
