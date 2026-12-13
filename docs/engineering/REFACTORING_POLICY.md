# Shuddho / Rukh AI — Refactoring & Code Quality Policy

This policy applies to all future code modifications starting in Phase 02+. Phase 01 establishes documentation and agent configuration only.

---

## 1. File Size & Cohesion Policy

- **Target limit:** Handwritten source files should target **<= 250 physical lines**.
- **Justified exceptions:**
  - Cohesive domain modules where splitting harms local reasoning or introduces thin pass-through indirection (must document rationale in review notes).
  - Generated code, Alembic migrations (`services/coworker/migrations/versions/`), fixtures (`shared/fixtures/`), lockfiles, and cohesive multi-case test modules.
- **Anti-pattern prohibited:** Never mechanically split a file at line 250 into `part1.py` / `part2.py` or shallow single-method wrappers. Split only along clear responsibility seams.

---

## 2. Architecture & Seam Rules

- **Deep modules (`codebase-design`):** Hide complexity behind narrow, explicit interfaces. A seam is justified when two concrete adapters exist (e.g., DeepSeek vs. Gemma, Postgres vs. SQLite test fixture, production HTTP vs. mock transport).
- **Layer separation:**
  - HTTP routers (`services/api`, `services/coworker/api.py`): request validation, auth (`require_principal`), service delegation, error mapping only.
  - Domain/application services: orchestration, business rules, invariant enforcement.
  - Repositories/adapters: SQLAlchemy queries, S3, Temporal clients, external HTTP providers.
  - Schemas/types: Pydantic models and TypeScript domain types (`shared/`, `packages/`).
- **Dependency direction:**
  - `apps/*` -> `packages/*` and `shared/*` (never `packages/*` importing from `apps/*`, and never `apps/A` importing private files from `apps/B`).
  - `services/api` -> `services/analysis`, `services/normalizer`, `services/rules`, `services/spell`, `services/feedback`, `shared/` (optional lazy bridge to `services/coworker` when enabled).
  - `ml/` remains decoupled from lightweight `services/api` startup; missing `torch`/checkpoints degrade cleanly.

---

## 3. Contract & Safety Preservation

Every refactoring slice must preserve without regression:
1. **Writing contracts:** `/api/check` request/response fields, `options.includeLLM` / `ai_first` behavior, Bangla `index_map` offsets, grapheme boundaries, empty-string deletions, and AI error/truncation diagnostics.
2. **Provider integrity:** DeepSeek default, explicit Gemma `function_call` rollback, fail-closed unknown providers, zero silent provider switching, backend-only API keys.
3. **Coworker durability & safety:** Temporal workflow names and replay compatibility (`AgentWorkflow*`, `AutomationOccurrenceWorkflow`, `ApprovedActionWorkflow`), `cw_*` additive schema compatibility, `ExternalAction` exact approval hashes & `outcome_unknown` reconciliation, owner-scoped queries, browser/sandbox isolation, and default-off feature flags.
4. **Request isolation:** No cross-request or cross-owner mutable global state.

---

## 4. Dead-Code Removal Proof Standard

Before deleting any file, symbol, route, or dependency, document negative verification across all 9 surfaces defined in `.agents/skills/dead-code-cleanup/SKILL.md`:
1. Static imports
2. Dynamic/lazy imports and test bundles
3. Route registries and `vercel.json` rewrites
4. `package.json` workspaces/scripts and `pyproject.toml` extras
5. `scripts/*` entrypoints
6. `.env*` config and feature flags (`scripts/release_contract.py`)
7. Alembic migrations and Temporal workflows/activities
8. `.github/workflows/*.yml`, `Dockerfile*`, `infra/*`
9. `tests/*` and `shared/fixtures/*`

Legacy CI-tested surfaces (`apps/web`, `apps/api`) and disabled-by-default Coworker features must **not** be deleted as dead code without an explicit deprecation decision.

---

## 5. Slice Verification Protocol

1. Capture baseline passing tests before editing.
2. Make one bounded structural change per slice.
3. Run syntax/typecheck, build, and affected tests (`-rs` in pytest) after the final edit.
4. Keep refactoring slices free of unrelated feature changes or unrequested dependency additions.
