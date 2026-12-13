"""Centralized RUKH_* / SHUDDHO_* environment variable alias resolution."""
from __future__ import annotations

import logging
import os
from collections.abc import Mapping

logger = logging.getLogger("shared.env")

SECURITY_INFRA_SUFFIXES: frozenset[str] = frozenset({
    "ALLOWED_ORIGINS",
    "ALLOW_VERCEL_PREVIEWS",
    "AUTH_AUDIENCE",
    "AUTH_ISSUER",
    "BROWSER_WORKER_TOKEN",
    "CONNECTOR_ENCRYPTION_KEY",
    "COWORKER_BUCKET",
    "COWORKER_DATABASE_URL",
    "COWORKER_S3_ENDPOINT",
    "RELEASE_LEDGER_HMAC_KEY",
    "SANDBOX_PREVIEW_ORIGIN",
    "SANDBOX_PREVIEW_SECRET",
    "SANDBOX_WORKER_TOKEN",
    "TEMPORAL_ADDRESS",
    "TEMPORAL_API_KEY",
    "TEMPORAL_NAMESPACE",
    "TEMPORAL_TLS",
    "WEB_PUSH_ENCRYPTION_KEY",
    "WEB_PUSH_VAPID_PRIVATE_KEY",
})


class EnvConflictError(ValueError):
    """Raised when conflicting RUKH_* and SHUDDHO_* security/infra variables are both set."""


def resolve_env(
    rukh_name: str,
    shuddho_name: str,
    *,
    default: str | None = None,
    environ: Mapping[str, str] | None = None,
    fail_on_conflict: bool = False,
) -> str | None:
    """Resolve a RUKH_* / SHUDDHO_* env var pair with deterministic precedence."""
    env = os.environ if environ is None else environ
    rukh_val = env.get(rukh_name)
    shuddho_val = env.get(shuddho_name)
    rukh_set = rukh_val is not None and rukh_val != ""
    shuddho_set = shuddho_val is not None and shuddho_val != ""

    if rukh_set and shuddho_set:
        if rukh_val != shuddho_val:
            if fail_on_conflict:
                raise EnvConflictError(
                    f"Conflicting environment variables set: {rukh_name} and {shuddho_name}"
                )
            logger.warning(
                "Both %s and %s are set with different values; using %s",
                rukh_name,
                shuddho_name,
                rukh_name,
            )
        return rukh_val
    if rukh_set:
        return rukh_val
    if shuddho_set:
        return shuddho_val
    return default


def resolve_prefixed_env(
    suffix: str,
    *,
    default: str | None = None,
    environ: Mapping[str, str] | None = None,
    fail_on_conflict: bool | None = None,
) -> str | None:
    """Resolve RUKH_<suffix> over SHUDDHO_<suffix>."""
    strict = (suffix in SECURITY_INFRA_SUFFIXES) if fail_on_conflict is None else fail_on_conflict
    return resolve_env(
        f"RUKH_{suffix}",
        f"SHUDDHO_{suffix}",
        default=default,
        environ=environ,
        fail_on_conflict=strict,
    )


def resolve_bool_env(
    suffix: str,
    *,
    default: bool = False,
    environ: Mapping[str, str] | None = None,
    fail_on_conflict: bool | None = None,
) -> bool:
    """Resolve a boolean RUKH_<suffix> / SHUDDHO_<suffix> flag."""
    raw = resolve_prefixed_env(
        suffix,
        default=None,
        environ=environ,
        fail_on_conflict=fail_on_conflict,
    )
    if raw is None:
        return default
    return raw.strip().lower() == "true"
