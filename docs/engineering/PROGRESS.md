# Rukh AI — Engineering Improvement Progress

> Tracks codebase engineering phases (`01`–`10`) defined in [IMPROVEMENT_ROADMAP.md](IMPROVEMENT_ROADMAP.md). For Coworker product & release qualification progress, see [docs/coworker-roadmap/PROGRESS.md](../coworker-roadmap/PROGRESS.md).

---

## Phase Status Summary

| Phase | Title | Status | Notes |
| --- | --- | --- | --- |
| **01** | Agent Engineering Setup | **COMPLETED** (2026-12-13) | Rules, skills, subagents, `AGENTS.md`, and `docs/engineering/` established and validated; zero app files modified. |
| **02** | Full Repository Audit | **COMPLETED** (2026-12-13) | 14 audit reports under `docs/engineering/audit/`, 9 native subagent runs, and offline verification baseline recorded. |
| **03A** | Security Hardening, Agent Config & Test Baseline | **COMPLETED** (2026-12-13) | `SEC-01`, `CFG-01`..`CFG-03`, `TST-04` fixed; `npm ci` + full JS/TS `npm test` & `npm run build` baseline green. |
| **03B** | Safe Dead-Code & Documentation Cleanup | **COMPLETED** (2026-12-13) | Removed 3 `DC-01` frontend files (`-384` lines); archived `ROOT-CAUSE-REPORT.md` & `LOCAL_REFACTOR_PLAN.md` to `docs/archive/`; retained `DEPLOYMENT-QUICK-FIX.md` (`tests/test_repo_config.py:128`). |
| **03C** | Python Cleanup & Manifest Hygiene | **COMPLETED** (2026-12-13, `uv` blocked) | Fixed `DEP-02` (`pyproject.toml:64` obsolete hyphenated exclude removed); retained `DC-02` (`cw0914_capability_registry.py`) & `ci-runtime-imports` vs `coworker` separation; deferred `DEP-01` npm pruning to Phase 04. |
| **03** | Complete Repository Cleanup | **COMPLETED** (2026-12-13) | `uv` installed & `.venv` synced; `DC-02` (`cw0914_capability_registry.py`) & `apps/web` retired; `apps/api` retained; `DEP-02` wheel verified; `npm` & `pytest` baselines recorded. |
| **04** | Monorepo & Folder Architecture | **REPOSITORY-VERIFIED** | Architecture and offline regression comparison complete. Infrastructure gates and the optional-ML boundary deferral are recorded in the [Phase 04 report](refactoring/PHASE-04-MONOREPO-ARCHITECTURE.md). |
| **05** | Python & FastAPI Refactoring | **REPOSITORY-VERIFIED** | Route, OpenAPI, ORM and offline regression comparisons complete. Infrastructure gates are recorded in the [Phase 05 report](refactoring/PHASE-05-PYTHON-BACKEND-REFACTORING.md). |
| **06** | Frontend Refactoring | **IMPLEMENTED** | Frontend builds, Node suites and local browser flow comparisons passed. Existing fixture failures and Python comparison are tracked in the [Phase 06 report](refactoring/PHASE-06-FRONTEND-REFACTORING.md). |
| **07** | NLP, ML and LLM Optimization | **REPOSITORY-VERIFIED** | Resolved `ARCH-05` & `NLP-01`–`NLP-06`; gold precision `0.9241 -> 0.9605` (0 FPs), warm mean latency `10x` faster (`40.28 -> 4.02 ms`). See [Phase 07 report](refactoring/PHASE-07-NLP-ML-LLM-OPTIMIZATION.md). |
| **08** | AI Agent and Temporal Optimization | `IMPLEMENTED_IN_WORKING_TREE` | Uncommitted `AGT-03`/`AGT-04` steering/`AGT-05`/`AGT-06` fixes & extractions verified (`240 passed, 5 skipped` Temporal-server tests; all 6 offline evals `PASS`); formal report deferred into MVP Stabilization. |
| **MVP-01** | MVP Stabilization Step 01 | **COMPLETED** (2026-12-13) | GPU-free FastAPI + Vite + Playwright Chromium verified (`0` console/network errors, `7` baseline screenshots); fixed `npm run dev` `/backend` proxy & `uv` invocation; `243` + `67` pytest & `482` Node tests passed. See [Step 01 report](mvp-stabilization/STEP-01-RUNTIME-VERIFICATION.md). |
| **MVP-02** | MVP Stabilization Step 02 | **COMPLETED** (2026-12-13) | Built `1,634` leakage-free dev/held-out Bangla examples (`BanglaGEC` CC-BY-4.0, `BanglaSEC` MIT, synthetic); upgraded `ml/evaluation/` 1-to-1 matching; fixed ZWJ/ZWNJ, duplicate-`।।`, `য়`/lookahead agreement, and `seed_lexicon` merge (`dev` F1 `0.5697 -> 0.6647`, `held_out` F1 `0.5926 -> 0.6709`, `0` clean FPs). See [Step 02 report](mvp-stabilization/STEP-02-DATASET-AND-AI-QUALITY.md). |
| **MVP-03** | MVP Stabilization Step 03 | **COMPLETED** (2026-12-13) | Standardized product identity to **Rukh AI**: renamed `apps/{web,writing,api-gateway}`, `@rukh/*` npm packages, `rukh-ai` Python dist & `services/*/rukh_*`, centralized `shared/env.py` `RUKH_*` aliasing, updated CI/Vercel/Docker/docs/agents, and preserved persisted DB/Temporal/dataset contracts. See [Step 03 report](mvp-stabilization/STEP-03-NAMING-AND-FOLDER-STANDARDIZATION.md). |
| **MVP-04** | MVP Stabilization Step 04 | **COMPLETED** (2026-12-13) | Integrated Tailwind CSS v4 (`4.3.5`) across `apps/{web,writing,coworker}` with shared `@theme inline` (`@rukh/design-system`), `@layer` cascade without Preflight, CWD-invariant `@source` scanning, Chrome Extension isolation, 36/36 Playwright visual parity (`0` console/page/overflow errors), and full JS/Python regression verification. See [Step 04 report](mvp-stabilization/STEP-04-TAILWIND-DESIGN-SYSTEM.md). |
| **Cursor-01** | Cursor engineering foundation | **REPOSITORY-VERIFIED** (2026-12-14) | Cursor rules, agents, and commands; ESLint 9.39.5 and Prettier 3.10.3; app-local `@/` aliases; transitional lint, format, and 250-line gates. Strict lint still reports 76 existing errors. Node tests `485` passed and production builds passed. See [Step 01 report](corrections/STEP-01-CURSOR-ENGINEERING-FOUNDATION.md). |
| **Cursor-02** | Shared UI and design system | **PARTIALLY_COMPLETED** (2026-12-14) | Shared `Button` now covers ordinary controls in Coworker UI, the writing editor, and `apps/web`. Native selects, the composer textarea, `window.confirm`, the extension, and two design-system fallback buttons stay. Full build, Playwright, and Python suites were not re-run. See [Step 02 report](corrections/STEP-02-SHARED-UI-AND-DESIGN-SYSTEM.md). |
| **Cursor-03** | React Router and navigation | **PARTIALLY_COMPLETED** (2026-12-14) | React Router 7.18.7 declarative `BrowserRouter` in the three Vite apps. Owned in-app links use `Link`. OAuth, cross-app, and provider redirects stay document navigations. See [Step 03 report](corrections/STEP-03-REACT-ROUTER-AND-NAVIGATION.md). |
| **Cursor-04** | Frontend architecture | **PARTIALLY_COMPLETED** (2026-12-14) | Tasks 01–03 stay as recorded. Task 04 put shared workspace navigation behind one config, `AppLink`, and the design-system Sheet. The step stays partial: strict lint is 71 errors, 398 oversized files remain, 9 web renderer failures remain, signed-in navigation was not opened, and menu-button focus return was not confirmed. Step 02 and Step 03 stay partial. See [Step 04 report](corrections/STEP-04-FRONTEND-ARCHITECTURE.md). |
| **09** | Security and Performance Audit | `NOT_STARTED` | — |
| **10** | Testing and Production Readiness | `NOT_STARTED` | — |

---

## Phase 01 — Agent Engineering Setup (2026-12-13)

### Completed Scope
- **Modular Antigravity rules (`.agents/rules/`):** Created 17 rule files (`00-project-overview.md` through `16-git-workflow.md`) using valid Antigravity YAML frontmatter (`trigger`: `always_on` / `glob` / `model_decision`, `description`, `globs`).
- **Reusable skills (`.agents/skills/`):** Preserved existing `shuddho-engineering/` skill (`SKILL.md` + `agents/openai.yaml`) and created 14 new engineering skills (`codebase-audit`, `codebase-design`, `safe-refactoring`, `dead-code-cleanup`, `python-fastapi`, `react-vite`, `nlp-ml-engineering`, `llm-integration`, `agent-temporal`, `database-migration`, `security-review`, `testing-verification`, `performance-optimization`, `git-commit`), preserving MIT attribution for `codebase-design` and `git-commit` adapted from `zentonest-web`.
- **Custom subagents (`.agents/agents/`):** Created 10 Antigravity subagent definitions (`architect`, `codebase-auditor`, `frontend-engineer`, `backend-engineer`, `nlp-ml-engineer`, `agent-engineer`, `debugger`, `security-reviewer`, `code-reviewer`, `verifier`) with explicit tool permissions enforcing read-only behavior for `architect`, `codebase-auditor`, `security-reviewer`, `code-reviewer`, and non-editing behavior for `verifier`.
- **Root `AGENTS.md` & engineering docs (`docs/engineering/`):** Reconciled `AGENTS.md` as a concise portable entrypoint preserving all original invariants/commands and routing to rules, skills, agents, and roadmaps; created `PROJECT_CONTEXT.md`, `IMPROVEMENT_ROADMAP.md`, `REFACTORING_POLICY.md`, and `PROGRESS.md`.

### Verification & Environment Observations
- Canonical GitHub repository reconciled to `https://github.com/mdrakibali/rukh-ai` (`origin/main` at `17cf464`), with official product naming updated to **Rukh AI** across `AGENTS.md`, `.agents/`, and `docs/engineering/` while preserving Python package names, env vars, DB schemas, API contracts, Temporal workflows, and `shuddho-engineering` intact.
- Verified `agy agents` CLI discovers all 10 workspace agents cleanly (`code-reviewer` overrides plugin `coderabbit:code-reviewer` by workspace precedence).
- Verified all internal Markdown links, YAML frontmatter syntax/triggers, and zero unintended modifications outside `AGENTS.md`, `.agents/`, and `docs/engineering/`.

### Recommended Next Step (Phase 02)
Completed on 2026-12-13 (see below).

---

## Phase 02 — Full Repository Audit (2026-12-13)

### Scope & Execution
- **Mode:** Strictly read-only audit & architecture assessment across `apps/`, `packages/`, `services/`, `shared/`, `ml/`, `data/`, `tests/`, `scripts/`, `infra/`, `docs/`, and `.github/`. Zero application source, test, lockfile, dependency, schema, or Git mutations were made.
- **Native Antigravity Subagents Executed (9/9, read-only):** `architect` (`e93b2ce5`), `codebase-auditor` (`9f8eef8d`), `frontend-engineer` (`ba52bc38`), `backend-engineer` (`2a8135e1`), `nlp-ml-engineer` (`c0be5d36`), `agent-engineer` (`1438af4f`), `security-reviewer` (`a8438ab4`), `verifier` (`6c15c789`), and `code-reviewer` (`d75519a3` independent challenge pass).
- **Phase 01 Config Observations (reported without mutation):** `CFG-01` (`05-fastapi.md` TS glob), `CFG-02` (`code-reviewer` name collision with CodeRabbit plugin), and `CFG-03` (`run_command` tool on read-only agents).

### Audit Deliverables (`docs/engineering/audit/`)
- [00-EXECUTIVE-SUMMARY.md](audit/00-EXECUTIVE-SUMMARY.md) — Cross-cutting summary and index
- [01-APPLICATION-INVENTORY.md](audit/01-APPLICATION-INVENTORY.md) — 6-app classification & ownership map
- [02-ARCHITECTURE-DEPENDENCY-AUDIT.md](audit/02-ARCHITECTURE-DEPENDENCY-AUDIT.md) — Monorepo dependency DAG & cycles (`ARCH-01`..`ARCH-08`)
- [03-LARGE-FILE-REPORT.md](audit/03-LARGE-FILE-REPORT.md) — 214 files >250 lines & split plans (`AUD-03`)
- [04-DEAD-CODE-AUDIT.md](audit/04-DEAD-CODE-AUDIT.md) — 9-surface dead-code triage (`DC-01`..`DC-03`)
- [05-DEPENDENCY-AUDIT.md](audit/05-DEPENDENCY-AUDIT.md) — npm/Python lockfile & dependency audit (`DEP-01`..`DEP-02`)
- [06-FRONTEND-AUDIT.md](audit/06-FRONTEND-AUDIT.md) — React 18 / Vite 6, Tiptap, `@rukh/*` & tokens (`FE-01`..`FE-09`)
- [07-PYTHON-BACKEND-AUDIT.md](audit/07-PYTHON-BACKEND-AUDIT.md) — FastAPI, `services/coworker/*`, `FeedbackStore` (`BE-01`..`BE-08`)
- [08-NLP-ML-LLM-AUDIT.md](audit/08-NLP-ML-LLM-AUDIT.md) — Bangla normalizer, spell/rules, `ml/`, DeepSeek & Gemma (`NLP-01`..`NLP-06`)
- [09-AGENT-TEMPORAL-AUDIT.md](audit/09-AGENT-TEMPORAL-AUDIT.md) — Runtime v3, Temporal, `browser.py`, `sandbox.py`, `actions.py` (`AGT-01`..`AGT-06`)
- [10-SECURITY-AUDIT.md](audit/10-SECURITY-AUDIT.md) — Auth, isolation, SSRF, approval hashes, CI (`SEC-01`..`SEC-05`)
- [11-TEST-BASELINE.md](audit/11-TEST-BASELINE.md) — Offline baseline & CI test inventory (`TST-01`..`TST-05`)
- [12-TARGET-FOLDER-STRUCTURE.md](audit/12-TARGET-FOLDER-STRUCTURE.md) — Target monorepo folder structure
- [13-CLEANUP-REFACTOR-BACKLOG.md](audit/13-CLEANUP-REFACTOR-BACKLOG.md) — Dependency-ordered Phase 03–10 backlog

### Measured Offline Baseline & Limitations
- **Passed offline:** `py_compile` on 8 core Python modules (exit `0`), `python3 -m scripts.release_contract_check` (exit `0`), `browser_worker_policy.test.mjs` + `browser_pinned_proxy.test.mjs` (`30 pass, 0 fail, 0 skip`), `apps/coworker/test/*.test.mjs` (`4 pass, 0 fail, 0 skip`).
- **Blocked by missing local dependencies (`.venv/`, `uv`, `pytest`, `node_modules/`, `docker`, `psql`):** full Python pytest suite (275 test files), Vite/Vitest frontend builds & tests, and `scripts/test-production-api.test.mjs` / `apps/editor/test/*.test.mjs` (`ERR_MODULE_NOT_FOUND: vite`).
- **Git baseline:** `main` at `cea2c21` tracking `origin/main` (`git@github.com:mdrakibali/rukh-ai.git`); two pre-existing local edits in `.agents/skills/shuddho-engineering/` remain untouched.

### Recommended Next Step (Phase 03)
Completed Phase **03A** on 2026-12-13 (see below).

---

## Phase 03A — Security Hardening, Agent Configuration & Test Baseline (2026-12-13)

### Deliverables & Changes
- [cleanup/03A-SECURITY-AND-CONFIGURATION.md](cleanup/03A-SECURITY-AND-CONFIGURATION.md) — Resolution ledger for `SEC-01`, `CFG-01`, `CFG-02`, `CFG-03`
- [cleanup/03A-TEST-BASELINE.md](cleanup/03A-TEST-BASELINE.md) — `npm ci` installation log, measured JS/TS + Python baseline, and `TST-04`/`TST-05` CI status
- **Fixes Applied:**
  - `SEC-01`: Disabled `.github/workflows/claude.yml` by default (`if: false`, `permissions: contents: read`), added re-enablement prerequisites, and added [tests/test_claude_workflow_security.py](../../tests/test_claude_workflow_security.py).
  - `CFG-01`: Removed `**/apps/api/**/*.ts` from `.agents/rules/05-fastapi.md`.
  - `CFG-02`: Renamed `.agents/agents/code-reviewer.md` -> `rukh-code-reviewer.md` and updated `AGENTS.md`.
  - `CFG-03`: Removed `run_command` from the 4 read-only agents (`architect`, `codebase-auditor`, `rukh-code-reviewer`, `security-reviewer`), keeping `run_command` on `verifier`.
  - `TST-04`: Added `services/api/shuddho_api/llm_deepseek.py` to `.github/workflows/ci.yml` `py_compile`; kept `TST-05` (`governance-audit` on `rumman52/Shuddho`) pending native ruleset/app secret setup on `mdrakibali/rukh-ai`.

### Baseline Summary
- **Node.js (`npm ci`):** `189` packages added (`0` vulnerabilities); `npm test` and `npm run build` passed across all 10 workspaces (`0` failed, `0` skipped).
- **Python / Blocked:** `py_compile`, `unittest tests/test_claude_workflow_security.py` (2/2), and `scripts.release_contract_check` passed; `uv` / `.venv` / `pytest` (276 test files) and Postgres/Temporal/Docker suites remain blocked until `uv` is installed.

### Recommended Next Step (Phase 03B)
Completed on 2026-12-13 (see below).

---

## Phase 03B — Safe Dead-Code & Documentation Cleanup (2026-12-13)

### Deliverables & Changes
- [cleanup/03B-DEAD-CODE-CLEANUP.md](cleanup/03B-DEAD-CODE-CLEANUP.md) — Candidate disposition ledger, 9-surface evidence, and regression comparison
- [docs/archive/README.md](../archive/README.md) — Archive index for historical **Shuddho**-era documents
- **Removed (`DC-01`, `-384` lines):** `apps/web-editor/src/lib/editorExtensions.ts` (32), `apps/web-editor/src/lib/highlight.ts` (86), `apps/web-editor/src/coworker/SandboxWorkspace.tsx` (266)
- **Archived (`DC-03`, `36` lines relocated):** `ROOT-CAUSE-REPORT.md` (33) and `LOCAL_REFACTOR_PLAN.md` (3) -> `docs/archive/`, with [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) updated
- **Retained:** `DEPLOYMENT-QUICK-FIX.md` (78 lines; required at root by `tests/test_repo_config.py:128`) and `services/coworker/cw0914_capability_registry.py` (95 lines; deferred until `uv`/`pytest` baseline)

### Verification Summary
- `npm test` (all workspaces, `0` fail / `0` skip), `npm run build` (all 10 workspaces), `browser_worker_policy.test.mjs` + `browser_pinned_proxy.test.mjs` (`30/30`), `scripts.release_contract_check`, and `tests/test_claude_workflow_security.py` (`2/2`) all passed.

### Recommended Next Step (Phase 03C)
Completed on 2026-12-13 within host constraints (see below).

---

## Phase 03C — Python Environment, Safe Cleanup & Dependency Management (2026-12-13)

### Deliverables & Decisions
- [cleanup/03C-DEPENDENCY-AND-PYTHON-CLEANUP.md](cleanup/03C-DEPENDENCY-AND-PYTHON-CLEANUP.md) — `DC-02`, `DEP-02`, dependency group, and `DEP-01` decisions
- **`DEP-02` Fixed:** Removed obsolete `"services.suggestion-manager*"` exclude from `pyproject.toml:64` (preserving active `services.suggestion_manager` wheel inclusion); `uv.lock` unchanged.
- **Intentional Retention:** Preserved `[dependency-groups] ci-runtime-imports` vs `[project.optional-dependencies] coworker` separation (`pyproject.toml:24-47`).
- **`DC-02` Deferred / Blocked:** Retained `services/coworker/cw0914_capability_registry.py` (95L) because `uv` / `pytest` are missing on host.
- **`DEP-01` Deferred to Phase 04:** Retained `apps/{web-editor,coworker,editor}/package.json` & hoisted `playwright` until cross-app `../../web-editor/src/*` imports are broken in Phase 04.

### Recommended Next Step (Phase 04)
Completed full **Phase 03** on 2026-12-13 (see below).

---

## Phase 03 — Complete Repository Cleanup, Python Environment & Legacy Retirement (2026-12-13)

### Deliverables & Changes
- [cleanup/PHASE-03-COMPLETION.md](cleanup/PHASE-03-COMPLETION.md) — Consolidated Phase 03 report (sub-reports `03A`–`03C` preserved as historical evidence)
- **Python Environment (`uv 0.13.15`):** Installed user-locally, verified `uv lock --check`, synced `.venv` (`dev` + `ci-runtime-imports`), built wheel & verified `services.suggestion_manager` + core imports outside checkout.
- **Removed (`DC-02` & `apps/web`):** Removed `services/coworker/cw0914_capability_registry.py` (`-95` lines) and retired `apps/web/` (`next`, `zustand`, React 19 `@types/*` pruned from `package-lock.json`); updated `package.json`, `infra/docker-compose.yml`, `.github/workflows/ci.yml`, `tests/test_repo_config.py`, `AGENTS.md`, `.agents/*`, and `docs/engineering/PROJECT_CONTEXT.md`.
- **Retained:** `apps/api` (consumed by `apps/chrome-extension` & `apps/web-editor` local default `127.0.0.1:4000`), `DEPLOYMENT-QUICK-FIX.md` (`tests/test_repo_config.py:128`), and `ci-runtime-imports` vs `coworker` separation.

### Recommended Next Step (Phase 04)
Wait for explicit user authorization, then execute **Phase 04 — Monorepo & Folder Architecture** (`ARCH-01`..`ARCH-08`, `DEP-01`), followed by **Phase 05 — Python & FastAPI Refactoring**.


## Phase 04 — Monorepo and Folder Architecture (2026-12-13)

- Established public Coworker and Writing frontend workspaces, the canonical Coworker client and shared browser transport. All five deployables remain.
- Extracted provider config, buffered DeepSeek HTTP and the Fly stdio validation contract. Removed the two small Coworker reply and export dependency cycles. Documented the retained transactional and optional-ML boundaries.
- Verified locked Node installation, all nine existing workspace builds, 457 Node tests, six Vite development and preview cases, and the lightweight Python baseline comparison. Compared the extended Coworker suite and reproduced its intermittent failures on pristine source. Results and blocked gates are in the [consolidated Phase 04 report](refactoring/PHASE-04-MONOREPO-ARCHITECTURE.md).


## Phase 05 — Python and FastAPI Backend Refactoring (2026-12-13)

- Separated Writing request orchestration and review jobs, Coworker domain routers, and shared persistence seams. Kept the existing ASGI entrypoints, deployed package boundaries, schema, and workflow definitions.
- Verified the body cap and deadline for PATCH, bounded provider results, and deterministic SQLite and failed-startup cleanup.
- The [Phase 05 report](refactoring/PHASE-05-PYTHON-BACKEND-REFACTORING.md) records route and ORM snapshots, offline regression evidence, and blocked qualification gates.
- Final locked profiles reported 6,077 lightweight and 7,918 Coworker-extra passes. All final failures reproduced before the refactor. Node recorded 457 passes across the root test run and all nine workspace builds passed.
- The Phase 06 baseline confirmed the report and progress on local and remote main at `61e98b5`. The prior completion XML and eight Coworker receipts support these counts.

## Phase 06 — Frontend Refactoring (2026-12-13)

- Extracted Writing Assistant, Editor library and owner-scoped attempts, Coworker feature, and client responsibilities within the existing package boundaries. All five applications remain. See the [consolidated Phase 06 report](refactoring/PHASE-06-FRONTEND-REFACTORING.md).
- Verified explicit UTF-16 deletion, rewrite and tone cancellation, keyboard focus, escaped Fly code rendering, and owner and frame identity handling. Fixed unpacked Extension loading and interrupted conversation stream recovery.
- Captured 46 responsive light/dark screenshot pairs, compared bundle and local rendering timings, and verified 482 Node tests and nine workspace builds. Mocked browser verification and existing fixture failures are recorded separately from staging and production qualification.
- Phase 07 remains pending authorization. Its scope includes the local backend validator's handling of explicit empty replacements.

## Phase 07 — NLP, ML and LLM Optimization (2026-12-13)

- Resolved `ARCH-05` (`shared/utils/spans.py`), `NLP-01` (Unicode NFC & zero-width span guards in `BanglaNormalizer`), `NLP-02` (safe explicit `""` deletions in `suggestion_validation.py` & `shared/schemas/python_models.py`), `NLP-03` (`SpellEngine` `(first, last, length)` candidate index & removal of alphabetical `frequency_rank` bias), `NLP-04` (`LocalRuleProvider` multi-space duplicate-word & horizontal-whitespace fixes), `NLP-05` (Gemma `all_suggestions_malformed`, `ai_rejected_suggestion_count`, empty-text & `requestId` parity), and `NLP-06` (`detector_backends.py`, `pipeline_gates.py`, `interval_selection.py`, `scoring.py`).
- Gold evaluation (`86` examples): precision `0.9241 -> 0.9605`, exact match `0.9535 -> 0.9884`, false positives `3 -> 0`; warm mean latency improved `10.0x` (`40.282 ms -> 4.019 ms`), p95 `16.0x` (`196.221 ms -> 12.281 ms`), peak traced memory `62.38 MB -> 58.32 MB`.
- Verified `uv lock --check`, `py_compile`, `266 passed, 1 skipped` (`torch` absent) across targeted NLP/ML/LLM/API suites, `scripts.release_contract_check`, `npm test`, and `npm run build`. See the [Phase 07 report](refactoring/PHASE-07-NLP-ML-LLM-OPTIMIZATION.md).

## Cursor engineering Step 01 (2026-12-14)

- Added Cursor rule adapters, eleven role prompts, and six commands. Canonical guidance stays in `.agents/`. Four frontend skills were added. No Figma skill was added.
- ESLint 9.39.5 and Prettier 3.10.3 are installed. `npm run check` is the transitional gate. Strict lint still has 76 errors, and strict Prettier still has 3 files.
- App-local `@/` aliases resolve in the Vite apps and the extension. `npm test` passed 485 counted Node tests. Production builds and the extension build passed. Full Python pytest was not run.
- `33f19f9` is on `origin/main`. The working tree still removes three accidental negative fixtures, ignores `.test-dist`, and records this verification. That follow-up is not committed. See the [Step 01 report](corrections/STEP-01-CURSOR-ENGINEERING-FOUNDATION.md).
