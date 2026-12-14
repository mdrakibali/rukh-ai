# Rukh AI — Engineering Project Context

**Snapshot date:** 2026-12-13  
**Canonical repository:** `https://github.com/mdrakibali/rukh-ai` (`mdrakibali/rukh-ai`)  
**Workspace status** Local Git branch `main` tracks `origin/main`. Phase 06 started at `61e98b5`. The external ref updates and current working-directory results are recorded in the [Phase 06 report](refactoring/PHASE-06-FRONTEND-REFACTORING.md). Legacy Python package names, environment variables, database schemas and Temporal workflow identifiers retain their compatibility contracts.
**Purpose:** Ground engineering refactoring and auditing work in verified source truth, distinct from `docs/coworker-roadmap/` product qualification records.

---

## 1. Repository Inventory & Boundaries

### Applications (`apps/`)

| Path | Package Name | Stack | Status & Role |
| --- | --- | --- | --- |
| `apps/web/` | `@rukh/web` | React 18, Vite 6, TypeScript 5.6, Tiptap 2.27, Playwright | **Active primary production/staging web app.** Deployed via root `vercel.json` (`outputDirectory: apps/web/dist`) with `/backend/*` proxy rewrite. Composes Coworker and Writing through their public feature packages. |
| `apps/coworker/` | `@rukh/coworker` | React 18, Vite 6, TypeScript 5.6 | **Active split Coworker frontend shell.** Independently buildable shell for `@rukh/coworker-ui`. |
| `apps/writing/` | `@rukh/writing` | React 18, Vite 6, TypeScript 5.6, Tiptap | **Active split Writing Editor shell.** Independently buildable app consuming `@rukh/*` packages. |
| `apps/api-gateway/` | `@rukh/api-gateway` | Node.js >=22, TypeScript | **Retained legacy TypeScript HTTP/WS gateway.** Consumed as local default (`127.0.0.1:4000`) by `apps/chrome-extension` and tested in root `npm test` (`apps/api-gateway/test/check-api.test.mjs`). |
| `apps/chrome-extension/` | `@rukh/chrome-extension` | Manifest V3, TypeScript | **Secondary browser extension scaffold.** Built via `npm run build:extension`; not part of core CI frontend job. |

### Workspace Packages (`packages/`)

- `@rukh/shared` (`packages/shared/`): Shared TypeScript contracts, Bangla Unicode helpers, suggestion IDs, and legacy/canonical adapters.
- `@rukh/nlp` (`packages/nlp/`): TypeScript local fallback rule provider and mock LLM provider.
- `@rukh/config` (`packages/config/`) & `@rukh/observability` (`packages/observability/`): Config and logging helpers used by `apps/api-gateway`.
- `@rukh/design-system` (`packages/design-system/`): Shared semantic tokens, `data-rukh-theme`, and shadcn Base Nova primitives (`@base-ui/react` 1.9.0) under `src/components/ui`. Frequently used controls are exported from the package root. Overlay primitives are exported from `@rukh/design-system/ui`.
- `@rukh/auth` (`packages/auth/`): Browser Supabase auth client wrapper (`@supabase/supabase-js`).
- `@rukh/coworker-client` (`packages/coworker-client/`): Canonical Coworker HTTP client and TypeScript wire records.
- `@rukh/http` (`packages/http/`): Browser timeout and cancellation handling for Writing and Coworker.
- `@rukh/coworker-ui` (`packages/coworker-ui/`): Coworker workspaces, navigation and feature styles.
- `@rukh/writing-editor` (`packages/writing-editor/`): Writing Assistant, document workspace and handoff.

### Python Runtime (`services/`, `shared/`, `ml/`)

| Component | Package / Entrypoint | LOC (approx.) | Role & Runtime Profile |
| --- | --- | --- | --- |
| Writing API | `services/api/rukh_api/app.py` | `app.py`: 602 | **Active Render Python FastAPI service.** Exposes `/health`, `/health/deep`, `/api/check`, `/api/llm/debug`, `/api/feedback`, `/feedback`, `/api/preferences`, `/api/rewrite`, `/api/tone`, and mounts Coworker `/api/v1` when `RUKH_COWORKER_ENABLED=true` (or `SHUDDHO_COWORKER_ENABLED=true`). |
| Bangla Analysis Stack | `services/normalizer`, `rules`, `spell`, `analysis`, `suggestion_manager`, `feedback` | 6,431 total | Core deterministic Bangla normalization (`BanglaNormalizer`), rules, runtime lexicon (`data/runtime/lexicon/runtime_words.csv`), spell engine, span resolution, ranking, and SQLite preference/feedback persistence. |
| Coworker Runtime | `services/coworker/` | 55,482 total | Authenticated FastAPI router (`api.py`: 78 plus domain routers), SQLAlchemy models (`models.py`: 2,044), Alembic migrations (`0001`–`0073`), Supabase JWKS auth (`auth.py`), Temporal workflows/worker (`workflow.py`, `worker.py`), Runtime v3 (`agent_runtime.py`), goals, automations, notifications, browser/sandbox control planes, Fly coding, and transaction/action ledgers. |
| Shared Contracts | `shared/` | — | Cross-language Bangla constants, Pydantic schemas (`python_models.py`), TS contracts (`contracts.ts`), JSON schema (`suggestion.schema.json`), evaluation fixtures, shared LLM configuration and buffered transport, and the Fly stdio plan and receipt contract. |
| Optional ML | `ml/` | — | Offline PyTorch/SentencePiece detector, seq2seq corrector, ranking, tokenizer, and evaluation scripts. Excluded from lightweight Render deployment (`SHUDDHO_DETECTOR_ENABLED=false`, `SHUDDHO_CORRECTOR_ENABLED=false`). |

### Operations, Infrastructure & Tests

- `scripts/`: 149 operational, CI-gate (`mandatory_test_gate.py`, `pr_ci_scope.py`, `release_contract.py`), isolated worker (`sandbox_worker.py`, `browser_worker.mjs`, `browser_pinned_proxy.mjs`), and controlled-staging scripts.
- `infra/`: Docker Compose files (`docker-compose.yml`, `compose.coworker.yml`), Render staging blueprint (`render.staging.yaml`), AppArmor profile (`sandbox-worker.apparmor`), GitHub main ruleset snapshot, and Supabase root CA (`supabase-root-2021.pem`).
- `tests/`: 286 Python test files + JS/TS tests across workspaces.
- `.github/workflows/`: `ci.yml` (jobs: `pr-base-ancestry`, `test-and-build`, `frontend`, `coworker`, `browser-qualification`, `postgres-18-qualification`, `governance-audit`, `ci-merge-gate`) plus staging/qualification workflows.

---

## 2. Implemented vs. Staging-Only / Disabled Capabilities

- **Active & free writing path**: Local Bangla normalization, rules, spell, feedback SQLite store, and FastAPI `/api/check` + `apps/web-editor` work without Coworker or PyTorch extras.
- **Writing LLM runtime**: Configured via `SHUDDHO_LLM_PROVIDER=deepseek` (`DEEPSEEK_MODEL=deepseek-flash`) with explicit rollback to `gemma` (`GEMMA_MODEL=gemma-4-26b-a4b-it`, `SHUDDHO_GEMMA_RESPONSE_MODE=function_call`).
- **Coworker / Personal Agent capabilities (default-off)**: Goals, automations, Runtime v3, context retrieval, connector reads/trust boundary, browser sessions, code sandbox, agent sandbox tool, Fly GitHub integration, browser push, negotiation promotion, restaurant reservations, shopping checkout, and travel booking all ship with feature flags defaulting to `false` (and `SHUDDHO_PERSONAL_TRANSACTION_OPERATIONS` empty) in `.env.coworker.example` and `infra/render.staging.yaml`.
- **Qualification reality**: Per `docs/coworker-roadmap/DAY10_NO_GO_OPERATOR_HANDOFF_2026-12-06.md` and `PROGRESS.md`, repository CI and source implementations exist for many Coworker/PA/TX increments, while live staging, persistent worker, governance App credentials, and production activation remain **NOT VERIFIED / SOURCE_ONLY / NO-GO**.

---

## 3. Structural Hotspots & Known Source-Truth Conflicts

1. **Oversized files (>250-line target)**:
   - Backend: `services/coworker/agent_repository.py` (3,114), `services/coworker/automation_repository.py` (2,531), `services/coworker/repository.py` (2,254), `services/coworker/browser.py` (2,237), `services/coworker/sandbox.py` (2,047), `services/coworker/models.py` (2,044), `services/coworker/transaction_repository.py` (1,549), `services/coworker/action_repository.py` (1,474), `services/analysis/shuddho_analysis/detector.py` (803).
   - Frontend: the largest remaining sources include Extension `overlay.ts` (987), Writing `localAnalysis.ts` (815) and `EditorWorkspace.tsx` (650), and Coworker `ConversationWorkspace.tsx` (636) and `AutomationWorkspace.tsx` (584). The [Phase 06 report](refactoring/PHASE-06-FRONTEND-REFACTORING.md) records before and after file sizes and retained state ownership.
2. **Phase 04 boundary evidence**: See the [Phase 04 architecture report](refactoring/PHASE-04-MONOREPO-ARCHITECTURE.md) for ownership, retained dependency edges, and verification.
3. **Documentation conflicts identified**:
   - `docs/archive/ROOT-CAUSE-REPORT.md` and `docs/archive/LOCAL_REFACTOR_PLAN.md` (archived from root in Phase 03B) describe Gemma 4 as active competition default, superseded by `README.md` / `DEPLOYMENT.md` / `llm_provider.py` (DeepSeek default, Gemma explicit rollback).
   - `docs/API.md` and `docs/legacy/WRITING_ARCHITECTURE.md` describe the Node TS gateway (`apps/api` on `:4000`) as canonical, whereas `DEPLOYMENT.md`, `vercel.json`, and `apps/web-editor` target FastAPI (`services/api`) directly.
   - `AGENTS.md` originally listed `python -m pytest ...` and `npm run test --workspace @shuddho/web-editor`, whereas `README.md` and `.github/workflows/ci.yml` use `uv run --frozen --group ci-runtime-imports pytest -q -rs` and `npm ci`.
   - Design tokens in `packages/design-system/src/tokens.css` supply the light and dark theme foundations. The approved layout styles layer their local palette over those foundations. Phase 06 replaced the legacy purple Writing focus and selection styles with semantic accent and focus tokens.
   - Alembic history contains two `0071_*` revisions (`0071_persist_provider_token_directions.py` and `0071_project_scoped_goals.py`) joined by `0072_merge_0071_heads.py` before `0073_worker_runtime_identity.py`.


## 4. Phase 05 backend boundaries

The Writing ASGI entrypoint retains composition and routes through the extracted check, review, jobs, diagnostics and local writing modules. Coworker composes `services/coworker/routes/` through its stable `api.py` entrypoint. The single ORM Base and the durable PostgreSQL and Temporal contracts retain their existing owners. See the [Phase 05 backend report](refactoring/PHASE-05-PYTHON-BACKEND-REFACTORING.md).

## 5. Phase 06 frontend boundaries

The Writing package owns the Writing Assistant and document workspace under `src/features/assistant/` and `src/features/workspace/`. Coworker UI owns conversation, Fly, Agent, browser and approval interfaces under `src/features/`. The Coworker client composes typed endpoints with the shared HTTP deadline helper. The application entrypoints and deployment routes continue through the Phase 04 public package boundaries. See the [Phase 06 frontend report](refactoring/PHASE-06-FRONTEND-REFACTORING.md).

## 6. Phase 07 NLP, ML & LLM boundaries

Pure sentence/anchor span helpers live in `shared/utils/spans.py` (breaking the `ml -> services.analysis` cycle, `ARCH-05`). `BanglaNormalizer` (`services/normalizer/`) folds split vowels and canonical NFC sequences while preserving composition exclusions (`\u09DC`, `\u09DD`, `\u09DF`) and zero-width span bounds. Local validation (`suggestion_validation.py`, `shared/schemas/python_models.py`) supports safe explicit `""` deletions, `SpellEngine` (`engine.py`, `scoring.py`) indexes candidates by `(first, last, length)` without alphabetical rank bias, and `llm_gemma.py`/`ai_review_schema.py` enforce fail-closed `requestId` and malformed-suggestion diagnostics. See the [Phase 07 report](refactoring/PHASE-07-NLP-ML-LLM-OPTIMIZATION.md).

## 7. MVP Stabilization Step 01

GPU-free FastAPI (`127.0.0.1:8000`), Vite dev servers (`5173`/`5174`/`5175`), `/backend` proxy routing (`VITE_API_BASE_URL=/backend` in root `package.json`), Chrome Extension MV3 build, and Playwright Chromium E2E flows were verified with zero console or network errors. See the [MVP Step 01 report](mvp-stabilization/STEP-01-RUNTIME-VERIFICATION.md).

## 8. MVP Stabilization Step 02

Expanded evaluation datasets under `data/datasets/{development,held_out}` (`981` dev + `653` frozen held-out = `1,634` unique examples) with provenance in `data/provenance/`, 1-to-1 matching in `ml/evaluation/`, and GPU-free Bangla NLP improvements (ZWJ/ZWNJ token boundaries, duplicate-terminator spacing, NFC/`য়` verb agreement, and `seed_lexicon` merge). See the [MVP Step 02 report](mvp-stabilization/STEP-02-DATASET-AND-AI-QUALITY.md).

## 9. MVP Stabilization Step 03

Standardized product identity to **Rukh AI**: renamed `apps/{web,writing,api-gateway}`, npm workspaces (`rukh-ai`, `@rukh/{web,writing,api-gateway,chrome-extension,shared,nlp,config,observability}`), Python distribution `rukh-ai` and `services/*/{rukh_*}` packages, centralized `RUKH_*` over `SHUDDHO_*` env resolution (`shared/env.py`), and preserved PostgreSQL/Temporal/dataset/Render compatibility contracts. See the [MVP Step 03 report](mvp-stabilization/STEP-03-NAMING-AND-FOLDER-STANDARDIZATION.md).

## 10. MVP Stabilization Step 04

Integrated Tailwind CSS v4 (`tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`) across `apps/{web,writing,coworker}` with shared `@theme inline` + `@custom-variant dark` in `packages/design-system/src/tailwind-theme.css`, `@layer` cascade without Preflight, CWD-invariant `@source` scanning in `globals.css`, self-contained Chrome Extension isolation, and 36-route Playwright visual parity verification. See the [MVP Step 04 report](mvp-stabilization/STEP-04-TAILWIND-DESIGN-SYSTEM.md).

## 11. Cursor engineering foundation

Step 01 adds Cursor adapters, ESLint, Prettier, app-local `@/` aliases, and no-new-violation quality gates without replacing the React 18 / Vite / FastAPI stack. The canonical rules remain in `.agents/rules/`. The report is [STEP-01-CURSOR-ENGINEERING-FOUNDATION.md](corrections/STEP-01-CURSOR-ENGINEERING-FOUNDATION.md).

## 12. Cursor Step 03 routing

React Router 7.18.7 (`react-router`) is the in-app router for `apps/web`, `apps/writing`, and `apps/coworker`. Each app has one `BrowserRouter`. Shared `AppLink` uses `Link` only for paths that app owns. Public URLs, OAuth callbacks, and the `/backend` rewrite are unchanged. Step 02 remains partially completed. The report is [STEP-03-REACT-ROUTER-AND-NAVIGATION.md](corrections/STEP-03-REACT-ROUTER-AND-NAVIGATION.md).
