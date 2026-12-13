# Phase 03 — Complete Repository Cleanup, Python Environment & Legacy Retirement

**Date:** 2026-12-13  
**Repository:** `https://github.com/mdrakibali/rukh-ai` (`main` at `563423e` + Phase 03C/Phase 03 finalization)  
**Status:** **COMPLETED** (with external PostgreSQL / Temporal / Docker / GitHub App governance items explicitly documented as blocked).

> Previous sub-reports ([03A-SECURITY-AND-CONFIGURATION.md](03A-SECURITY-AND-CONFIGURATION.md), [03A-TEST-BASELINE.md](03A-TEST-BASELINE.md), [03B-DEAD-CODE-CLEANUP.md](03B-DEAD-CODE-CLEANUP.md), [03C-DEPENDENCY-AND-PYTHON-CLEANUP.md](03C-DEPENDENCY-AND-PYTHON-CLEANUP.md)) are preserved as historical evidence.

---

## 1. Completed Tasks & Scope

1. **Python Environment Resolution (`uv`):**
   - Installed `uv 0.13.15` user-locally to `/home/rakib/.local/bin/uv` (no `sudo`, no system Python edits).
   - Verified `uv lock --check` (`105` packages resolved) and synced `.venv` (`uv sync --frozen --group dev --group ci-runtime-imports`: `49` packages, `Python 3.13.5`, `pytest 8.4.2`).
2. **Python Regression Baseline & Packaging (`DEP-02`):**
   - Ran full `uv run --frozen --group ci-runtime-imports pytest -q -rs`: `6,054 passed, 187 skipped, 16 pre-existing failures` (in `test_pilot_admission_verify.py`, `test_pilot_workflow_eval.py`, `test_ruke_pilot_eval.py`, `test_staging_day2_archive_attestation.py`, `test_staging_release_evidence.py`, `test_v01_no_auth_redirect.py`, `test_v01_postmerge_no_auth_redirect.py`, `test_v01_remaining_governance_auth_redirects.py`; `187` skipped due to absent PostgreSQL/Temporal/`coworker` extras/AppArmor).
   - Preserved `pyproject.toml:64` fix (obsolete `"services.suggestion-manager*"` exclusion removed).
   - Built Python wheel (`uv build --wheel --out-dir /tmp/phase03-wheel`) and verified `services/suggestion_manager/shuddho_suggestion_manager/manager.py`, `shuddho_api` (`10` files), and `services/coworker` (`210` files) inside the wheel, plus isolated imports (`SuggestionManager`, `BanglaNormalizer`, `RuleEngine`, `AnalysisPipeline`, `llm_provider`) from `/tmp` outside the source checkout (`shuddho_api.app` requires repo-root `data/runtime/lexicon/runtime_words.csv`).
3. **Python Dead-Code Cleanup (`DC-02`):**
   - Revalidated `services/coworker/cw0914_capability_registry.py` (`95` lines): `0` external references across `services/`, `scripts/`, `tests/`, `.github/`, and `infra/`.
   - Removed `services/coworker/cw0914_capability_registry.py` and verified with `uv run --frozen --group ci-runtime-imports pytest tests/test_repo_config.py tests/test_coworker.py tests/test_api_app.py tests/test_ci_runtime_dependency_contract.py tests/test_claude_workflow_security.py -q -rs` (`123 passed, 1 skipped`).
4. **Retirement of `apps/web` (`@shuddho/web`):**
   - Confirmed `apps/web-editor` covers all writing features (`App.tsx`, `lib/api.ts`: editing, Bangla spell/grammar, debounced/manual AI review, accept/dismiss/ignore/dictionary, `AbortController`, feedback) and `ws://localhost:4000/ws/docs` (`apps/api/src/ws/document-sync.ts`) was consumed only by `apps/web/components/Editor.tsx`.
   - Confirmed all 4 tests in `apps/web/test/` were exclusive to Next.js 15 / PostCSS / React 19.
   - Removed `apps/web/`, updated root `package.json` (removed `"apps/web"` workspace, `dev:web`, `dev:legacy-web`, and `next@15.5.29` override), refreshed `package-lock.json` (`npm install --package-lock-only`), updated `infra/docker-compose.yml` (removed `web:` service, `CORS_ORIGIN=http://localhost:5173`), updated `.github/workflows/ci.yml` (removed legacy Next production/Docker smoke steps), updated `tests/test_repo_config.py:157`, and updated `AGENTS.md`, `.agents/*`, and `docs/engineering/PROJECT_CONTEXT.md`.
5. **Retention of `apps/api` (`@shuddho/api`):**
   - Retained `apps/api` because `apps/chrome-extension/src/config.ts:5`, `apps/chrome-extension/manifest.json:10-11`, `scripts/build-extension.mjs:6`, and `apps/web-editor/src/lib/api.ts:29` still target `127.0.0.1:4000` locally, and `apps/api/test/check-api.test.mjs` is part of root `npm test`.
6. **Security & Governance (`SEC-01`, `TST-04`, `TST-05`):**
   - Preserved Phase 03A fixes (`.github/workflows/claude.yml` `if: false` + `contents: read`, `tests/test_claude_workflow_security.py`, `05-fastapi.md`, `rukh-code-reviewer`, read-only agent `tools`, `ci.yml` `llm_deepseek.py` `py_compile`).
   - Kept `ci.yml:1163` (`governance-audit` on `rumman52/Shuddho`) unbypassed; owner action required to configure `v01-governance` environment, `vars.V01_RULESET_APP_CLIENT_ID`, `secrets.V01_RULESET_APP_PRIVATE_KEY`, and GitHub rulesets on `mdrakibali/rukh-ai`.

---

## 2. Before / After Application & Dependency Inventory

- **Removed Applications & Files:** `apps/web/` (Next.js 15 / React 19 / Zustand 5), `services/coworker/cw0914_capability_registry.py` (`-95` lines), plus Phase 03B `DC-01` (`-384` lines) and `DC-03` (`ROOT-CAUSE-REPORT.md`, `LOCAL_REFACTOR_PLAN.md` archived to `docs/archive/`).
- **Retained Applications (5):** `apps/web-editor` (primary production Vite React 18), `apps/coworker` (standalone Vite React 18), `apps/editor` (standalone Vite React 18), `apps/api` (legacy Node TS gateway), `apps/chrome-extension` (MV3 extension).
- **Removed Dependencies (via `apps/web` retirement + `package-lock.json` sync):** `next` (`^15.5.29`), `zustand` (`^5.0.2`), `react@^19.0.0`, `react-dom@^19.0.0`, `@types/react@^19.0.2`, `@types/react-dom@^19.0.2`, `@types/node@^22.10.2` (lockfile audited `182` packages vs `203` prior).
- **Retained Dependencies & Deferred Work:** `pyproject.toml` `ci-runtime-imports` vs `coworker` separation preserved; `DEP-01` (`playwright` hoisting, `@rukh/design-system`, `@tiptap/*`, `@rukh/coworker-client` cross-app imports) deferred to **Phase 04 — Monorepo & Folder Architecture**.

---

## 3. Native Subagent Execution Log (Phase 03 Finalization)

1. `architect` (`3bd447b2`) — Verified `apps/web-editor` feature parity, `/ws/docs` exclusivity, `apps/api` retention, and `apps/web` retirement blast radius.
2. `codebase-auditor` (`2804703b`) — Audited `apps/web` exclusive npm dependencies and confirmed all 4 `apps/web/test/` files were Next.js/PostCSS/React 19-specific.
3. `frontend-engineer` (`e23678fe`) — Removed `apps/web/`, updated `package.json` & `package-lock.json`, and ran `npm test` (`454/454` + 3 workspace suites) & `npm run build` (all 9 workspaces).
4. `backend-engineer` (`6e5c53e3`) — Removed `services/coworker/cw0914_capability_registry.py` (`DC-02`), updated `infra/docker-compose.yml`, `.github/workflows/ci.yml`, `tests/test_repo_config.py`, and ran focused `pytest` (`123 passed, 1 skipped`).
5. `security-reviewer`, `rukh-code-reviewer`, & `verifier` — Final security, diff, regression, and packaging verification (Section 4).

---

## 4. Final Verification & Remaining Blockers

- **Verified:** `npm ci`, `npm test`, `npm run build`, `uv lock --check`, `uv run --frozen --group ci-runtime-imports pytest` (focused & baseline), `python3 -m scripts.release_contract_check`, wheel build & isolated imports, and Markdown link check.
- **Blocked (external infra / owner action):** PostgreSQL 17/18, Temporal, Docker AppArmor/container qualification, live staging/LLM checks, and `mdrakibali/rukh-ai` GitHub App `v01-governance` secrets (`TST-05`).
- **Next Phase:** **Phase 04 — Monorepo & Folder Architecture** (followed by **Phase 05 — Python & FastAPI Refactoring**).
