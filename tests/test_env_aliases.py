from __future__ import annotations

import pytest

from shared.env import EnvConflictError, resolve_bool_env, resolve_env, resolve_prefixed_env


def test_rukh_takes_precedence_over_shuddho_for_non_security_vars() -> None:
    env = {"RUKH_ENABLE_LLM": "true", "SHUDDHO_ENABLE_LLM": "false"}
    assert resolve_prefixed_env("ENABLE_LLM", environ=env) == "true"
    assert resolve_bool_env("ENABLE_LLM", environ=env) is True


def test_shuddho_fallback_preserved_when_rukh_unset() -> None:
    env = {"SHUDDHO_COWORKER_ENABLED": "true"}
    assert resolve_bool_env("COWORKER_ENABLED", environ=env) is True


def test_identical_security_vars_allowed() -> None:
    env = {
        "RUKH_AUTH_ISSUER": "https://auth.example.com",
        "SHUDDHO_AUTH_ISSUER": "https://auth.example.com",
    }
    assert resolve_prefixed_env("AUTH_ISSUER", environ=env) == "https://auth.example.com"


def test_conflicting_security_vars_raise_without_leaking_values() -> None:
    secret_a = "super-secret-value-alpha"
    secret_b = "super-secret-value-beta"
    env = {
        "RUKH_CONNECTOR_ENCRYPTION_KEY": secret_a,
        "SHUDDHO_CONNECTOR_ENCRYPTION_KEY": secret_b,
    }
    with pytest.raises(EnvConflictError) as exc_info:
        resolve_prefixed_env("CONNECTOR_ENCRYPTION_KEY", environ=env)
    message = str(exc_info.value)
    assert "RUKH_CONNECTOR_ENCRYPTION_KEY" in message
    assert "SHUDDHO_CONNECTOR_ENCRYPTION_KEY" in message
    assert secret_a not in message
    assert secret_b not in message


def test_resolve_env_default_when_both_missing_or_empty() -> None:
    assert resolve_env("RUKH_X", "SHUDDHO_X", default="fallback", environ={}) == "fallback"
    assert (
        resolve_env("RUKH_X", "SHUDDHO_X", default="fallback", environ={"RUKH_X": "", "SHUDDHO_X": ""})
        == "fallback"
    )


def test_conflicting_temporal_tls_raises_env_conflict_error() -> None:
    env = {"RUKH_TEMPORAL_TLS": "true", "SHUDDHO_TEMPORAL_TLS": "false"}
    with pytest.raises(EnvConflictError):
        resolve_bool_env("TEMPORAL_TLS", environ=env)


def test_coworker_settings_honors_rukh_llm_provider_and_rejects_security_conflicts(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    from services.coworker.config import Settings

    monkeypatch.setenv("RUKH_COWORKER_DATABASE_URL", "postgresql://user:pass@localhost/db")
    monkeypatch.setenv("RUKH_AUTH_ISSUER", "https://auth.example.com")
    monkeypatch.setenv("RUKH_COWORKER_BUCKET", "bucket-a")
    monkeypatch.setenv("RUKH_COWORKER_ENV", "development")
    monkeypatch.setenv("RUKH_LLM_PROVIDER", "gemma")
    monkeypatch.setenv("SHUDDHO_LLM_PROVIDER", "deepseek")
    settings = Settings.from_env()
    assert settings.chat_provider == "gemma"

    monkeypatch.setenv("RUKH_CONNECTOR_ENCRYPTION_KEY", "key-alpha")
    monkeypatch.setenv("SHUDDHO_CONNECTOR_ENCRYPTION_KEY", "key-beta")
    with pytest.raises(EnvConflictError):
        Settings.from_env()
