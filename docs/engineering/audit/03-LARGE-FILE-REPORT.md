# 03 — Large-File & Code-Quality Audit

Scanned all handwritten source files (`.py`, `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.css`, `.scss`, `.html`, `.sh`, `.sql`) across `apps/`, `packages/`, `services/`, `shared/`, `ml/`, and `scripts/` (excluding `node_modules/`, `.venv/`, `dist/`, `.next/`, `migrations/versions/`, `fixtures/`, lockfiles, and tests).

**Total handwritten files >250 lines: 214** (`>2000`: 11 | `1001–2000`: 18 | `501–1000`: 68 | `251–500`: 117).

---

## 1. Size Distribution Summary

| Bucket | Count | Notable Hotspots |
| --- | --- | --- |
| **>2000 lines** | 11 | `scripts/cohort_release_ledger.py` (7,740), `services/coworker/agent_repository.py` (3,114), `api.py` (2,872), `automation_repository.py` (2,531), `apps/web-editor/src/App.tsx` (2,381), `scripts/ruke_pilot_eval.py` (2,273), `services/coworker/repository.py` (2,267), `browser.py` (2,237), `scripts/cohort_recovery_verification.py` (2,124), `sandbox.py` (2,047), `models.py` (2,044) |
| **1001–2000 lines** | 18 | `services/api/shuddho_api/app.py` (1,823), `apps/web-editor/src/coworker/client.ts` (1,570), `services/coworker/transaction_repository.py` (1,549), `scripts/core_agent_observability.py` (1,547), `scripts/cohort_scale_activation.py` (1,530), `services/coworker/action_repository.py` (1,498), `apps/editor/src/styles.css` (1,469), `services/coworker/connector_reads.py` (1,405), `apps/coworker/src/styles.css` (1,235), `services/coworker/negotiation_repository.py` (1,170), `FlyWorkspace.tsx` (1,124), `ConversationWorkspace.tsx` (1,093), `github_app.py` (1,076), `apps/editor/src/App.tsx` (1,053), + 4 staging/release scripts |
| **501–1000 lines** | 68 | 5 app files (`overlay.ts` 987, `api.ts` 954, `localAnalysis.ts` 815, `styles.css` 775, `AutomationWorkspace.tsx` 624), 25 `services/` files (`config.py` 936, `fly_code.py` 870, `detector.py` 803, `agent_runtime.py` 732, `agent_router.py` 731, `candidate_generator.py` 684, `store.py` 557, etc.), 1 `shared/` (`python_models.py` 712), 3 `ml/` (`infer.py` 547, `train.py` 538, `ranking/pipeline.py` 508), 34 `scripts/` |
| **251–500 lines** | 117 | 18 app files, 29 `services/` + `shared/` + `ml/` files, 70 `scripts/` (including 9 near-identical `action_*_activation.py` / `staging_live_*` CLIs) |

*(Excluded separately: `services/coworker/migrations/versions/*`, `shared/fixtures/*`, lockfiles, and 14 test suites >250 lines.)*

---

## 2. Prioritized File Analysis & Cohesive Extraction Seams

| File | LOC | Responsibilities | Callers / Tests | Proposed Cohesive Seams (Non-Mechanical) |
| --- | --- | --- | --- | --- |
| `services/coworker/agent_repository.py` | 3,114 | Browser session settlement, code proposals/reviews, runs/expiry, planner capacity leases, dependency graph state, action proposal dismissal | `Container.agent`, `api.py`, `conversation_dispatch.py`, Temporal activities; `test_agent_*.py` | `AgentCodeProposalRepository`, `AgentPlanRepository`, `AgentCapacityRepository`, `AgentRunRepository` |
| `services/coworker/api.py` | 2,872 | All `/api/v1/*` routes, `preview_router`, auth deps, `mount()`, size/timeout middleware, error handlers | Mounted by `app.py:328`; `test_coworker*.py` | Domain `APIRouter` modules under `services/coworker/api/` re-included in `mount()` |
| `services/coworker/automation_repository.py` | 2,531 | Notification prefs, profile validators (reminder/briefing/meeting/email/deadline/proactive), CRUD, revisions, pause/resume | `Container.automations`, `api.py`; `test_automations.py` | `automation_profiles.py`, `automation_schedules.py`, slim `AutomationRepository` |
| `apps/web-editor/src/App.tsx` | 2,381 | 25+ states, 15+ refs, analysis queue/abort, preferences, health/LLM diagnostics, inline popover, settings modal, suggestion cards | `WorkspaceShell.tsx`, `apps/editor/src/App.tsx`; `App.test.tsx` | `useAnalysisQueue`, `useBackendHealth`, `EditorCanvas` (via `ref`), `SuggestionsPanel`, `SettingsModal`, `DiagnosticsPanel` |
| `services/coworker/repository.py` | 2,267 | Accounts, workspaces, documents/versions, tasks/steps/events, outbox, artifacts, retention/usage, skill registry | `Container.repository`, `api.py`, `workflow.py`, `activities.py`; `test_coworker*.py` | `AccountRepository`, `DocumentRepository`, `TaskRepository`, `SkillRegistryRepository` |
| `services/coworker/browser.py` | 2,237 | SSRF/DNS checks, `TokenVault` sealing, session/command lifecycle, human takeover/frames, worker claim/complete | `Container.browser`, `agent_runtime.py`, `api.py`; `test_browser_broker.py`, `test_agent_browser_tool.py` | `browser_policy.py`, `browser_vault.py`, `browser_takeover.py`, `browser_worker_plane.py` |
| `services/coworker/sandbox.py` | 2,047 | Session admission/expiry, worker claim/complete, reviewed code proposal dispatch, Fly `stdio` tests, HTML preview tokens | `Container.sandbox`, `fly_repository_tests.py`, `api.py`; `test_sandbox_*.py` | `sandbox_worker_plane.py`, `sandbox_repository_tests.py`, `sandbox_code_proposals.py`, `sandbox_previews.py` |
| `services/coworker/models.py` | 2,044 | 84 SQLAlchemy `DeclarativeBase` ORM classes (`cw_*`) | All repositories, `migrations/env.py`; `test_coworker_migration_graph.py` | `services/coworker/models/{core,actions,agent,transactions,automations}.py` + `__init__.py` |
| `services/api/shuddho_api/app.py` | 1,823 | `.env` loader, CORS, FastAPI `app`, Coworker mount, singletons, 16+ routes, `/api/check`, LLM job executor/cache/breaker, health | ASGI `app`, `apps/web-editor`, `apps/api`; `test_api_app.py` | `llm_jobs.py`, `check_orchestrator.py`, `health.py`, `routers/{check,preferences,rewrite_tone}.py` |
| `apps/editor/src/App.tsx` | 1,053 | 20+ states, document library, upload/save, Coworker handoff, auth/origin handling, wraps `WritingAssistant` | `WorkspaceShell.tsx`, `apps/editor/src/main.tsx`; `editor-roundtrip.test.mjs` | `useEditorLibrary`, `EditorLibrarySidebar`, shared `@rukh/coworker-client` handoff |
