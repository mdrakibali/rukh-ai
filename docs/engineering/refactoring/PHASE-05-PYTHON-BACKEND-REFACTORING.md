# Phase 05 — Python and FastAPI backend refactoring

**Repository** `mdrakibali/rukh-ai`

**Baseline** `51c0d93dd40ac199d0382d80d67564796dad132f` on local and remote `main`

**Status** Complete within the repository-verified Phase 05 scope. Infrastructure qualification remains open.

The index and untracked inventory were clean at the start. The two unstaged files were the Phase 04 report and engineering progress record. Their repository-verification status was checked against the Phase 04 JUnit, Node, browser and wheel evidence in the session and preserved. External Git updates advanced local and remote `main` through `f77a0a6` to `1a40955634c1810d344211fd3ea1e06cd41084d4` during the work. They include the backend changes and Phase 04 documentation reconciliation. The assistant made no Git mutations. Phase 05 report, progress and engineering path updates remain in the worktree.

## Responsibility and dependency map

| Layer | Before | After |
| --- | --- | --- |
| Writing ASGI and local API | `services/api/shuddho_api/app.py` registered routes and owned environment setup, request and response models, local analysis, canonical check, provider execution, jobs and diagnostics. | The ASGI module retains composition, shared resource initialization, a writing router, route adapters and compatibility bindings. `bootstrap.py`, `http_models.py`, `http_errors.py`, `check_options.py`, `check_service.py`, `local_writing.py` and `health_status.py` own the extracted responsibilities. |
| Writing AI review | The application module mixed provider selection, review results, diagnostics, and the job store and executor. | `review_service.py` owns buffered dispatch and provider-result cache use. `review_jobs.py` owns the existing job store, lock, executor and polling. `review_payload.py`, `review_result.py`, `review_diagnostics.py` and `diagnostic_values.py` own payload assembly, result validation, and diagnostics. Writing still consumes the Phase 04 shared LLM configuration and adapters. |
| Coworker HTTP | `services/coworker/api.py` owned all handlers, mount, authentication dependencies, request limits and preview. | `api.py` composes 25 route modules in the original registration order. `http_dependencies.py` owns account resolution, cohort and worker-token checks. `http_middleware.py` owns the existing exception and lifespan composition. The preview remains a separate router. |
| Coworker services and persistence | Routes called services and repositories from `Container`. A persistence cycle coupled repository primitives and conversation brief lookups. | Routes still call the same services. `persistence_primitives.py` and `conversation_brief_references.py` own the shared repository and caller-session query seams. `action_views.py` owns connection and action projections. Existing repository and task-brief exports preserve compatibility. |
| Schema and execution | `models.py` registered the canonical SQLAlchemy models. Alembic and Temporal read the existing service contracts. | The canonical Base, ORM declarations, Alembic metadata and revision history, workflows and activity definitions remain in place. |
| Runtime wiring | Writing initialized one analysis graph and feedback store. Optional Coworker mounted with its own Container and disposal on shutdown. | Composition preserves the shared instances and public dependency bindings. Coworker disposes the owned engine if construction fails after session factory creation. Provider and feature settings retain their existing ownership and defaults. |

The writing dependency direction is ASGI composition → writing handlers and services → deterministic analysis, SQLite preferences and feedback, and selected provider adapters. Coworker is mounted conditionally, shares no writing-provider implementation internals, and maintains separate tenant-scoped persistence and Temporal execution. The Phase 04 frontend, client, transport and shared Python package boundaries remain in place.

Static import analysis covered 435 modules and 1,020 internal edges before, and 479 modules and 1,168 internal edges afterward across services, shared Python, ML and scripts. The five-module Coworker persistence cycle involving `repository`, `conversation_context`, `conversation_task_briefs`, `memory_repository` and `project_scope` was removed by moving lower-level helpers and the two existing owner-scoped reads. The read queries continue using the caller's session, and PostgreSQL account references still compile with `FOR KEY SHARE`. The separate operational cycle between `scripts.staging_day7_two_day_gate` and `scripts.staging_pa10_scheduled_profile` remains outside the runtime boundary.

### Route ownership

Writing owns 21 app operations plus four framework documentation routes. Its public ASGI import remains `services.api.shuddho_api.app:app`. FastAPI captures the existing response model at registration, while the route resolves the compatibility constructor and injected callables at execution time.

Coworker owns 220 `/api/v1` operations and the separate sandbox preview operation. Its public imports `services.coworker.api:router`, `preview_router` and `mount` remain. The route package groups commerce, transactions, negotiations, goals, automations, notifications, memory, projects, Fly, GitHub, runtime manifests, browser, sandbox and worker routes, workspace, conversations, agent runs, code proposals, connector reads, connections, actions, library, tasks and artifacts. Public paths, aliases, operation IDs, schema and registration order match the baseline.

### Physical size

| File | Before | After |
| --- | ---: | ---: |
| Writing `app.py` | 1,823 | 602 |
| Coworker `api.py` | 2,872 | 78 |
| Coworker `repository.py` | 2,267 | 2,254 |
| `action_repository.py` | 1,498 | 1,474 |
| `agent_repository.py` | 3,114 | 3,114 |
| `automation_repository.py` | 2,531 | 2,531 |
| `transaction_repository.py` | 1,549 | 1,549 |
| `negotiation_repository.py` | 1,170 | 1,170 |
| `memory_repository.py` | 522 | 522 |
| `models.py` | 2,044 | 2,044 |
| `container.py` | 268 | 279 |

The largest extracted Coworker router is 207 lines. `review_jobs.py` is 242 lines, `review_service.py` is 143 lines and `health_status.py` is 206 lines. The 278-line `check_service.py` retains a single cohesive request execution with local and AI diagnostics assembled together. Writing composition remains above the target because it carries stable module-level dependencies and route adapters. Large persistence state machines and model declarations were retained because their PostgreSQL integration gate is unavailable. The 83 mapped classes use the same declarative Base throughout.

## Backend findings

| Finding | Disposition |
| --- | --- |
| BE-01 | Confirmed and fixed. The provider-result cache reuses the thread-safe content cache with a 128-entry LRU bound, request-time configured expiry and detached values. It keeps the existing content and provider/model key and only caches the same completed result statuses. The `llm_cache` alias and mapping-based test seam remain. No latency gain is claimed. |
| BE-02 | Confirmed and fixed. PATCH uses the same 256 KiB cap and 15-second body-read deadline as POST and PUT. The streaming exception applies to the document upload PUT route, which has its own limits. Premature client disconnect returns the existing 400 parsing shape instead of raising before the route. Tests cover capped, delayed, disconnected, and valid-sized unauthenticated requests. |
| BE-03 | Confirmed and fixed. FeedbackStore closes each connection after its transaction context commits or rolls back. The SQLite driver timeout stays at its existing default. |
| BE-04 | Writing and Coworker handler responsibilities were extracted behind their existing ASGI and router contracts. |
| BE-05 | Shared persistence primitives, brief reference reads and action projections were extracted. Existing large repositories and ORM declarations retain their production transaction and registration paths pending PostgreSQL evidence. |
| BE-06 | Retained eager dependency assembly and construction order because provider bindings, callback registration, and worker references share the same object graph. Added deterministic engine disposal on failed construction. |
| BE-07 | Confirmed in the legacy Node gateway. Outside the Python phase scope. |
| BE-08 | The historical progress index refers to this identifier. The backend audit defines BE-01 through BE-07. There is no source finding to implement under BE-08. |

### Contract preservation

The independently generated before and after inventories matched byte for byte for ordered route names, paths, methods and full OpenAPI documents. Counts including framework routes were 25 and 225. PostgreSQL and SQLite table and index DDL matched for all 83 tables. Mapped attributes matched for 83 SQLAlchemy mappers. The Alembic graph still has head `0073_worker_runtime_identity`. No schema or migration change was generated.

Authentication dependencies, owner and cohort checks, approval bindings, idempotency, feature flags, upload and SSE routes, private storage and worker-token and isolation boundaries retain their existing semantics. The sole deliberate HTTP behavior changes concern the body guard and aborted reads. DeepSeek remains the default and Gemma explicit. Writing still initializes with missing optional checkpoints and retains local Bangla fallbacks, span handling, and AI failure diagnostics. Temporal names and workflow code match the baseline. This is source and repository evidence for replay-sensitive compatibility.

## Native execution

| Role | Native thread ID | Contribution |
| --- | --- | --- |
| Architect | `01a26f33-e38b-7a00-b756-e502ee881318` | Writing seams and call-time test compatibility. |
| Codebase auditor | `01a26f33-e370-7dd0-98d2-ccfca7e90fb7` | Route inventory, source metrics and refreshed audit dispositions. |
| Backend engineer | `01a26f34-63f8-7573-8057-3d2f3fff6f6d` | FeedbackStore connection lifecycle and regression tests. The parent retained the existing SQLite timeout. |
| Agent engineer | `01a26f33-e3a3-7352-b2eb-8de52ae7a1c3` | Implemented lower-level persistence and brief reference extractions. Reviewed database locks and replay boundaries. |
| NLP/ML engineer | `01a26f33-e359-7f82-b92a-ff7faf9664b1` | Local fallback, lexicon and offset baseline, with 101 focused passes. |
| Security reviewer | `01a26f34-6457-7041-902b-9cff56c345e4` | Original PATCH guard, authentication, and ownership review. |
| Security follow-up | `01a26f40-2ee5-78b0-bc79-7321572227c3` | Found the overbroad streaming exemption. The parent narrowed it and covered the dynamic path case. |
| Independent code reviewer | `01a26f40-2e4a-7d31-9f0c-ec84a25afca0` | Found the partial-body disconnect regression. The parent restored the 400 response and added an ASGI regression test. |
| Verifier | `01a26f40-2e95-70d3-bbac-78f53911f3d5` | Independently regenerated contract snapshots, built and installed a wheel, and verified 40 installed imports and local API responses. |

## Verification

The comparable Python runs used Python 3.13.5, pytest 8.4.2 and uv 0.13.15 from the existing frozen dependency setups. Node 24.24.0 and npm 11.21.3 used the existing lockfile. The lightweight profile ran the full collection in one process. The Coworker-extra profile ran all test files across eight shards with local fixtures. JUnit XML and full tracebacks and skip reasons were captured outside the repository.

| Check | Baseline | Final |
| --- | --- | --- |
| Full lightweight Python | 6,069 passed, 187 skipped, 6 failed, 6,262 outcomes | 6,077 passed, 190 skipped, 4 failed, 6,271 outcomes. The extra skips are collection skips for the three new Coworker-dependent test modules. |
| Full Python with Coworker extra | 7,904 passed, 201 skipped, 7 failed, 8,112 outcomes | 7,918 passed, 201 skipped, 7 failed, 8,126 outcomes. The seven failure IDs match the extended baseline exactly. |
| Node | Phase 04 recorded 457 passes | 457 passed and all nine workspace builds passed. |
| Focused final contract suite | — | 20 passed, covering route and OpenAPI fingerprints, mapper and DDL fingerprints, PATCH body limits and disconnects, startup cleanup, cache, SQLite connections, architecture guards and Alembic migration graph. |
| Build and smoke | — | Python syntax, frozen lock and dependency sync, release contract, wheel build and installed imports passed. With the deployment lexicon staged beside the wheel, both profiles reached `/health` and local-only Bangla `/api/check`. The Coworker-enabled development profile mounted with an isolated SQLite store and returned 401 for unauthenticated `/api/v1/me`. |
| Git and deployment scope | Phase 04 package boundaries | Python and engineering documentation scope. Lockfiles, frontend workspaces, CI and deployment configurations remain at their baseline contents. |

### Baseline failure identities

| Pytest node ID | Cause |
| --- | --- |
| `tests/test_pilot_admission_verify.py::test_private_member_token_capture_rejects_in_place_mutation[same_size]` | The same-size in-place rewrite intermittently fails to raise the mutation error. Reproduced in the pristine extra profile. |
| `tests/test_pilot_workflow_eval.py::test_snapshot_bytes_match_the_claimed_historical_git_revision` | The required Git object `602f76f73ad845fe3ac4b4cb133fd8a07dbd20a8` is absent. The Git subprocess returns 128. |
| `tests/test_ruke_pilot_eval.py::test_day9_evidence_read_rejects_in_place_change[same_size]` | The same-size rewrite intermittently fails to raise the evidence-read error. |
| `tests/test_staging_day2_archive_attestation.py::test_postgres_dump_hash_rejects_mutation_during_stream[overwrite_same_length]` | The overwrite intermittently fails to raise the archive-attestation error. |
| `tests/test_staging_object_backup.py::test_private_object_blob_rejects_mutation_during_read[same_length]` | The digest check rejects the mutation, while the fixture expects a changed-or-size error. |
| `tests/test_staging_release_evidence.py::test_rollout_manifest_rejects_in_place_mutation_during_single_descriptor_read[equal_length_rewrite]` | The rewrite intermittently fails to raise the manifest mutation error. |
| `tests/test_staging_release_evidence.py::test_rollout_manifest_rejects_in_place_mutation_during_single_descriptor_read[after_eof]` | The rewrite after EOF intermittently fails to raise the manifest mutation error. |

The final lightweight run failed on the pilot token capture, historical snapshot, dump overwrite and equal-length rollout rewrite cases. The pilot token capture passed in the first lightweight baseline, then failed in all three targeted reruns on the unchanged source with the same lightweight environment. It also failed in the fresh extended baseline. No final failure lacks pre-change reproduction. Neither staging evidence implementation nor its assertions changed. A source comparison confirmed that all Python files in the worktree match the final full-suite snapshot.

The new targeted tests reproduced the original unbounded PATCH behavior, missing cache expiry interface and failed-startup engine leak before the fixes. The SQLite lifecycle tests separately reproduced missing closure. The final focused run includes the partial-body disconnect and dynamic suffix cases.

### Blocked infrastructure gates

PostgreSQL-backed repository tests, concurrency certification, PostgreSQL 17/18 qualification and staging backups require isolated PostgreSQL services, binaries, and dedicated test databases. The offline PostgreSQL DDL compile is the available schema check. Temporal server-backed replay requires the isolated Temporal test server. Docker/AppArmor tests require a qualified host and parser. Optional ML checkpoints and production provider credentials were outside this run. The existing GitHub governance and live staging gates remain open.


## Phase 06 readiness

Phase 06 can use the stable public API schemas and Phase 04 frontend boundaries as its baseline. Its frontend changes remain outside this phase. The listed PostgreSQL, Temporal, isolation and staging gates remain open for the backend changes that depend on them.

The Phase 06 baseline confirmed this report and the Phase 05 progress update on local and remote `main` at `61e98b5`, immediately after the source snapshot `1a40955`. The saved final lightweight JUnit output and eight Coworker logs reproduce the published Phase 05 counts. The fresh frontend-phase comparison is recorded in the [Phase 06 report](PHASE-06-FRONTEND-REFACTORING.md).
