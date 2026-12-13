---
name: agent-temporal
description: Engineer, debug, or review Coworker Temporal workflows, Runtime v3 planners, automations, isolated browser/sandbox workers, and idempotent external transactions. Use for `services/coworker/` runtime/workflow/action/sandbox/browser code; do not use for Alembic-only schema changes (`database-migration`) or writing-only endpoints (`python-fastapi`).
---

# Agent Runtime, Temporal & Transaction Engineering

## When to use / When not to use

- **Use** when modifying `workflow.py`, `worker.py`, `agent_runtime.py`, `agent_router.py`, `agent_tools.py`, `automation_scheduler.py`, `actions.py`, `transaction_*.py`, `browser.py`, `sandbox.py`, or isolated worker scripts.
- **Do not use** for pure writing-editor endpoints (`python-fastapi`) or standalone roadmap process checklists (consult `shuddho-engineering` for Coworker roadmap task selection/checkpointing).

## Required context and rules

- Read `.agents/rules/11-agent-temporal.md`, `.agents/rules/12-database-auth.md`, `.agents/rules/13-security.md`, and `docs/PERSONAL_AGENT_ARCHITECTURE.md`.

## Workflow

1. **Preserve replay & version safety**: Inspect `services/coworker/workflow.py`, `task_workflow_versions.py`, and `tests/test_temporal_history_replay.py`. Never change existing workflow history semantics in-place; version incompatible workflows and keep I/O inside activities.
2. **Enforce ownership & budgets**: Verify `Principal` / `owner_id` scoping, resource revocation rechecks at use, typed tool schemas, parent/child budget reservation, and cancellation fences (`C-01` finality).
3. **Protect action & transaction invariants**: Bind `ExternalAction` claims to immutable preview/terms/source hashes; keep identical replays idempotent, reject changed bindings, and route lost responses to `outcome_unknown` reconciliation rather than blind retries.
4. **Verify worker isolation & default-off flags**: Confirm sandbox/browser workers hold no production secrets/host mounts, generated code/skills remain inert until human review, and flags in `config.py` + `scripts/release_contract.py` default off.
5. **Run replay, chaos & release-contract checks**: Run focused tests plus `scripts.release_contract_check`.

## Verification

- `uv run --frozen --group ci-runtime-imports python -m scripts.release_contract_check`
- `uv run --frozen --group dev --extra coworker pytest tests/test_temporal_history_replay.py tests/test_transaction_chaos_qualification.py -q -rs` (plus touched workflow/browser/sandbox tests; note Postgres/Temporal service availability).

## Failure and blocker handling

- If PostgreSQL, Temporal test server, Docker/AppArmor, or provider credentials are unavailable locally, run unit/SQLite/contract tests and state skipped infrastructure-dependent checks explicitly.

## Output / handoff format

Report replay compatibility, ownership/approval/budget invariants verified, feature-flag posture, exact test counts (including skips/blockers), and rollback notes.
