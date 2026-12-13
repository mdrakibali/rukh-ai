# Rukh AI — MVP Stabilization Step 01: Complete Runtime Verification & Functional Bug Fixing

**Date:** 2026-12-13  
**Git Baseline:** `main` at `a5ee46c` (`origin/main` = `git@github.com:mdrakibali/rukh-ai.git`), preserving uncommitted Phase 08 working-tree improvements (`services/coworker/{actions,agent_router,agent_runtime,agent_router_phrases,agent_step_executors}.py`, `tests/test_phase08_agent_temporal_fixes.py`).  
**Phase 08 Reconciliation:** Phase 08 changes were implemented and verified in the working tree (`240 passed, 5 skipped` Temporal-server tests in the targeted 10-file coworker/Temporal suite; all 6 offline eval scripts `PASS`), with formal `PHASE-08` report deferred during transition to MVP Stabilization Step 01.

---

## 1. Environment & Tooling Inventory

- **Python / uv:** `Python 3.13.5`, `uv 0.13.15`, `uv lock --check` (`105` packages resolved).
- **Node / npm:** `Node v24.24.0`, `npm 11.21.3`.
- **Browser Automation:** `/usr/bin/chromium` + `Playwright 1.62.1`.
- **Unavailable Infrastructure:** `docker`, `psql` (PostgreSQL 17/18), and `temporal` CLI are not installed locally; live DeepSeek/Gemma/OAuth/S3 credentials were not used.

---

## 2. Application Inventory

| Application | Package | Dev Entry / Port | Build & Test Status |
| --- | --- | --- | --- |
| `apps/web-editor` | `@shuddho/web-editor` | `vite` (`:5173`, `/backend/*` -> `:8000`) | Build PASS (249 modules); `409 passed, 0 failed` |
| `apps/editor` | `@rukh/editor` | `vite --host 0.0.0.0 --port 5175` (`/backend/*` -> `:8000`) | Build PASS (161 modules); `38 passed, 0 failed` |
| `apps/coworker` | `@rukh/coworker` | `vite --host 0.0.0.0 --port 5174` (`/backend/*` -> `:8000`) | Build PASS (192 modules); `4 passed, 0 failed` |
| `apps/api` | `@shuddho/api` | `node --watch dist/server.js` (`:4000`) | Build PASS; `API gateway tests passed` |
| `apps/chrome-extension` | `@shuddho/chrome-extension` | Unpacked MV3 (`dist/manifest.json`, `dist/src/{background,content,popup}.js`) | Build PASS (`npm run build:extension`); no `test` script in `package.json` |
| `services/api` | `shuddho_api` | `uv run --frozen --group ci-runtime-imports uvicorn services.api.shuddho_api.app:app --host 127.0.0.1 --port 8000` | GPU-free startup PASS (`19` OpenAPI paths, `/health`, `/health/deep`, `/docs`) |

---

## 3. Feature-by-Feature Verification Matrix

| Feature | Route / Owning Surface | Backend Endpoint(s) | Status Classification |
| --- | --- | --- | --- |
| Writing Assistant & Bangla Spelling/Grammar | `/writing` (`@rukh/writing-editor`) | `POST /api/check`, `GET /health`, `GET /health/deep` | **Implemented and locally verified** (live FastAPI + Vite + Chromium) |
| Personal Dictionary & Preferences | `SettingsDrawer` (`@rukh/writing-editor`) | `GET/PUT /api/preferences`, `POST /api/feedback` | **Implemented and locally verified** |
| Tone & Rewrite Analysis | `RewritePanel` / `useRewrite` | `POST /api/tone`, `POST /api/rewrite` | **Implemented and locally verified** (`/api/tone` 200 live; mocked tests pass) |
| Advanced AI Review (DeepSeek / Gemma) | `WritingAssistant` (`includeLLM=true`) | `POST /api/check`, `POST /api/llm/review` | **Implemented and mock-verified** (live paid API calls not run) |
| Document Editor, Library & Handoff | `/writing` (`EditorWorkspace`, `persistence.mjs`) | `/api/v1/documents*`, `/api/v1/projects*` | **Implemented and mock-verified** (`38/38` `@rukh/editor` tests; live DB blocked) |
| AI Coworker Conversations & Projects | `/coworker` (`@rukh/coworker-ui`) | `/api/v1/conversations*`, `/api/v1/projects*` | **Implemented but infrastructure-blocked** (requires Postgres + Supabase JWKS) |
| AI Agent Runtime & Temporal Workflows | `/coworker?view=agent` (`AgentRuntime`, `workflow.py`) | `/api/v1/agent-runs*`, `/api/v1/agent-route` | **Implemented and mock-verified** (`67/67` targeted tests + offline evals; live Temporal blocked) |
| Rukh Fly, Browser & Sandbox | `/fly`, `/coworker?view={browser,sandbox}` | `/api/v1/fly*`, `/api/v1/browser-sessions*`, `/api/v1/sandbox-sessions*` | **Implemented but infrastructure-blocked** (AppArmor/Docker/worker tokens; unit tests pass) |
| Context, Memory, Goals, Automations, Notifications | `@rukh/coworker-ui` | `/api/v1/{memory,goals,automations,notifications}*` | **Implemented but infrastructure-blocked** (requires Postgres + Temporal Schedules) |
| Connectors & Approval-Controlled Actions | `/coworker?view={actions,transactions,negotiations}` | `/api/v1/{connections,actions,transactions,negotiations}*` | **Implemented and mock-verified** (live OAuth/external mutations excluded) |
| Chrome Extension (MV3) | `apps/chrome-extension/` | Configured `backendBaseUrl` (`/api/check`, `/health/deep`) | **Implemented and locally verified** (built `dist/`; no unit test script) |
| Optional ML Detector & Corrector | `DetectorService`, `CorrectorService` | Passive via `/api/check` & `/health/deep` | **Implemented but infrastructure-blocked** (`torch` excluded from lightweight profile; graceful degradation verified) |

---

## 4. Confirmed Runtime Bugs & Implemented Fixes

1. **Broken local Vite-to-Python-API connection (`ERR_CONNECTION_REFUSED` on `127.0.0.1:4000`):**
   - **Root Cause:** Root `package.json` `npm run dev` started Python FastAPI on `:8000` alongside `apps/web-editor` on `:5173`, but without `VITE_API_BASE_URL=/backend`, `packages/writing-editor/src/lib/api/configuration.ts` defaulted to `http://127.0.0.1:4000` (the unstarted Node gateway), causing `ERR_CONNECTION_REFUSED` on `/health`, `/api/preferences`, and `/api/check`. Additionally, `dev:python-api` invoked global `python -m uvicorn` instead of `uv run --frozen --group ci-runtime-imports uvicorn`.
   - **Fix:** Updated [package.json](../../../package.json) (`dev:web-editor`, `dev:coworker`, `dev:editor` set `VITE_API_BASE_URL=/backend`; `dev:python-api` uses `uv run --frozen --group ci-runtime-imports uvicorn ...`). Re-verified via live Playwright Chromium against `localhost:5173/writing`: `0` console errors, `0` failed requests, live Bangla suggestions rendered.
2. **Local Developer Startup Documentation Gap:**
   - **Fix:** Updated [README.md](../../../README.md) with explicit startup commands for the GPU-free Writing Assistant, LLM-enabled profile, Coworker infrastructure profile, Chrome Extension build, and Node compatibility gateway.

---

## 5. GPU-Free Startup & Playwright Browser Verification Evidence

- **GPU-Free FastAPI (`SHUDDHO_ENABLE_LLM=false`, `SHUDDHO_DETECTOR_ENABLED=false`, `SHUDDHO_CORRECTOR_ENABLED=false`, `SHUDDHO_COWORKER_ENABLED=false`):**
  - `GET /health` -> `200` (`{"status": "ok"}`), `GET /health/deep` -> `200` (`{"status": "ok"}`), `GET /openapi.json` -> `19` paths, `GET /docs` -> `200`.
  - `POST /api/check` on `'😊 আমি  বাংলা লিখি  । কলম কলম ভালো।'` -> `200` (`3` suggestions, `llm_used: false`, `llm_status: "skipped"`).
  - `GET /api/preferences?user_id=mvp-user-1` -> `200`, `POST /api/tone` -> `200`.
- **Playwright Chromium (`/usr/bin/chromium`, `Playwright 1.62.1`):**
  - Verified `http://localhost:5173/writing`, `http://127.0.0.1:5175/`, and `http://127.0.0.1:5174/`.
  - Confirmed `0` console errors, `0` failed network requests, Bangla suggestion rendering in the Writing Assistant, Light/Dark theme toggle, and Desktop (`1280x800`), Tablet (`768x1024`), and Mobile (`390x844`) viewports.
  - Captured 7 baseline screenshots in `<appDataDir>/brain/88749035-ddef-48e4-bfa2-e5d2de603fae/scratch/screenshots/` (`web-editor-dashboard-desktop-light.png`, `web-editor-writing-desktop-light.png`, `web-editor-writing-desktop-dark.png`, `web-editor-writing-tablet.png`, `web-editor-writing-mobile.png`, `standalone-editor-desktop.png`, `standalone-coworker-desktop.png`).

---

## 6. Final Regression Verification

- `uv lock --check`: **PASS** (`105` packages).
- `python -m scripts.release_contract_check`: **PASS** (`failures: []`).
- Lightweight Python suite (11 files): **243 passed, 0 failed, 0 skipped** (`4.20s`).
- Coworker/Agent targeted suite (3 files, `--extra coworker`): **67 passed, 0 failed, 0 skipped** (`127.90s`).
- `npm test`: **PASS** (root `31`, `@shuddho/web-editor` `409`, `@rukh/coworker` `4`, `@rukh/editor` `38`, plus `@shuddho/api`, `@shuddho/nlp`, `@shuddho/shared` suites; `0` failed, `0` skipped).
- `npm run build` & `npm run build:extension`: **PASS** (all 9 workspaces + Chrome Extension `dist/`).
- **Remaining Blockers:** PostgreSQL 17/18 (`psql`), Temporal server, Docker/AppArmor, `torch` ML checkpoints, and live LLM/OAuth credentials are not present locally.
