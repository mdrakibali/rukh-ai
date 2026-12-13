---
trigger: model_decision
description: "Apply when authoring, running, or interpreting Python/JS/browser tests, CI gates, and verification evidence."
---

# Testing & Verification Rules

- **Use exact project test runners and dependency groups**:
  - Lightweight Python CI suite: `uv run --frozen --group ci-runtime-imports pytest -q -rs` (plus `uv lock --check` and `uv run --frozen --group ci-runtime-imports python -m scripts.release_contract_check`).
  - Coworker heavy suites: `uv run --frozen --group dev --extra coworker pytest ...` (requires `SHUDDHO_TEST_POSTGRES_URL` / `SHUDDHO_TEMPORAL_TESTS=true` for `@pytest.mark.coworker_integration` PostgreSQL/Temporal tests).
  - Legacy direct check (also in root `AGENTS.md`): `python -m pytest tests/test_api_app.py tests/test_frontend_backend_only.py tests/test_suggestion_validation.py -q`.
  - JavaScript / Frontend: `npm test`, `npm run build`, `npm run test --workspace @shuddho/web-editor`, `npm run build --workspace @shuddho/web-editor`, `npm run test --workspace @rukh/coworker`, `npm run test --workspace @rukh/editor`.
- **Zero-skip mandatory gates**: CI enforces `scripts.mandatory_test_gate` on critical modules (runtime imports, Days 3–6 receipts, Day 2 staging, Day 5 memory, Day 6 research/exports, Day 8 economics, Day 9/10 release gates, transaction chaos, PG17/18 migrations, Fly/sandbox isolation). Never mark a mandatory test as passing if skipped or deselected.
- **Test quality**: Reproduce bugs before fixing (red -> green). Test observable behavior at module interfaces and negative/failure paths (timeouts, invalid JSON, cross-owner denial, revoked access, stale callbacks, empty deletions). Never weaken production checks to satisfy a broken test.
- **Honest evidence labeling**: Report exact commands, pass/fail/skip counts, and scope limits. Never report mocked CI tests as staging-verified, live-provider-verified, or production-qualified.
