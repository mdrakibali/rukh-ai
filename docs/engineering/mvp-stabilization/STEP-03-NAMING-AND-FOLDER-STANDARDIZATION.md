# Rukh AI — MVP Stabilization Step 03: Brand, Package, Folder & Developer Naming Standardization

**Date:** 2026-12-13  
**Git Baseline:** `main` at `79a04a8` (`origin/main` = `git@github.com:mdrakibali/rukh-ai.git`). Zero commits, pushes, resets, or deployments were executed.  
**Runtime Profile:** GPU-free lightweight profile (`RUKH_ENABLE_LLM=false`, `RUKH_DETECTOR_ENABLED=false`, `RUKH_CORRECTOR_ENABLED=false`, `RUKH_COWORKER_ENABLED=false`).

---

## 1. Before / After Application & Folder Structure

| Before Path | After Path | Before Package | After Package | Role |
| --- | --- | --- | --- | --- |
| `apps/web-editor/` | `apps/web/` | `@shuddho/web-editor` | `@rukh/web` | Active primary Vite + React 18 web shell (Vercel `apps/web/dist`) |
| `apps/editor/` | `apps/writing/` | `@rukh/editor` | `@rukh/writing` | Standalone Writing Assistant Vite shell |
| `apps/coworker/` | `apps/coworker/` | `@rukh/coworker` | `@rukh/coworker` | Standalone Coworker Vite shell (preserved) |
| `apps/api/` | `apps/api-gateway/` | `@shuddho/api` | `@rukh/api-gateway` | Retained legacy Node TypeScript gateway |
| `apps/chrome-extension/` | `apps/chrome-extension/` | `@shuddho/chrome-extension` | `@rukh/chrome-extension` | Manifest V3 extension scaffold |

### npm Workspace Package Renames
- Root `package.json`: `"shuddho"` -> `"rukh-ai"`
- `packages/shared/`: `@shuddho/shared` -> `@rukh/shared`
- `packages/nlp/`: `@shuddho/nlp` -> `@rukh/nlp`
- `packages/config/`: `@shuddho/config` -> `@rukh/config`
- `packages/observability/`: `@shuddho/observability` -> `@rukh/observability`
- Preserved `@rukh/*` packages: `@rukh/auth`, `@rukh/coworker-client`, `@rukh/coworker-ui`, `@rukh/design-system`, `@rukh/http`, `@rukh/writing-editor`.

### Python Distribution & Service Package Renames
- `pyproject.toml`: `name = "shuddho"` -> `name = "rukh-ai"` (`uv.lock` regenerated, `105` packages resolved)
- `services/api/shuddho_api/` -> `services/api/rukh_api/`
- `services/analysis/shuddho_analysis/` -> `services/analysis/rukh_analysis/`
- `services/normalizer/shuddho_normalizer/` -> `services/normalizer/rukh_normalizer/`
- `services/rules/shuddho_rules/` -> `services/rules/rukh_rules/`
- `services/spell/shuddho_spell/` -> `services/spell/rukh_spell/`
- `services/feedback/shuddho_feedback/` -> `services/feedback/rukh_feedback/`
- `services/suggestion_manager/shuddho_suggestion_manager/` -> `services/suggestion_manager/rukh_suggestion_manager/`

---

## 2. Canonical Developer Commands & Deployment Updates

- **Canonical `package.json` scripts:** `npm run dev`, `npm run dev:web`, `npm run dev:writing`, `npm run dev:coworker`, `npm run dev:api`, `npm run dev:gateway`, `npm run build`, `npm run build:web`, `npm run build:writing`, `npm run build:coworker`, `npm run build:extension`, `npm test` (compatibility aliases `dev:web-editor`, `build:web-editor`, `dev:editor`, `build:editor`, `dev:python-api` retained).
- **Canonical Python ASGI entrypoint:** `uv run --frozen --group ci-runtime-imports uvicorn services.api.rukh_api.app:app --host 127.0.0.1 --port 8000 --reload`
- **Deployment & CI:** Updated `vercel.json` (`buildCommand: "npm run build:web"`, `outputDirectory: "apps/web/dist"`), `.github/workflows/ci.yml`, `Dockerfile`, `Dockerfile.coworker`, `infra/docker-compose.yml`, `infra/render.staging.yaml`, `scripts/pr_ci_scope.py`, `scripts/vite-app-smoke-worker.mjs`, `DEPLOYMENT.md`, `DEPLOYMENT-QUICK-FIX.md`, and `README.md`.
- **Owner-controlled external tasks (not modified):** Render service hostnames (`https://shuddho-api.onrender.com`, `shuddho-api-staging`), Vercel project settings, and GitHub `governance-audit` repository/App secret setup (`rumman52/Shuddho` -> `mdrakibali/rukh-ai`).

---

## 3. Environment Variable Compatibility & Preserved Identities

- **Centralized Resolver (`shared/env.py`):** `resolve_env()`, `resolve_prefixed_env()`, and `resolve_bool_env()` give deterministic precedence to `RUKH_*` over `SHUDDHO_*` (preserving all 331 existing `SHUDDHO_*` vars), and raise `EnvConflictError` without leaking values when conflicting security/infrastructure variables are set (wired into `shared/llm/config.py`, `services/api/rukh_api/{app,bootstrap,gemma_response_mode}.py`, `services/coworker/config.py`, `scripts/build-extension.mjs`, and `apps/web/scripts/write-rollout-manifest.mjs`).
- **Retained Legacy / Persisted Identifiers (Compatibility Contracts):**
  - PostgreSQL schema `shuddho_coworker`, `cw_*` tables, `cw_alembic_version`, and Alembic revisions `0001`–`0073`.
  - Temporal task queue `shuddho-documents-v1` and workflow/activity names (`shuddho_agent_run_v3`, etc.).
  - External Render URL `https://shuddho-api.onrender.com/:path*`, sandbox UID/AppArmor profile (`shuddho-sandbox-worker`), `scripts/release_contract.py` / `docs/cohort-rollout.template.json` kill switches, `.agents/skills/shuddho-engineering/`, and all 1,720 evaluation dataset files/checksums (`development` sha256 `09c9346ea2ddc2e1cf3bc52f79174f1b98a558d05c21c4eccadc7abf17c9edf7`, `held_out` sha256 `b04fb9db221f18ce4c538e684eaa2c9a91577c45d8d9bada94489d1aaaf868d6`).

---

## 4. Branding, Agent Config & Regression Verification

- **User-Facing Branding:** Updated `apps/web/public/push-sw.js`, `apps/chrome-extension/manifest.json`, `apps/chrome-extension/src/popup.html`, FastAPI OpenAPI title (`"Rukh AI API"`), and `README.md`.
- **Agent Configuration:** Updated `AGENTS.md` and `.agents/{rules,agents,skills}` path/package references across 22 files (preserving `.agents/skills/shuddho-engineering/`).
- **Added Regression Tests:** `tests/test_env_aliases.py` and `tests/test_naming_standardization.py`.
- **Verification & Remaining Blockers:** Verified via `uv lock --check`, `py_compile`, focused lightweight + coworker pytest suites, `scripts.release_contract_check`, `npm ci`, `npm test`, `npm run build`, dataset `sha256sum`, and local `uvicorn` `/health`, `/health/deep`, `/openapi.json`, `/api/check` smoke checks. Unresolved 95,712-entry lexicon licensing (`runtime_words.csv`), `4.07%` held-out spelling recall, absent `torch`/ML checkpoints, and unavailable live PostgreSQL/Temporal/LLM services remain documented blockers.
