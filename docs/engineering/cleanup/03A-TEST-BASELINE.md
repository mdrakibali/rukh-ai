# Phase 03A — Local Environment & Regression Test Baseline

**Date:** 2026-12-13  
**Repository:** `https://github.com/mdrakibali/rukh-ai` (`main` at `a9f63bc` + Phase 03A working tree)

---

## 1. Local Development Environment Preparation

| Tool / Runtime | Status | Details |
| --- | --- | --- |
| **Node.js / npm** | **Installed** (`v24.24.0` / `npm 11.21.3`) | Inspected workspace `package.json` files (zero `preinstall`/`postinstall`/`prepare` lifecycle scripts). Ran `npm ci` (`package-lock.json` unchanged): added `189` packages, audited `203` packages, `0` vulnerabilities (`esbuild@0.25.12` postinstall noted by npm `allowScripts`). |
| **Python** | **Installed** (`3.13.5`) | Stdlib `py_compile`, `unittest`, and `scripts.release_contract_check` operational. |
| **`uv` / `.venv` / `pytest`** | **Missing** | `uv` is not installed on the host. Prerequisite for Python test suite: install `uv` and run `uv sync --frozen --group dev --group ci-runtime-imports` (no global/sudo installs performed). |
| **External Infra** | **Unavailable** | `docker`, `psql`, `temporal`, and live LLM provider credentials are absent/not accessed. |

---

## 2. Measured Regression Baseline (Post-`npm ci`)

| Command | Exit | Passed / Failed / Skipped | Notes |
| --- | --- | --- | --- |
| `python3 -m py_compile services/api/shuddho_api/app.py services/api/shuddho_api/llm_provider.py services/api/shuddho_api/llm_deepseek.py services/api/shuddho_api/llm_gemma.py tests/test_claude_workflow_security.py` | `0` | 5 files compiled | Clean |
| `python3 -m unittest tests/test_claude_workflow_security.py -v` | `0` | 2 pass / 0 fail / 0 skip | Re-run after final test hardening edit |
| `python3 -m scripts.release_contract_check` | `0` | Passed | `{"status": "passed", "failures": []}` |
| `node --test scripts/browser_worker_policy.test.mjs scripts/browser_pinned_proxy.test.mjs` | `0` | 30 pass / 0 fail / 0 skip | Browser egress/policy tests |
| `npm test` | `0` | All workspaces passed (0 fail / 0 skip) | Root security (`28`), `@shuddho/web` (`17`), `@shuddho/api` (pass), `@shuddho/web-editor` (`385`), `@rukh/coworker` (`4`), `@rukh/editor` (`37`), `@shuddho/nlp` (pass), `@shuddho/shared` (pass) |
| `npm run build` | `0` | All 10 workspace builds passed | `@shuddho/{shared,config,observability,nlp,web,api,web-editor,chrome-extension}`, `@rukh/{coworker,editor}` |
| `npm run test --workspace @shuddho/web-editor` | `0` | 385 pass / 0 fail / 0 skip | `node test/run-tests.mjs` |
| `npm run build --workspace @shuddho/web-editor` | `0` | Passed | `tsc --noEmit && vite build && write-rollout-manifest.mjs` |
| `npm run test --workspace @rukh/coworker` | `0` | 4 pass / 0 fail / 0 skip | `node --test test/*.test.mjs` |
| `npm run build --workspace @rukh/coworker` | `0` | Passed | `tsc --noEmit && vite build` |
| `npm run test --workspace @rukh/editor` | `0` | 37 pass / 0 fail / 0 skip | `node --test test/*.test.mjs` |
| `npm run build --workspace @rukh/editor` | `0` | Passed | `tsc --noEmit && vite build` |
| Python3 stdlib markdown link check (`AGENTS.md`, `.agents/`, `docs/engineering/`) | `0` | 112 links / 0 broken | Across `61` markdown files |

### Explicitly Blocked Checks
- **Python `pytest` suite (`276` test files under `tests/`):** Blocked on missing `uv` / `pytest` / `.venv/`.
- **Coworker integration, PostgreSQL 17/18, Temporal replay, Docker sandbox, Playwright Chromium browser qualification, and live LLM checks:** Blocked on unavailable local `docker`, `psql`, `temporal`, `uv`, and intentionally excluded live credentials.

---

## 3. CI Compatibility Review (`TST-04` & `TST-05`)

| ID | Original Evidence | Phase 03A Action | Status & Migration Plan |
| --- | --- | --- | --- |
| **`TST-04`** | `.github/workflows/ci.yml:72-76` omitted `services/api/shuddho_api/llm_deepseek.py` from `Check Python syntax` (`py_compile`). | Added `services/api/shuddho_api/llm_deepseek.py` to `ci.yml:76`. | **Completed** (`py_compile` exit `0`). |
| **`TST-05`** | `.github/workflows/ci.yml:1163` gates `governance-audit` on `github.repository == 'rumman52/Shuddho'`, while `ci-merge-gate` (line 1115) requires `governance-audit == 'success'` on `push` to `main`. | **Left untouched** (no bypass or unconditional success added). | **Pending Authorized Migration:** (1) Configure `v01-governance` environment, `vars.V01_RULESET_APP_CLIENT_ID`, `secrets.V01_RULESET_APP_PRIVATE_KEY`, and GitHub native rulesets on `mdrakibali/rukh-ai`; (2) Update `ci.yml:1163` from `'rumman52/Shuddho'` to `'mdrakibali/rukh-ai'`; (3) Verify on an authorized `push` to `main`. |
