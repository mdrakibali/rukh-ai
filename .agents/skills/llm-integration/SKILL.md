---
name: llm-integration
description: Build, debug, or optimize DeepSeek and Gemma LLM adapters, review schemas, deadlines, capacity governors, and AI failure diagnostics. Use for `services/api/shuddho_api/llm_*.py`, `ai_review_schema.py`, `suggestion_merge.py`, and `provider_capacity.py`; do not use for pure local Bangla rules (`nlp-ml-engineering`) or Coworker workflow orchestration (`agent-temporal`).
---

# LLM Integration Engineering

## When to use / When not to use

- **Use** when working on `llm_provider.py`, `llm_deepseek.py`, `llm_gemma.py`, `gemma_response_mode.py`, `ai_review_schema.py`, `suggestion_merge.py`, `agent_planning_model.py`, or `provider_capacity.py`.
- **Do not use** for local deterministic Bangla rules/spell (`nlp-ml-engineering`) or frontend UI rendering (`react-vite`).

## Required context and rules

- Read `.agents/rules/10-llm-integration.md`, `.agents/rules/13-security.md`, `DEPLOYMENT.md`, and `docs/PART_1_WRITING_FOUNDATION.md`.

## Workflow

1. **Verify provider & fail-closed config**: Confirm DeepSeek remains default (`SHUDDHO_LLM_PROVIDER=deepseek`, `DEEPSEEK_MODEL`, `json_object`), Gemma rollback remains explicit (`SHUDDHO_LLM_PROVIDER=gemma`, `function_call`), and unknown providers/models fail closed with zero silent provider switching.
2. **Audit transport & bounds**: Verify whole-response async deadlines (`asyncio.timeout`), `follow_redirects=False`, bounded body reads (`MAX_RESPONSE_BYTES`), text char caps with truncation diagnostics, and capacity lease reservation/release.
3. **Validate schema & spans**: Check `AIReviewResponse` validation, completion-reason checks, exact span alignment via `suggestion_merge.py`, empty-string deletion support, and deterministic `correctedText` reconstruction.
4. **Verify failure & privacy behavior**: Ensure missing keys, timeouts, HTTP 429/5xx, invalid JSON/schema, and circuit-open states return explicit `LlmProviderResult` statuses, preserve local suggestions, and never log keys or raw user text.
5. **Run mocked & contract tests**: Exercise `tests/test_llm_pipeline.py`, `tests/test_api_app.py`, and capacity tests before any live evaluation.

## Verification

- `uv run --frozen --group ci-runtime-imports python -m py_compile services/api/shuddho_api/llm_provider.py services/api/shuddho_api/llm_deepseek.py services/api/shuddho_api/llm_gemma.py`
- `uv run --frozen --group ci-runtime-imports pytest tests/test_api_app.py tests/test_llm_pipeline.py -q -rs` (plus touched provider/capacity tests).

## Failure and blocker handling

- If real provider credentials or staging access are absent, test strictly with `httpx.MockTransport` / fixture transports and report live provider quality/latency as unverified.

## Output / handoff format

Report provider contract checks, timeout/truncation/error-status coverage, secret/log hygiene verification, and exact test commands/results.
