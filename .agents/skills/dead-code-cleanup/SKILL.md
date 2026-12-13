---
name: dead-code-cleanup
description: Identify and safely remove genuinely unused files, symbols, routes, scripts, or dependencies with multi-surface proof. Use during Phase 03 cleanup or post-refactor pruning; do not use to delete legacy CI-tested surfaces or unverified files from a single grep check.
---

# Dead Code Cleanup

## When to use / When not to use

- **Use** when auditing suspected dead code or removing confirmed obsolete helpers, unused exports, or stale artifacts in an authorized cleanup slice.
- **Do not use** on active or CI-tested legacy surfaces (`apps/web`, `apps/api`, `llm_gemma.py`), Alembic migrations, or feature-flagged Coworker modules merely because flags default to `false`.

## Required context and rules

- Read `.agents/rules/01-architecture.md`, `.agents/rules/15-refactoring-cleanup.md`, and `docs/engineering/REFACTORING_POLICY.md`.

## Mandatory evidence checklist (must check ALL before proposing deletion)

1. **Static imports**: `rg` symbol/module imports across `apps/`, `packages/`, `services/`, `shared/`, `ml/`, `scripts/`, `tests/`.
2. **Dynamic imports & reflection**: `importlib`, `getattr`, lazy function imports inside `app.py`/`llm_provider.py`, Vite/Next dynamic imports, `esbuild` test runners (`apps/web-editor/test/run-tests.mjs`).
3. **Route registries & rewrites**: FastAPI `@app.*` / `@router.*` routes, `apps/web-editor/src/appRoutes.mjs`, `apps/coworker/src/navigation.mjs`, `vercel.json`.
4. **Package exports & workspaces**: `package.json` workspaces/scripts/exports, `pyproject.toml` `[tool.setuptools.packages.find]` & extras (`ml`, `coworker`), `uv.lock`.
5. **Scripts & CLI entrypoints**: `scripts/*.py` / `scripts/*.mjs`, `python -m scripts.*` calls.
6. **Configuration & feature flags**: `.env.example`, `.env.coworker.example`, `services/coworker/config.py`, `scripts/release_contract.py` (disabled-by-default is NOT dead!).
7. **Database & workflows**: `services/coworker/migrations/versions/*.py`, Temporal workflow/activity names (`workflow.py`, `worker.py`, `task_workflow_versions.py`).
8. **CI & deployment**: `.github/workflows/*.yml`, `Dockerfile*`, `infra/*`.
9. **Tests & fixtures**: `tests/*.py`, `shared/fixtures/*`, `apps/*/test/*`.

## Workflow

1. Gather negative evidence across all 9 surfaces above and classify each candidate as `CONFIRMED_DEAD`, `ACTIVE_FLAG_GATED`, `LEGACY_CI_REQUIRED`, or `UNCERTAIN`.
2. Present `CONFIRMED_DEAD` candidates with proof logs before deletion (or delete only within an authorized Phase 03+ slice).
3. Remove confirmed dead code incrementally and immediately run full affected test/build suites.

## Verification

- All workspace builds, Python tests, `scripts.release_contract_check`, and affected CI commands pass with zero regressions after removal.

## Failure and blocker handling

- If a target appears referenced only in dynamic strings, historical docs, or external deployment configs (Render/Vercel), classify it `UNCERTAIN` and keep it until confirmed with the owner.

## Output / handoff format

Return a table per candidate (`Candidate | Evidence Checked (1-9) | Disposition | Risk | Post-Removal Checks`).
