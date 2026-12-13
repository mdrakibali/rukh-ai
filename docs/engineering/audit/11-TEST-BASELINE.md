# 11 — Testing & Verification Baseline

## 1. Host Environment & Measured Checks (2026-12-13)

- **Installed locally:** `python3` (`3.13.5`), `node` (`v24.24.0`), `npm` (`11.21.3`), `/usr/bin/chromium`, `git` (`main` at `cea2c21`).
- **Missing locally (not installed in Phase 02):** `.venv/`, `uv`, `pytest`, `node_modules/`, `docker`, `psql`.

| Command Executed | Exit | Outcome (Measured) | Blocker / Scope |
| --- | --- | --- | --- |
| `python3 -m py_compile services/api/shuddho_api/{app,llm_provider,llm_deepseek,llm_gemma}.py scripts/{mandatory_test_gate,pr_ci_scope,release_contract_check,release_contract}.py` | `0` | Passed (8 modules) | Stdlib only |
| `python3 -m scripts.release_contract_check` | `0` | `{"status": "passed", "failures": []}` | Stdlib only |
| `node --test scripts/browser_worker_policy.test.mjs scripts/browser_pinned_proxy.test.mjs` | `0` | 30 passed, 0 failed, 0 skipped | Standalone Node ESM |
| `node --test apps/coworker/test/*.test.mjs` | `0` | 4 passed, 0 failed, 0 skipped | Standalone Node ESM |
| `node --test scripts/test-production-api.test.mjs scripts/vite-dev-server-security.test.mjs` | `1` | 26 passed, 1 failed (`vite-dev-server-security.test.mjs`) | Blocker: `node_modules/` absent (`Cannot find package 'vite'`) |
| `node --test apps/editor/test/*.test.mjs` | `1` (raw) | 11 passed, 1 failed (`editor-roundtrip.test.mjs`) | Blocker: `node_modules/` absent |
| `.agents/` & `AGENTS.md` link validation (`python3`) | `0` | 43 `.md` files, 0 broken links | Stdlib only |

---

## 2. Repository Test & CI Inventory (Source-Based)

- **Python (`pyproject.toml`):** `275` `tests/**/test_*.py` files; `coworker_integration` marker across 10 Postgres/Temporal modules; `ci-runtime-imports` lightweight group vs `coworker` and `ml` extras.
- **JS/TS (`package.json`):** Root `npm test` runs Node tests + `@shuddho/shared` + workspace tests (`apps/web-editor/test/run-tests.mjs` uses `esbuild` over 45+ test modules; `apps/web` tests Next 15 / React 19; `apps/api`, `apps/coworker`, `apps/editor`, `packages/shared`, `packages/nlp`).
- **CI (`.github/workflows/ci.yml`):** `pr-base-ancestry` -> `test-and-build`, `frontend`, `coworker` (`postgres:16-bookworm`, Docker `Dockerfile.sandbox-worker`, AppArmor), `browser-qualification` (Playwright Chromium), `postgres-18-qualification` (`postgres:18` + `postgres:17`), `governance-audit`, `ci-merge-gate` — enforcing `scripts/mandatory_test_gate.py` zero-skip XML checks.

---

## 3. Material Testing & CI Findings

### `TST-01` / `TST-02` / `TST-03`: Local Execution Blockers (Environment & Infrastructure)
- **Location:** Host environment (absent `.venv/`, `uv`, `pytest`, `node_modules/`, `docker`, `psql`)
- **Problem:** Full Python (`275` files), workspace `npm run build` / `npm test`, and PostgreSQL/Temporal/Docker/Playwright suites cannot execute locally until dependencies are installed.
- **Severity & confidence:** Informational / Blocker | High (Measured)
- **Recommended action:** Keep dependencies untouched in Phase 02; provision `uv sync --frozen --group dev --group ci-runtime-imports` and `npm ci` when authorized before Phase 03/04 edits.
- **Target phase:** Phase 03 prerequisite

### `TST-04`: `llm_deepseek.py` Omitted from CI `Check Python syntax` Step
- **Location:** `.github/workflows/ci.yml:72-76` vs `AGENTS.md:121`
- **Problem:** CI `py_compile` checks `app.py`, `llm_provider.py`, and `llm_gemma.py`, omitting `services/api/shuddho_api/llm_deepseek.py` (default provider).
- **Severity & confidence:** Low | High
- **Affected deps:** `.github/workflows/ci.yml`
- **Recommended action:** Add `services/api/shuddho_api/llm_deepseek.py` to CI `py_compile`.
- **Expected benefit:** Syntax parity with `AGENTS.md` and active DeepSeek default.
- **Regression risk:** None.
- **Required verification:** CI `test-and-build` pass.
- **Target phase:** Phase 03 / Phase 10

### `TST-05`: `governance-audit` Repository Gate Breaks `ci-merge-gate` on `mdrakibali/rukh-ai` Main Pushes
- **Location:** `.github/workflows/ci.yml:1163` (`github.repository == 'rumman52/Shuddho'`) vs `:1088, 1113-1118` (`ci-merge-gate`)
- **Problem:** On `push` to `main` in `mdrakibali/rukh-ai`, `governance-audit` is skipped because line 1163 checks `rumman52/Shuddho`, causing `ci-merge-gate` (line 1115) to fail on `push`. *(Confirmed by `code-reviewer`: `pull_request` events accept `skipped` at lines 1128–1131, so only `push` to `main` is affected.)*
- **Severity & confidence:** High | High
- **Affected deps:** `.github/workflows/ci.yml`, `.github/actions/audit-main-ruleset`
- **Recommended action:** Update `github.repository` condition (or parameterize via repo/ruleset configuration) to `mdrakibali/rukh-ai` when GitHub App governance secrets are configured on the new repo.
- **Expected benefit:** Restores `push` `ci-merge-gate` compatibility on `mdrakibali/rukh-ai`.
- **Regression risk:** Low (requires repository administrator to configure `V01_RULESET_APP_CLIENT_ID` / `V01_RULESET_APP_PRIVATE_KEY` or adjust governance policy).
- **Required verification:** `push` to `main` CI run on `mdrakibali/rukh-ai`.
- **Target phase:** Phase 03 / Phase 10 (with repo owner authorization)
