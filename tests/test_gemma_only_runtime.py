from services.api.shuddho_api.llm_provider import DEFAULT_DEEPSEEK_MODEL, DEFAULT_GEMMA_MODEL, resolve_llm_config


def test_default_runtime_is_deepseek_with_configurable_model() -> None:
    config = resolve_llm_config({"DEEPSEEK_API_KEY": "test-only-placeholder"})
    assert config.provider == "deepseek"
    assert config.model == DEFAULT_DEEPSEEK_MODEL
    assert config.configured is True
    assert "test-only-placeholder" not in repr(config)
    override = resolve_llm_config({"DEEPSEEK_MODEL": "deepseek-v4-pro", "DEEPSEEK_API_KEY": "test-only-placeholder"})
    assert override.model == "deepseek-v4-pro"


def test_explicit_gemma_runtime_remains_available_for_rollback() -> None:
    config = resolve_llm_config({"SHUDDHO_LLM_PROVIDER": "gemma", "GOOGLE_API_KEY": "test-only-placeholder"})
    assert config.provider == "gemma"
    assert config.model == DEFAULT_GEMMA_MODEL == "gemma-4-26b-a4b-it"
    assert config.configured is True


def test_explicit_forbidden_providers_fail_closed() -> None:
    for provider in ("openai", "openrouter", "qwen", "gemini", "anything-else"):
        config = resolve_llm_config({"SHUDDHO_LLM_PROVIDER": provider, "GOOGLE_API_KEY": "placeholder"})
        assert config.enabled is False
        assert config.configured is False
        assert config.status == "unsupported_provider"


def test_gemini_model_and_missing_key_are_reported_safely() -> None:
    rejected = resolve_llm_config({"SHUDDHO_LLM_PROVIDER": "gemma", "GEMMA_MODEL": "gemini-2.5-flash", "GOOGLE_API_KEY": "placeholder"})
    assert rejected.status == "unsupported_provider"
    missing = resolve_llm_config({"SHUDDHO_LLM_PROVIDER": "gemma", "SHUDDHO_ENABLE_LLM": "true"})
    assert missing.status == "missing_key"
    assert missing.api_key is None


def test_deepseek_never_uses_a_google_key_or_an_unrelated_model() -> None:
    missing = resolve_llm_config({"GOOGLE_API_KEY": "test-only-placeholder", "SHUDDHO_ENABLE_LLM": "true"})
    assert missing.provider == "deepseek"
    assert missing.api_key is None
    assert missing.status == "missing_key"
    assert missing.warnings == ["deepseek_api_key_missing"]
    rejected = resolve_llm_config({"DEEPSEEK_MODEL": "gemma-anything", "DEEPSEEK_API_KEY": "test-only-placeholder"})
    assert rejected.status == "unsupported_provider"


def test_gemma_rollback_rejects_all_malformed_tracks_partial_and_checks_request_id(monkeypatch) -> None:
    from types import SimpleNamespace
    from services.api.shuddho_api import llm_gemma

    empty_res = llm_gemma.run_gemma_check("   ", DEFAULT_GEMMA_MODEL, "test-key", request_id="req-empty")
    assert empty_res["status"] == "skipped"
    assert empty_res["warnings"] == ["llm_empty_text_skipped"]
    assert empty_res["called"] is False

    def fake_response(payload: dict) -> SimpleNamespace:
        call = SimpleNamespace(name="submit_shuddho_review", args=payload)
        part = SimpleNamespace(function_call=call, text=None)
        cand = SimpleNamespace(finish_reason="STOP", content=SimpleNamespace(parts=[part]), safety_ratings=[])
        return SimpleNamespace(candidates=[cand], usage_metadata=None, text=None)

    monkeypatch.setitem(__import__("sys").modules, "google", SimpleNamespace(genai=SimpleNamespace(Client=lambda api_key: SimpleNamespace())))

    # 1. All-malformed suggestions must return invalid_schema, not completed_empty
    monkeypatch.setattr(
        llm_gemma,
        "_call",
        lambda *args, **kwargs: fake_response({
            "requestId": "req-1",
            "correctedText": "আমি ভাত খাই।",
            "documentAssessment": {"summary": "ok", "overallQuality": "good", "language": "bn"},
            "suggestions": [{"id": "bad", "original": "", "replacement": "x"}],
        }),
    )
    all_bad = llm_gemma.run_gemma_check("আমি ভাত খাই।", DEFAULT_GEMMA_MODEL, "test-key", request_id="req-1")
    assert all_bad["status"] == "invalid_schema"
    assert all_bad["ai_raw_suggestion_count"] == 1
    assert all_bad["ai_rejected_suggestion_count"] == 1

    # 2. Partial valid + malformed keeps valid and surfaces ai_rejected_suggestion_count
    monkeypatch.setattr(
        llm_gemma,
        "_call",
        lambda *args, **kwargs: fake_response({
            "requestId": "req-2",
            "correctedText": "আমি ভাত খাই।",
            "documentAssessment": {"summary": "ok", "overallQuality": "good", "language": "bn"},
            "suggestions": [
                {"id": "bad", "original": "", "replacement": "x"},
                {"id": "good", "sentenceId": "s_0", "original": "ভাত", "replacement": "ভাত", "confidence": 0.9},
            ],
        }),
    )
    partial = llm_gemma.run_gemma_check("আমি ভাত খাই।", DEFAULT_GEMMA_MODEL, "test-key", request_id="req-2")
    assert partial["status"] == "completed"
    assert len(partial["suggestions"]) == 1
    assert partial["ai_raw_suggestion_count"] == 2
    assert partial["ai_rejected_suggestion_count"] == 1

    # 3. Mismatched requestId must fail closed with invalid_schema
    monkeypatch.setattr(
        llm_gemma,
        "_call",
        lambda *args, **kwargs: fake_response({
            "requestId": "wrong-id",
            "correctedText": "আমি ভাত খাই।",
            "documentAssessment": {"summary": "ok", "overallQuality": "good", "language": "bn"},
            "suggestions": [],
        }),
    )
    mismatch = llm_gemma.run_gemma_check("আমি ভাত খাই।", DEFAULT_GEMMA_MODEL, "test-key", request_id="req-3")
    assert mismatch["status"] == "invalid_schema"
    assert "gemma_request_id_mismatch" in mismatch["warnings"]
