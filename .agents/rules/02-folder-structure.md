---
trigger: model_decision
description: "Apply when creating, placing, importing, or reorganizing files across Rukh AI apps, packages, Python services, ML, scripts, infra, and tests."
---

# Monorepo Folder Structure

Place new modules inside the existing package and service boundaries rather than inventing parallel top-level trees.

- `apps/web/`: Primary production Vite React 18 app (`src/WorkspaceShell.tsx`, `src/appRoutes.mjs`, `test/`).
- `apps/coworker/` (`@rukh/coworker`) and `apps/writing/` (`@rukh/writing`): Standalone split Vite React 18 apps consuming `@rukh/*` packages.
- `apps/api-gateway/` (`@rukh/api-gateway`): Legacy Node TypeScript gateway (retained for local/extension compatibility); `apps/chrome-extension/`: MV3 extension scaffold. The current `apps/web` package is the primary app. Phase 03 retired an older duplicate web tree, not this package.
- `packages/`: Shared JS/TS workspaces — `@rukh/shared`, `@rukh/nlp`, `@rukh/config`, `@rukh/observability`, `@rukh/design-system`, `@rukh/auth`, `@rukh/coworker-client`, `@rukh/http`, `@rukh/coworker-ui`, `@rukh/writing-editor`.
- `services/`: Python runtime packages — `api/rukh_api`, `analysis/rukh_analysis`, `normalizer/rukh_normalizer`, `rules/rukh_rules`, `spell/rukh_spell`, `suggestion_manager/rukh_suggestion_manager`, `feedback/rukh_feedback`, and `coworker/` (HTTP composition in `api.py`, handlers in `routes/`, and revisions in `migrations/versions/`).
- `shared/`: Cross-language constants (`bangla.py`), canonical JSON/Pydantic/TS contracts (`contracts.ts`, `python_models.py`, `suggestion.schema.json`), utilities, and fixtures.
- `ml/`: Optional offline training/inference (`detector/`, `corrector/`, `tokenizer/`, `ranking/`, `evaluation/`, `training/`).
- `scripts/`: 140+ operational, release-contract, qualification, sandbox/browser worker, and CI gate scripts.
- `infra/`: Docker Compose files, Render staging blueprint (`render.staging.yaml`), AppArmor profile, GitHub ruleset snapshot, and Supabase root CA.
- `tests/`: Python pytest suites (`test_*.py`) and browser test servers.
- `docs/`: Product, coworker, frontend, release-gate, and `docs/engineering/` (agent engineering governance).

## Feature-owned frontend layout

New feature work belongs to the package that already owns that feature. Do not perform a repository-wide folder migration during tooling setup.

```text
features/
  feature-name/
    components/
    hooks/
    types/
    utils/
    api/
    constants/
    data/
    schemas/
    stores/
```

Create one of those directories only when it has a real responsibility. Keep application route files thin. Keep feature logic in its owning package. `packages/design-system` is the only shared UI owner. Shared packages must not import private application source.
