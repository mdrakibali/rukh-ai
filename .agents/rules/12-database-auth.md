---
trigger: model_decision
description: "Apply when modifying PostgreSQL models, Alembic migrations, SQLite stores, or Supabase JWT auth and ownership checks."
---

# Database, Migrations & Auth Rules

- **Coworker schema & migrations**:
  - All Coworker tables reside in PostgreSQL schema `shuddho_coworker` with `cw_` prefix and `cw_alembic_version` tracking (`services/coworker/models.py`, `services/coworker/migrations/env.py`).
  - Use strictly **additive (expand-migrate-contract)** Alembic migrations so older worker revisions remain compatible during rollout and rollback.
  - Check current Alembic head(s) before adding a migration (note historical dual `0071_*` heads merged by `0072_merge_0071_heads.py`, current head `0073_worker_runtime_identity.py`). Keep SQLite test parity where supported alongside PG17/PG18 compatibility.
- **Writing feedback SQLite store**: `services/feedback/shuddho_feedback/store.py` persists legacy writing preferences/feedback (`?user_id=<profile>`). Never confuse legacy profile IDs with authenticated Coworker accounts.
- **Authentication & ownership**:
  - `services/coworker/auth.py` verifies asymmetric (`RS256`/`ES256`) Supabase JWTs via JWKS (`issuer`, `audience`, `exp`, `iat`, `sub`, `role="authenticated"`, `is_anonymous != true`) and derives `account_id = sha256([issuer, subject])`.
  - Every Coworker record, query, foreign key, storage object, and context reference must enforce owner/workspace isolation. Revalidate resource ownership, revocation, and deletion at execution time; memory and retrieved text never grant permission.
- **Connection & pool safety**: Preserve `SET SESSION search_path TO shuddho_coworker`, `statement_timeout`, `lock_timeout`, and `hide_parameters=True` in `services/coworker/database.py`.
