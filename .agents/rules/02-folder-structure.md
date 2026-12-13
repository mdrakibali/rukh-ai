---
trigger: model_decision
description: "Apply when creating, placing, importing, or reorganizing files across Rukh AI apps, packages, Python services, ML, scripts, infra, and tests."
---

# Monorepo Folder Structure

Place new modules inside the existing package and service boundaries rather than inventing parallel top-level trees.

- `apps/web-editor/`: Primary production Vite React 18 app (`src/App.tsx`, `src/lib/`, `src/components/`, `src/coworker/`, `test/`).
- `apps/coworker/` (`@rukh/coworker`) and `apps/editor/` (`@rukh/editor`): Standalone split Vite React 18 apps consuming `@rukh/*` packages.
- `apps/web/` (`@shuddho/web`): Legacy Next.js 15 / React 19 app; keep isolated from React 18 packages except `@shuddho/shared`.
- `apps/api/` (`@shuddho/api`): Legacy Node TypeScript gateway; `apps/chrome-extension/`: MV3 extension scaffold.
- `packages/`: Shared JS/TS workspaces — `@shuddho/shared`, `@shuddho/nlp`, `@shuddho/config`, `@shuddho/observability`, `@rukh/design-system`, `@rukh/auth`, `@rukh/coworker-client`.
- `services/`: Python runtime packages — `api/shuddho_api`, `analysis/shuddho_analysis`, `normalizer/shuddho_normalizer`, `rules/shuddho_rules`, `spell/shuddho_spell`, `suggestion_manager/shuddho_suggestion_manager`, `feedback/shuddho_feedback`, and `coworker/` (flat package with `migrations/versions/`).
- `shared/`: Cross-language constants (`bangla.py`), canonical JSON/Pydantic/TS contracts (`contracts.ts`, `python_models.py`, `suggestion.schema.json`), utilities, and fixtures.
- `ml/`: Optional offline training/inference (`detector/`, `corrector/`, `tokenizer/`, `ranking/`, `evaluation/`, `training/`).
- `scripts/`: 140+ operational, release-contract, qualification, sandbox/browser worker, and CI gate scripts.
- `infra/`: Docker Compose files, Render staging blueprint (`render.staging.yaml`), AppArmor profile, GitHub ruleset snapshot, and Supabase root CA.
- `tests/`: Python pytest suites (`test_*.py`) and browser test servers.
- `docs/`: Product, coworker, frontend, release-gate, and `docs/engineering/` (agent engineering governance).
