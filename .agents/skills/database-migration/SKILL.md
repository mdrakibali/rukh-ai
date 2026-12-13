---
name: database-migration
description: Author, review, and validate additive SQLAlchemy models and Alembic migrations in `services/coworker/migrations/`. Use when modifying `cw_*` PostgreSQL tables, indexes, constraints, or schema compatibility; do not use for general FastAPI routes (`python-fastapi`) or SQLite feedback store queries without schema changes.
---

# Database Migration Engineering

## When to use / When not to use

- **Use** when adding or altering SQLAlchemy models (`services/coworker/models.py`), writing Alembic revisions (`services/coworker/migrations/versions/*.py`), or verifying PostgreSQL 17/18 + SQLite compatibility.
- **Do not use** for non-schema repository refactors (`safe-refactoring`) or destructive table/column drops without a verified expand-migrate-contract rollout.

## Required context and rules

- Read `.agents/rules/12-database-auth.md`, `.agents/rules/11-agent-temporal.md`, and `infra/README.md`.

## Workflow

1. **Inspect current heads & models**: List `services/coworker/migrations/versions/` and inspect the latest revision(s) (`0073_worker_runtime_identity.py`; note historical merge `0072_merge_0071_heads.py`) to guarantee a single linear chain or explicit merge.
2. **Design additive (expand-first) changes**:
   - Keep schema `shuddho_coworker` and `cw_` table naming (`cw_alembic_version`).
   - Add nullable columns/tables/constraints compatibly so older running API/worker code continues working during deploy and rollback.
   - Include `owner_id` foreign keys and composite ownership constraints (`uq_*_id_owner`) on owned records.
3. **Implement clean up/downgrade & SQLite parity**: Ensure `upgrade()` and `downgrade()` match PostgreSQL and SQLite test dialects (`services/coworker/database.py`), preserving `pg_advisory_xact_lock` in `env.py`.
4. **Verify migration alignment & dual-major safety**: Run `services.coworker.migrate --check` or migration tests, checking `test_day2_dual_0071_postgres.py` / `test_coworker_postgres.py` / SQLite schema tests.

## Verification

- `uv run --frozen --group dev --extra coworker pytest tests/test_staging_migration_alignment.py tests/test_runtime_build_fingerprint.py -q -rs`
- When PostgreSQL 17/18 (`SHUDDHO_TEST_POSTGRES_URL`) is available, run `tests/test_coworker_postgres.py` and `tests/test_day2_dual_0071_postgres.py` without skips.

## Failure and blocker handling

- If no live PostgreSQL 17/18 instance is available locally, run SQLite-backed model/migration validation and report PostgreSQL dialect/index verification as pending CI (`postgres-18-qualification`).

## Output / handoff format

State revision ID, parent revision(s), additive/rollback compatibility analysis, ownership FK coverage, and exact migration verification commands/outcomes.
