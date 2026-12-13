---
name: python-fastapi
description: Implement, debug, or refactor Rukh AI Python services and FastAPI endpoints (`services/api` and `services/coworker/routes/`). Use for backend route handlers, Pydantic schemas, dependency wiring, and lightweight-profile compliance; do not use for Temporal workflow determinism (use agent-temporal) or Alembic schema edits (use database-migration).
---

# Python & FastAPI Engineering

## When to use / When not to use

- **Use** when modifying `services/api/shuddho_api/*`, FastAPI route handlers in `services/coworker/routes/`, request/response Pydantic models in `shared/schemas/python_models.py` or `services/coworker/*_schemas.py`, or backend configuration/CORS/health endpoints.
- **Do not use** for pure Bangla NLP algorithm tuning (`nlp-ml-engineering`), Temporal workflow changes (`agent-temporal`), or React frontend work (`react-vite`).

## Required context and rules

- Read `.agents/rules/04-python.md`, `.agents/rules/05-fastapi.md`, `.agents/rules/13-security.md`, and `.agents/rules/14-testing.md`.

## Workflow

1. **Inspect contract & caller**: Read the existing FastAPI route, Pydantic request/response models, `packages/writing-editor/src/lib/api.ts` (or `packages/coworker-client/src/client.ts`), and `tests/test_api_app.py`.
2. **Preserve thin handlers**: Place business rules in service/repository modules (`Container` dependencies for coworker; `AnalysisPipeline` / `llm_provider` for writing) and keep routes strictly for validation, auth (`require_principal` for `/api/v1`), and status mapping.
3. **Guard lightweight profile**: Verify no top-level imports pull `torch`, `sentencepiece`, or optional `coworker` wheels into `services/api` when `SHUDDHO_COWORKER_ENABLED=false`.
4. **Verify failure paths**: Ensure `/api/check` returns complete diagnostics and warnings on AI timeout/failure without masking errors or dropping local suggestions; ensure `/health` remains fast liveness-only.
5. **Run checks**: Execute `py_compile` and targeted `pytest` suites under `uv run --frozen --group ci-runtime-imports`.

## Verification

- `uv run --frozen --group ci-runtime-imports python -m py_compile <modified_files>`
- `uv run --frozen --group ci-runtime-imports pytest tests/test_api_app.py tests/test_frontend_backend_only.py -q -rs` (plus touched test modules).

## Failure and blocker handling

- If a route change breaks `test_ci_runtime_dependency_contract.py` or requires `coworker` extras, keep the import conditional/lazy or update the documented dependency group only with explicit authorization.

## Output / handoff format

Report modified endpoints/modules, schema/contract compatibility notes, lightweight-import check result, and exact `pytest` output.
