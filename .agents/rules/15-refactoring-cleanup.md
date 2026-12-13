---
trigger: model_decision
description: "Apply when planning or executing code refactoring, modularization, or dead-code removal."
---

# Refactoring & Dead-Code Cleanup Rules

- **Refactor in bounded slices**: Never combine structural decomposition with speculative feature changes or API contract rewrites in the same slice.
- **Target high-complexity hotspots incrementally**: Major legacy files (`services/api/shuddho_api/app.py`, `packages/writing-editor/src/WritingAssistant.tsx`, `packages/coworker-client/src/client.ts`, `services/coworker/models.py`, `services/coworker/*_repository.py`) exceed the 250-line target; decompose only when scheduled in an authorized phase/slice and preserve every external route, schema, and behavior.
- **Preserve replay & rollback safety**: Keep Temporal workflow names/signatures, `cw_*` Alembic history, `ExternalAction` claim invariants, and feature-flag contracts intact across refactors.
- **Evidence-based dead-code removal**: Never delete a file, symbol, route, script, or package solely because a single grep returns zero hits. Verify across:
  1. Static & dynamic imports (`importlib`, Vite/Rollup entries)
  2. FastAPI routers, `apps/web-editor/src/appRoutes.mjs`, and Vercel rewrites
  3. `package.json` workspaces/scripts/exports and `pyproject.toml` extras
  4. Alembic migrations, Temporal activity/workflow registries, and `scripts/release_contract.py`
  5. `.github/workflows/*.yml`, `Dockerfile*`, `infra/*`, feature flags, and `tests/*`
- **No mechanical splitting**: Prefer extracting cohesive sub-modules behind clear interfaces (`codebase-design` deep-module principles) over arbitrary line-count slicing.
