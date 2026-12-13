# 13 — Dependency-Ordered Phase 03+ Cleanup & Refactoring Backlog

> **Approval gate:** No deletion, dependency removal, or source refactor may execute without explicit user authorization.

---

## Tier 1 — Low-Risk Candidates (Phase 03 Safe Cleanup)

| Order | ID | Scope / Action | Blocker / Prerequisite | Verification |
| --- | --- | --- | --- | --- |
| 1 | `CFG-01`, `CFG-02`, `CFG-03` | Fix Phase 01 config: remove `**/apps/api/**/*.ts` from `05-fastapi.md`, rename `code-reviewer` -> `rukh-code-reviewer` (update `AGENTS.md`), review read-only `run_command` policy | None (Phase 03 authorization) | `agy agents` + link validator |
| 2 | `DC-03` | Archive or remove stale Gemma-era root docs (`ROOT-CAUSE-REPORT.md`, `LOCAL_REFACTOR_PLAN.md`, `DEPLOYMENT-QUICK-FIX.md`) | Confirm no external bookmarks rely on root path | Link check |
| 3 | `DC-01` | Delete confirmed dead frontend files (`editorExtensions.ts`, `highlight.ts`, `SandboxWorkspace.tsx`) | Requires `npm ci` (`node_modules/` missing locally) | `npm run test --workspace @shuddho/web-editor` & `build` |
| 4 | `DC-02` | Delete unreferenced `services/coworker/cw0914_capability_registry.py` | Requires `uv` / `pytest` env | `pytest -q -rs` + `scripts.release_contract_check` |
| 5 | `DEP-02` | Fix `pyproject.toml:64` typo (`services.suggestion_manager*`) | Requires `uv lock --check` | `uv lock --check` |
| 6 | `TST-04` | Add `llm_deepseek.py` to `.github/workflows/ci.yml` `py_compile` step | Explicit CI authorization | `ci.yml` syntax + CI run |

---

## Tier 2 — Medium-Risk Candidates (Phase 03 Hardening & Phase 04–07 Refactors)

| Order | ID | Scope / Action | Blocker / Prerequisite | Verification |
| --- | --- | --- | --- | --- |
| 7 | `SEC-01` | Gate `.github/workflows/claude.yml` on `author_association`, tighten permissions, pin SHA | Explicit workflow authorization | Workflow dry-run / YAML check |
| 8 | `SEC-03` | Gate localhost CORS regex behind dev flag & pin Chrome extension IDs in `app.py` | `pytest` env + extension ID confirmation | `tests/test_api_app.py` + CORS tests |
| 9 | `TST-05` | Update `.github/workflows/ci.yml:1163` (`rumman52/Shuddho` -> `mdrakibali/rukh-ai`) | Repo admin must configure `V01_RULESET_APP_*` secrets or adjust gate | `push` to `main` CI run |
| 10 | `BE-01`, `BE-02`, `BE-03` | Bound `llm_provider_cache` (`ContentHashCache`), add `"PATCH"` to `coworker/api.py` size/timeout middleware, close SQLite conns in `FeedbackStore` | `uv` + `pytest` (`ci-runtime-imports` & `coworker`) | `test_api_app.py`, `test_coworker.py`, `test_feedback_store.py` |
| 11 | `FE-03`, `FE-06`, `FE-07`, `FE-08`, `NLP-04` | Fix `""` deletion in `App.tsx` popover & `applyAllSafeSuggestions`, add `AbortSignal` to `rewriteText`/`analyzeTone`, fix `--rukh-*` tokens & `#5b35d5` focus ring, fix `.editor-highlight-layer` `aria-hidden`, fix multi-space span in `packages/nlp` | `npm ci` + `node_modules/` | `npm test && npm run build` |
| 12 | `ARCH-01`, `ARCH-02`, `FE-01`, `DEP-01` | Invert `@rukh/coworker-client` -> `apps/web-editor`, extract `@rukh/coworker-ui` & `@rukh/design-system` shared components/CSS, declare `@rukh/design-system` & `playwright` deps cleanly | `npm ci` + Playwright browser checks | All 3 Vite app tests/builds + `npm test` |
| 13 | `ARCH-03`, `ARCH-05`, `AGT-02` | Extract `shared/llm/`, `shared/utils/spans.py`, and move `fly_stdio_profile` contract out of `scripts/` | `uv` (`ci-runtime-imports` & `coworker`) | `test_api_app.py`, `test_suggestion_validation.py`, `test_fly_repository_execution.py` |
| 14 | `NLP-01`, `NLP-02`, `NLP-05` | Add NFC + zero-width guard to `BanglaNormalizer`, allow explicit local `""` deletions, fix Gemma `normalize_review_payload` silent drops & `requestId` check | `uv` + full NLP/LLM test suites | `test_normalizer.py`, `test_suggestion_validation.py`, `test_llm_gemma.py` |

---

## Tier 3 — High-Risk Structural Decompositions (Phase 05, Phase 06, Phase 08)

| Order | ID | Scope / Action | Blocker / Prerequisite | Verification |
| --- | --- | --- | --- | --- |
| 15 | `BE-04`, `BE-05`, `ARCH-04` | Decompose `shuddho_api/app.py`, `coworker/api.py`, `models.py`, and 6 multi-thousand-line `*_repository.py` modules; break internal `services/coworker` 2-cycles | Requires full Postgres 17/18 + Temporal CI environment (`coworker` + `postgres-18-qualification`) | Full `coworker` + `postgres-18` suites + `release_contract_check` |
| 16 | `FE-02`, `FE-04`, `FE-05` | Decompose `apps/web-editor/src/App.tsx`, `client.ts`, `FlyWorkspace.tsx`, `ConversationWorkspace.tsx`, `apps/editor/src/App.tsx` | Requires `npm ci` + Playwright browser qualification | `npm test && npm run build` + browser smoke |
| 17 | `AGT-01`, `AGT-03`, `AGT-04`, `AGT-05` | Fix `BrowserRepository` rolled-back `CoworkerError` mutations & split `browser.py`/`sandbox.py`, move sync DB off `AgentRuntime` event loop, fix `AgentWorkflowV3` `cycles` / steering wait, harden `ActionService.reconcile` | Requires Temporal replay & Postgres chaos CI (`test_temporal_history_replay.py`, `test_transaction_chaos_*`) | Replay + chaos + browser/sandbox suites |
