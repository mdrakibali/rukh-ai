from __future__ import annotations
from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field, field_validator
from shared.schemas.python_models import AnalyzeMode


class AiCheckResponse(BaseModel):
    suggestions: list[dict] = Field(default_factory=list)
    correctedText: str | None = None
    documentAssessment: dict[str, Any] = Field(default_factory=dict)
    warnings: list[str] = Field(default_factory=list)
    provider: str = "disabled"
    model: str = ""
    llm_enabled: bool = False
    configured: bool = False
    called: bool = False
    parsed: bool = False
    status: str = "skipped"
    response_mode: str = "none"
    http_status: int | None = None
    usage: dict[str, Any] = Field(default_factory=dict)
    timings: dict[str, Any] = Field(default_factory=dict)
    provider_attempts: list[dict[str, Any]] = Field(default_factory=list)
    diagnostics: dict[str, Any] = Field(default_factory=dict)
    ai_raw_suggestion_count: int = 0
    ai_valid_suggestion_count: int = 0
    ai_rejected_suggestion_count: int = 0
    rejected_ai_suggestion_count: int = 0
    ai_empty_reason: str | None = None


class ApiCheckRequest(BaseModel):
    model_config = ConfigDict(extra="allow", populate_by_name=True)

    text: str = Field(..., min_length=1)
    language: str = "bn"
    documentId: str | None = None
    document_id: str | None = None
    revision: int | None = None
    dialect: str | None = None
    userId: str | None = None
    user_id: str | None = None
    personalDictionary: list[str] | None = None
    personal_dictionary: list[str] = Field(default_factory=list)
    writingMode: AnalyzeMode | None = None
    client: dict[str, Any] | None = None
    consent: dict[str, Any] | None = None
    options: dict[str, Any] = Field(default_factory=dict)

    @field_validator("language", mode="before")
    @classmethod
    def normalize_language(cls, value: Any) -> str:
        if value is None or value == "":
            return "bn"
        normalized = str(value).lower()
        if normalized in {"bangla", "bengali", "bn-bd", "bn_bd", "bn-in", "bn_in"}:
            return "bn"
        return normalized

    @field_validator("options", mode="before")
    @classmethod
    def normalize_options(cls, value: Any) -> dict[str, Any]:
        if value is None:
            return {}
        if isinstance(value, dict):
            return value
        return {}


class ApiPreferences(BaseModel):
    user_id: str = "demo-user"
    preferred_language_variant: str = "bangla"
    writing_goal: str = "general"
    tone_goal: str = "neutral"
    suggestion_density: str = "balanced"
    auto_show_tone: bool = True
    enable_rewrites: bool = True
    personal_dictionary: list[str] = Field(default_factory=list)
    suppressed_rule_keys: list[str] = Field(default_factory=list)
    disabled_sites: list[str] = Field(default_factory=list)
    language: Literal["bn"] = "bn"
    dialect: str = "standard"
    enabledSuggestionTypes: list[str] = Field(
        default_factory=lambda: [
            "grammar",
            "spelling",
            "punctuation",
            "spacing",
            "style",
            "tone",
            "rewrite",
        ]
    )
    disabledSuggestionTypes: list[str] = Field(default_factory=list)
    ignoredRuleIds: list[str] = Field(default_factory=list)
    ignoredSuggestionIds: list[str] = Field(default_factory=list)
    ignoredSuppressionKeys: list[str] = Field(default_factory=list)
    productImprovementConsent: bool = False


class LlmReviewRequest(BaseModel):
    text: str
    language: Literal["bn"] = "bn"
    local_suggestions: list[dict] = Field(default_factory=list)
    mode: str = "review_candidates"
    request_id: str | None = None
