# 07 — Python & FastAPI Backend Audit

**Scope:** `services/api/shuddho_api/`, `services/feedback/`, `services/coworker/{api.py,models.py,database.py,container.py,*_repository.py}`, and legacy `apps/api/src/`.  
**Verified positive controls:** `services/api/shuddho_api/` and `services/feedback/` contain zero top-level imports of `torch`, `sentencepiece`, `sqlalchemy`, or `temporalio`; `services/coworker/database.py` enforces `hide_parameters=True`, `pool_pre_ping=True`, `search_path=shuddho_coworker`, `statement_timeout='15s'`, and `lock_timeout='5s'`.

---

## Material Findings

### `BE-01`: Unbounded, Unlocked Global `llm_provider_cache` in `app.py`
- **Location:** `services/api/shuddho_api/app.py:360, 1361-1370` (`llm_provider_cache`, `_run_ai_check`)
- **Problem:** Unlike `ContentHashCache` (`analyze_cache`, `rewrite_cache`, `tone_cache` at lines 355–357), `llm_provider_cache` is a plain `dict[str, dict]` with no `max_entries`, no expired-entry eviction, and no lock protecting concurrent FastAPI threadpool / `llm_executor` access. (Confirmed by `code-reviewer`.)
- **Severity & confidence:** High | High
- **Affected deps:** `services/api/shuddho_api/app.py` (`llm_cache` alias, `tests/test_api_app.py`)
- **Recommended action:** Replace with `ContentHashCache` (or bounded LRU+TTL protected by `llm_jobs_lock`), keeping the `llm_cache` alias.
- **Expected benefit:** Prevents unbounded memory growth and concurrent dict mutation races.
- **Regression risk:** Low.
- **Required verification:** `uv run --frozen --group ci-runtime-imports pytest tests/test_api_app.py -q -rs`.
- **Target phase:** Phase 03 / Phase 05

### `BE-02`: `PATCH` Requests on `/api/v1/*` Bypass 256 KB Body-Size Limit & 15s Timeout Middleware
- **Location:** `services/coworker/api.py:2836-2846` (`mount` -> `private_responses`); 5 `@router.patch` routes at `api.py:557, 751, 848, 1037, 1900`
- **Problem:** Middleware checks `request.method in {"POST", "PUT"}` and omits `"PATCH"`, leaving 5 mutating Coworker endpoints unguarded against oversized payloads or slowloris streams. (Confirmed by `code-reviewer`.)
- **Severity & confidence:** High | High
- **Affected deps:** `services/coworker/api.py`
- **Recommended action:** Include `"PATCH"` in the guarded method set `{"POST", "PUT", "PATCH"}`.
- **Expected benefit:** Consistent body-size and read-timeout enforcement across all mutating endpoints.
- **Regression risk:** Low.
- **Required verification:** `uv run --frozen --group dev --extra coworker pytest tests/test_coworker.py tests/test_automations.py -q -rs`.
- **Target phase:** Phase 05 (or early security/hardening slice)

### `BE-03`: Unclosed `sqlite3.connect()` Connections in `FeedbackStore`
- **Location:** `services/feedback/shuddho_feedback/store.py:68, 140` (`_initialize`, `load_editor_preferences`, and all `with sqlite3.connect(...)` blocks)
- **Problem:** Python's `with sqlite3.connect(...)` commits/rolls back transactions but does **not** close the connection; no `timeout` is set either.
- **Severity & confidence:** Medium | High
- **Affected deps:** `services/feedback/shuddho_feedback/store.py`, `services/api/shuddho_api/app.py:342`
- **Recommended action:** Extract a `@contextmanager` `_connect()` using `contextlib.closing(sqlite3.connect(..., timeout=10.0))`.
- **Expected benefit:** Deterministic FD cleanup and fewer lock errors under concurrency.
- **Regression risk:** Low.
- **Required verification:** `uv run --frozen --group ci-runtime-imports pytest tests/test_feedback_store.py tests/test_api_app.py -q -rs`.
- **Target phase:** Phase 05

### `BE-04`: Monolithic HTTP Entrypoints (`coworker/api.py` 2,872L & `shuddho_api/app.py` 1,823L)
- **Location:** `services/coworker/api.py:1-2872`, `services/api/shuddho_api/app.py:1-1823`
- **Problem:** Both files embed routing, Pydantic schemas, middleware, business orchestration, LLM job queues, and import-time singleton initialization.
- **Severity & confidence:** High | High
- **Affected deps:** All FastAPI routes, `Container`, `tests/test_api_app.py`, `tests/test_coworker*.py`
- **Recommended action:** Split `app.py` into `llm_jobs.py`, `check_orchestrator.py`, `health.py`, and thin `routers/`; split `coworker/api.py` into domain routers under `services/coworker/api/` while keeping `app.py:app` and `coworker.api:router` exports backward-compatible.
- **Expected benefit:** Thin HTTP handlers, isolated unit testing, reduced merge conflicts.
- **Regression risk:** Medium.
- **Required verification:** Full `ci-runtime-imports` + `--extra coworker` pytest suites + `scripts.release_contract_check`.
- **Target phase:** Phase 05

### `BE-05`: Oversized Coworker Repositories & Monolithic `models.py` (84 ORM Classes, 2,044L)
- **Location:** `services/coworker/agent_repository.py` (3,114L), `automation_repository.py` (2,531L), `repository.py` (2,267L), `models.py` (2,044L), `transaction_repository.py` (1,549L), `action_repository.py` (1,498L)
- **Problem:** Repositories mix validation, state-machine transitions, serialization, and SQLAlchemy queries.
- **Severity & confidence:** Medium | High
- **Affected deps:** `services/coworker/container.py`, `migrations/env.py`, Temporal activities
- **Recommended action:** Decompose `models.py` into `models/` package re-exporting `Base` & all 84 models (preserving Alembic `target_metadata`), and split large repositories by domain sub-responsibilities.
- **Expected benefit:** Cohesive <250-line persistence modules.
- **Regression risk:** Medium (must preserve `Container` attributes and Alembic `Base.metadata`).
- **Required verification:** `test_coworker_migration_graph.py`, `test_coworker_postgres.py`, `test_automations.py`, `test_agent_code_proposals.py`.
- **Target phase:** Phase 05

### `BE-06`: Eager Instantiation of ~30 Services in `Container.__post_init__`
- **Location:** `services/coworker/container.py:88-268`
- **Problem:** Constructs every repository/service unconditionally at startup even when feature flags are `false`, and hides `ActionRepository` as a local variable.
- **Severity & confidence:** Low | High
- **Affected deps:** `services/coworker/container.py`, `api.py`, `worker.py`
- **Recommended action:** Preserve `Container` public attributes while moving optional/flag-gated subsystems to lazy/factory initialization.
- **Expected benefit:** Faster test/startup wiring.
- **Regression risk:** Low.
- **Required verification:** `test_coworker_services.py`.
- **Target phase:** Phase 05

### `BE-07`: Legacy `apps/api/src/app.ts` Wildcard `*.vercel.app` Non-Prod CORS & Un-Timed `/feedback` Fetch
- **Location:** `apps/api/src/app.ts:39, 118-122`
- **Problem:** Legacy Node gateway allows any `*.vercel.app` in non-prod and calls `fetch(.../feedback)` without an abort timeout.
- **Severity & confidence:** Low | High (legacy surface)
- **Affected deps:** `apps/api/src/app.ts`
- **Recommended action:** Align preview regex with `shuddho_api/app.py` and add `AbortSignal.timeout(...)`.
- **Expected benefit:** Consistent CORS and bounded upstream wait.
- **Regression risk:** Low.
- **Required verification:** `npm test` (including `apps/api/test/check-api.test.mjs`).
- **Target phase:** Phase 04
