# 09 — Agent Runtime, Temporal & Isolated Execution Audit

**Scope:** `services/coworker/` (`agent_runtime.py`, `agent_router.py`, `agent_planner.py`, `agent_planning_model.py`, `agent_tools.py`, `workflow.py`, `worker.py`, `automation_scheduler.py`, `browser.py`, `sandbox.py`, `actions.py`, `fly_code.py`, `fly_workspace.py`, `provider_capacity.py`) and `scripts/{browser_worker*,sandbox_*}.*`.

**Verified strengths:** Temporal workflows (`shuddho_agent_run_v3`, `shuddho_automation_occurrence_v1`, `shuddho_approved_action_v1`) store only IDs/status in history and isolate I/O in activities; `provider_capacity.py` uses `pg_advisory_xact_lock` for replica-safe budget leases; `ActionService` routes uncertain outcomes to `outcome_unknown` reconciliation; `automation_scheduler.py` uses Temporal Schedules as single timing authority.

---

## Material Findings

### `AGT-01`: Rolled-Back DB State Mutations on `CoworkerError` & 5-Domain `BrowserRepository` (2,237L)
- **Location:** `services/coworker/browser.py:1086-1094` (`request_takeover`), `1938-1958` (`complete_command`) inside `with self.sessions.begin() as db:` (`:1079`, `:1921`)
- **Problem:** Both paths mutate row state (`expired`/`cancelled`, secret/frame scrubbing) and immediately `raise CoworkerError(...)` inside `sessions.begin()`, rolling back the mutations (confirmed by `code-reviewer`; contrast `:1896-1914` which commits first). `BrowserRepository` also combines 5 distinct domains in 2,237 lines.
- **Severity & confidence:** High | High
- **Affected deps:** `services/coworker/api.py`, `scripts/browser_worker.mjs`, `agent_runtime.py`
- **Recommended action:** Commit terminalization/scrubbing before raising `CoworkerError`, and split `browser.py` into `browser_policy.py`, `browser_vault.py`, `browser_takeover.py`, and `browser_worker_plane.py`.
- **Expected benefit:** Prevents stale `running` commands and un-scrubbed takeover frames/secrets after expiry races.
- **Regression risk:** Medium.
- **Required verification:** `uv run --frozen --group dev --extra coworker pytest tests/test_browser_broker.py tests/test_agent_browser_tool.py tests/test_coworker_postgres.py -q -rs`.
- **Target phase:** Phase 05 / Phase 08

### `AGT-02`: Reverse Dependency `services -> scripts` & 5-Domain `SandboxRepository` (2,047L)
- **Location:** `services/coworker/sandbox.py:15-18` (`from scripts.fly_stdio_profile import ...`), `198-2047`
- **Problem:** Production `services/coworker/sandbox.py` imports from `scripts/` (which `pyproject.toml` excludes from wheel packaging) and combines admission, worker leases, reviewed code proposals, Fly `stdio` tests, and HTML previews in 2,047 lines.
- **Severity & confidence:** High | High
- **Affected deps:** `fly_repository_tests.py`, `container.py`, `scripts/sandbox_worker.py`, `scripts/fly_stdio_profile.py`
- **Recommended action:** Move `fly_stdio_profile` contract into `shared/` or `services/coworker/` and split `sandbox.py` into `sandbox_worker_plane.py`, `sandbox_repository_tests.py`, `sandbox_code_proposals.py`, and `sandbox_previews.py`.
- **Expected benefit:** Clean packaging boundary and modular sandbox control plane.
- **Regression risk:** Medium.
- **Required verification:** `tests/test_sandbox_control_plane.py`, `tests/test_sandbox_admission_locking.py`, `tests/test_fly_repository_execution.py`, `tests/test_fly_repository_worker.py`.
- **Target phase:** Phase 04 & Phase 08

### `AGT-03`: Sync DB I/O on `asyncio` Event Loop in `AgentRuntime` & Orphaned Sandbox Session on Link Error
- **Location:** `services/coworker/agent_runtime.py:189-309` (`decide_v3`), `311-711` (`execute_step`), `551-553` (`link_invocation_resource`)
- **Problem:** `decide_v3` and `execute_step` are `async def` Temporal activity handlers calling synchronous SQLAlchemy/S3 methods directly without `asyncio.to_thread`, risking event-loop starvation and 15s `heartbeat_timeout` expirations under load. Also, in `spec.kind == "sandbox"` (`:546-553`), failing `link_invocation_resource` leaves the newly created `sandbox_session` active (unlike `browser_read` at `:416-424` which cancels it).
- **Severity & confidence:** High | High
- **Affected deps:** `services/coworker/worker.py`, `agent_repository.py`, `sandbox.py`
- **Recommended action:** Offload sync repo/storage calls via `asyncio.to_thread`, cancel the sandbox session on `link_invocation_resource` failure, and extract per-tool step executors.
- **Expected benefit:** Prevents Temporal heartbeat timeouts and leaked sandbox slots.
- **Regression risk:** Low–Medium.
- **Required verification:** `tests/test_coworker_temporal.py`, `tests/test_temporal_history_replay.py`, `tests/test_agent_v3_decision_recovery.py`, `tests/test_agent_v3_terminal_finality.py`.
- **Target phase:** Phase 08

### `AGT-04`: `AgentWorkflowV3` Coordinator `cycles` Counts `wait`/`awaiting_approval` & Unreachable Steering Fallback
- **Location:** `services/coworker/workflow.py:24-58` (`AgentWorkflowV3.run`), `services/coworker/agent_runtime.py:282-309` (`decide_v3`)
- **Problem:** `workflow.py:25` increments `cycles += 1` before `wait` (`:50-52`) and `awaiting_approval` (`:53-55`) `continue` branches, exhausting `MAX_AGENT_V3_COORDINATOR_CYCLES = 16` in ~80s of approval polling. In `agent_runtime.py:282-309`, `retry_for_steering` recurses while `_steering_retry >= 2` raises, making line `309` (`return {"decision": "wait", "wait_seconds": 1}`) unreachable. (Confirmed by `code-reviewer`.)
- **Severity & confidence:** Medium | High
- **Affected deps:** `services/coworker/workflow.py`, `agent_runtime.py`, `tests/test_temporal_history_replay.py`
- **Recommended action:** Return `{"decision": "wait", "wait_seconds": 1}` when `_steering_retry >= 2`, and separate bounded wait/approval polling from planner decision cycles (preserving Temporal replay compatibility via workflow versioning if control flow changes).
- **Expected benefit:** Eliminates premature `agent_loop_limit` failures during human approval waits.
- **Regression risk:** Medium (Temporal replay sensitivity).
- **Required verification:** `tests/test_temporal_history_replay.py`, `tests/test_agent_v3_decision_recovery.py`.
- **Target phase:** Phase 08

### `AGT-05`: Unhandled Non-`ConnectorFailure` Exception in `ActionService.reconcile`
- **Location:** `services/coworker/actions.py:497-513` (`ActionService.reconcile`)
- **Problem:** `reconcile` catches only `(ConnectorFailure, CoworkerError)` (`:498`); unexpected adapter exceptions leave the action stuck in `executing` instead of settling to `outcome_unknown`.
- **Severity & confidence:** Medium | High
- **Affected deps:** `action_repository.py`, `api.py` (`reconcile_owned`)
- **Recommended action:** Catch `Exception` around `adapter.reconcile(action, token)` and settle to `outcome_unknown` with sanitized error metadata.
- **Expected benefit:** Prevents stuck `executing` actions on unexpected transport/JSON errors.
- **Regression risk:** Low.
- **Required verification:** `tests/test_transaction_reconciliation.py`, `tests/test_transaction_reconciliation_boundary.py`, `tests/test_coworker_actions.py`.
- **Target phase:** Phase 08

### `AGT-06`: Oversized `fly_code.py` (870L) and `agent_router.py` (731L)
- **Location:** `services/coworker/fly_code.py:39-870`, `services/coworker/agent_router.py:1-731`
- **Problem:** `fly_code.py` mixes patch generation, snapshot storage, review hashing, and export; `agent_router.py` mixes 300+ lines of keyword tables with URL extraction and goal qualification.
- **Severity & confidence:** Low–Medium | High
- **Affected deps:** `api.py`, `fly_repository_tests.py`, `test_core_agent_router.py`, `test_fly_repository_coding.py`
- **Recommended action:** Extract snapshot/storage helpers to `fly_workspace.py` and separate phrase tables from `agent_router.py` logic.
- **Expected benefit:** Smaller, clearer modules.
- **Regression risk:** Low.
- **Required verification:** `test_core_agent_router.py`, `test_fly_repository_coding.py`.
- **Target phase:** Phase 08
