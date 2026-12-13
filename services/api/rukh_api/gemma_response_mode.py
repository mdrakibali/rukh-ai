from __future__ import annotations

from dataclasses import dataclass
from typing import Mapping

from shared.env import resolve_prefixed_env


@dataclass(frozen=True)
class GemmaResponseMode:
    requested: str
    effective: str
    warnings: tuple[str, ...] = ()


def resolve_gemma_response_mode(environ: Mapping[str, str]) -> GemmaResponseMode:
    """Resolve the wire contract once, overriding unsafe production drift.

    Legacy modes are deliberately gated for local compatibility tests. Merely
    setting the old response-mode variable is not enough to enable them.
    """
    requested = (
        resolve_prefixed_env("GEMMA_RESPONSE_MODE", default="function_call", environ=environ)
        or "function_call"
    ).strip().lower()
    allow_legacy = (
        resolve_prefixed_env("ALLOW_LEGACY_GEMMA_RESPONSE_MODE", default="", environ=environ) or ""
    ).strip().lower() in {
        "1", "true", "yes", "on",
    }
    if requested == "function_call":
        return GemmaResponseMode(requested, "function_call")
    if requested in {"json_mime", "json_schema"} and allow_legacy:
        return GemmaResponseMode(requested, requested, ("gemma_legacy_response_mode_enabled",))
    warning = "gemma_legacy_response_mode_overridden" if requested in {"json_mime", "json_schema"} else "gemma_invalid_response_mode_overridden"
    return GemmaResponseMode(requested or "function_call", "function_call", (warning,))
