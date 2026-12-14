# Rukh AI Agent Instructions

## 1. Project Identity & Current Architecture

**Rukh AI** is a global multilingual writing platform with a foundational Bangla linguistic engine and an authenticated AI coworker foundation.

- **Canonical repository**: `https://github.com/mdrakibali/rukh-ai` (`mdrakibali/rukh-ai`).
- **Active primary frontend**: `apps/web` (`@rukh/web`, React 18, Vite 6, TypeScript, Tiptap), deployed to Vercel with `/backend/*` proxy rewrites (`vercel.json`).
- **Split standalone frontends**: `apps/coworker` (`@rukh/coworker`) and `apps/writing` (`@rukh/writing`), composing `@rukh/coworker-ui` and `@rukh/writing-editor` with shared design, auth, and Coworker API packages.
- **Legacy/secondary JS surfaces**: `apps/api-gateway` (`@rukh/api-gateway`, Node TS gateway) and `apps/chrome-extension`. The current `apps/web` package is the primary app. Phase 03 retired an older duplicate web tree, not this package.
- **Active backend API**: FastAPI in [services/api/rukh_api/app.py](services/api/rukh_api/app.py), orchestrating deterministic Bangla pipelines (`normalizer`, `rules`, `spell`, `analysis`, `suggestion_manager`, `feedback`) and conditionally mounting the authenticated Coworker router ([services/coworker/api.py](services/coworker/api.py) under `/api/v1`) when `SHUDDHO_COWORKER_ENABLED=true`.
- **Coworker runtime**: PostgreSQL (`shuddho_coworker` schema, `cw_*` tables, Alembic migrations `0001`–`0073`), Supabase JWKS auth, private S3 object storage, Temporal workflows/workers (`services/coworker/workflow.py`, `worker.py`), and isolated browser/sandbox workers (`scripts/browser_worker.mjs`, `scripts/sandbox_worker.py`).
- **Optional ML**: `ml/` (PyTorch/SentencePiece detector & corrector) is offline/opt-in; production runs lightweight without `.[ml]`.

---

## 2. Critical Non-Negotiable Invariants

### Credentials, Privacy & LLM Provider Policy
1. **Backend-only secrets**: Never expose `DEEPSEEK_API_KEY`, `GOOGLE_API_KEY`, `TAVILY_API_KEY`, OAuth secrets, `SHUDDHO_CONNECTOR_ENCRYPTION_KEY`, worker tokens, or DB URLs in frontend code, `VITE_*`, commits, logs, Temporal histories, or test fixtures.
2. **Selected LLM runtime & fail-closed rollback**: `SHUDDHO_LLM_PROVIDER=deepseek` with backend-only `DEEPSEEK_API_KEY` and configurable `DEEPSEEK_MODEL` (default `deepseek-flash`). Preserve the explicit `gemma` adapter (`SHUDDHO_LLM_PROVIDER=gemma`, Google Gen AI transport, `SHUDDHO_GEMMA_RESPONSE_MODE=function_call`) for existing deployments and rollback. Unimplemented/invalid providers fail closed; **never silently switch providers**.
3. **Privacy**: Keep `SHUDDHO_LOG_RAW_TEXT=false` in production; do not log full user text or raw provider error bodies.

### Writing Experience & `/api/check` Contract
4. **Free Bangla & multilingual foundation**: Preserve local spelling, rule, dictionary, normalization (`BanglaNormalizer` `index_map`), original text offsets, grapheme boundaries, empty-string deletions, and exact-span validation.
5. **Non-blocking optional ML**: Missing detector/corrector checkpoints or absent `torch` must emit health warnings, never crash startup or fake ML quality.
6. **`/api/check` contract & diagnostics**: Support `options.includeLLM=true` (force AI review), `options.includeLLM=false` (local-only quick check), and omitted `includeLLM` with `SHUDDHO_CHECK_STRATEGY=ai_first`. Always return `suggestions`, `correctedText`, `documentAssessment`, `warnings`, `llm_requested`, `llm_attempted`, `llm_used`, `llm_status`, `llm_provider`, `llm_model`, `llm_response_mode`, `local_suggestion_count`, `ai_suggestion_count`, and `diagnostics`. **Never hide AI errors or return `200 OK` with 0 suggestions and no explanation when AI failed.**
7. **AI review & editor UX**: AI reviews full text with context (spelling, grammar, punctuation, spacing, word-choice, clarity, fluency, meaning/context, full corrected text, document assessment); backend validates exact spans and reports truncation/invalid output. Frontend preserves Deep AI Review button, loading state, stale request cancellation, debounced quick local check, clear AI status chips (Ready, Checking, Complete, Warning, Error), suggestion groups (Spelling, Grammar, Clarity, Fluency, Style), corrected text preview, apply/dismiss/accept-all, developer diagnostics panel, and no sticky/stuck UI states.

### Coworker, Temporal, Isolation & Release Boundaries
8. **Single durable state & replay safety**: Preserve PostgreSQL `cw_*` records, ownership boundaries, additive Alembic migrations, Temporal workflow replay compatibility, private object storage, and the `ExternalAction` ledger. Do not add a competing orchestrator or second action ledger.
9. **Typed tools, budgets & isolation**: Keep tools code-owned and typed, reserve budgets across parent/child calls, enforce cancellation and idempotency, and maintain browser/sandbox worker isolation without production secrets or host access.
10. **Human approvals & uncertainty**: Require exact human UI/API approval bound to immutable preview/terms/source hashes for consequential external actions. Reconcile accepted-then-lost responses (`outcome_unknown`); never blindly resend. Never auto-promote generated code or skills into production authority.
11. **Feature gates & evidence**: Keep new Coworker/browser/sandbox/skill/transaction flags disabled unless explicitly authorized. Distinguish `implemented` / `repository-verified` from `staging-verified`, `production-qualified`, and `activated`.

---

## 3. Modular Rules Index (`.agents/rules/`)

Antigravity automatically enforces rules via YAML `trigger` modes (`always_on`, `glob`, `model_decision`). Portable assistants should read the matching files before editing:

| Rule | Activation | Scope / Purpose |
| --- | --- | --- |
| [00-project-overview.md](.agents/rules/00-project-overview.md) | `always_on` | Project identity, active vs. legacy surfaces, source-truth discipline |
| [01-architecture.md](.agents/rules/01-architecture.md) | `always_on` | Monorepo boundaries and non-negotiable architectural invariants |
| [02-folder-structure.md](.agents/rules/02-folder-structure.md) | `model_decision` | Workspace layout and module placement across apps, services, packages |
| [03-code-quality.md](.agents/rules/03-code-quality.md) | `always_on` | 250-line file target, cohesion, thin handlers, deep modules, contracts |
| [04-python.md](.agents/rules/04-python.md) | `glob` (`*.py`, `pyproject.toml`) | Python 3.11+, `uv`, lazy ML/coworker imports, typing, bounded I/O |
| [05-fastapi.md](.agents/rules/05-fastapi.md) | `glob` (API files) | Thin routes, `/api/check` diagnostics, Coworker JWT auth, CORS |
| [06-typescript.md](.agents/rules/06-typescript.md) | `glob` (`*.ts/tsx/mts/mjs`) | Strict TS, workspace boundaries, UTF-16 spans, `fetchWithTimeout` |
| [07-react-vite.md](.agents/rules/07-react-vite.md) | `glob` (frontend apps) | React 18 / Vite 6, Editor UX invariants, Coworker UI gates, no `VITE_*` secrets |
| [08-design-system.md](.agents/rules/08-design-system.md) | `glob` (CSS/UI/tokens) | `@rukh/design-system` `--rukh-*` tokens, light/dark, Bangla fonts, a11y |
| [09-nlp-ml.md](.agents/rules/09-nlp-ml.md) | `glob` (NLP/ML/shared) | Normalizer `index_map`, grapheme safety, deletions, optional PyTorch |
| [10-llm-integration.md](.agents/rules/10-llm-integration.md) | `model_decision` | DeepSeek default, Gemma rollback, deadlines, schema & capacity leases |
| [11-agent-temporal.md](.agents/rules/11-agent-temporal.md) | `model_decision` | Temporal replay, Runtime v3, isolation, `ExternalAction` idempotency |
| [12-database-auth.md](.agents/rules/12-database-auth.md) | `model_decision` | `shuddho_coworker` additive migrations, Supabase JWKS auth, `owner_id` |
| [13-security.md](.agents/rules/13-security.md) | `always_on` | Secret isolation, privacy logging, prompt-injection & SSRF/egress rules |
| [14-testing.md](.agents/rules/14-testing.md) | `model_decision` | `uv`/`npm` test commands, zero-skip `mandatory_test_gate`, evidence honesty |
| [15-refactoring-cleanup.md](.agents/rules/15-refactoring-cleanup.md) | `model_decision` | Bounded refactor slices, replay preservation, 9-surface dead-code proof |
| [16-git-workflow.md](.agents/rules/16-git-workflow.md) | `model_decision` | Archive/no-`.git` guard, authorization gates, `PR CI scope` awareness |
| [17-naming-conventions.md](.agents/rules/17-naming-conventions.md) | `glob` (`*.ts`, `*.tsx`, `*.py`) | Component, type, function, and constant names |
| [18-state-and-routing.md](.agents/rules/18-state-and-routing.md) | `model_decision` | Future React Router and client-state ownership; libraries are not installed yet |

Cursor loads concise adapters in `.cursor/rules/*.mdc`. Those adapters point here. They are not a second full copy of the rules. Antigravity YAML frontmatter is not Cursor frontmatter.

---

## 4. Skill Routing Table (`.agents/skills/`)

| Task Type | Skill |
| --- | --- |
| Coworker product roadmap tasks, qualification, PR checkpoints | [shuddho-engineering](.agents/skills/shuddho-engineering/SKILL.md) *(preserved)* |
| Read-only repository architecture & hotspot audit | [codebase-audit](.agents/skills/codebase-audit/SKILL.md) |
| Deep-module interface & seam design before refactoring | [codebase-design](.agents/skills/codebase-design/SKILL.md) |
| Behavior-preserving modular decomposition | [safe-refactoring](.agents/skills/safe-refactoring/SKILL.md) |
| 9-surface evidence-backed dead code analysis & removal | [dead-code-cleanup](.agents/skills/dead-code-cleanup/SKILL.md) |
| Python FastAPI routes, Pydantic contracts, lightweight profile | [python-fastapi](.agents/skills/python-fastapi/SKILL.md) |
| React 18 / Vite 6 UI, Tiptap suggestions, `@rukh/*` packages | [react-vite](.agents/skills/react-vite/SKILL.md) |
| Bangla normalization, span offsets, spell/rules, optional ML | [nlp-ml-engineering](.agents/skills/nlp-ml-engineering/SKILL.md) |
| DeepSeek / Gemma adapters, schemas, deadlines, capacity leases | [llm-integration](.agents/skills/llm-integration/SKILL.md) |
| Temporal workflows, Runtime v3, workers, ExternalActions | [agent-temporal](.agents/skills/agent-temporal/SKILL.md) |
| SQLAlchemy `cw_*` models & additive Alembic migrations | [database-migration](.agents/skills/database-migration/SKILL.md) |
| Security, privacy, auth, isolation & egress review | [security-review](.agents/skills/security-review/SKILL.md) |
| Test planning, zero-skip verification, CI gate checks | [testing-verification](.agents/skills/testing-verification/SKILL.md) |
| Baseline-measured latency, query, or bundle optimization | [performance-optimization](.agents/skills/performance-optimization/SKILL.md) |
| Commit message drafting or authorized Git commits | [git-commit](.agents/skills/git-commit/SKILL.md) |
| Tailwind v4 semantic UI and accessibility | [frontend-design](.agents/skills/frontend-design/SKILL.md) |
| Future shadcn-compatible primitives in `@rukh/design-system` | [shadcn](.agents/skills/shadcn/SKILL.md) |
| React 18 Vite rendering and request-waterfall review | [vercel-react-best-practices](.agents/skills/vercel-react-best-practices/SKILL.md) |
| Frontend bundle and interaction measurement | [web-perf](.agents/skills/web-perf/SKILL.md) |

Cursor discovers `.agents/skills/` in this project. Do not keep a divergent copy under `.cursor/skills/`. A Figma implementation skill is intentionally absent until a Rukh Figma file is the design source of truth.

---

## 5. Specialized Subagent Routing (`.agents/agents/`)

| Role | Access | Primary Responsibility |
| --- | --- | --- |
| [architect.md](.agents/agents/architect.md) | Read-only | Cross-monorepo seams, deep interfaces, replay/DB compatibility |
| [codebase-auditor.md](.agents/agents/codebase-auditor.md) | Read-only | Phase 02 audits, size/coupling hotspots, 9-surface dead-code triage |
| [security-reviewer.md](.agents/agents/security-reviewer.md) | Read-only | Adversarial review of auth, secrets, SSRF/sandbox, approval bindings |
| [rukh-code-reviewer.md](.agents/agents/rukh-code-reviewer.md) | Read-only | Defect, type, modularity, and regression-coverage review |
| [verifier.md](.agents/agents/verifier.md) | Non-editing | Executes test, build, syntax, and contract checks cleanly |
| [frontend-engineer.md](.agents/agents/frontend-engineer.md) | Scoped write | Assigned `apps/web`, `apps/coworker`, `apps/writing`, `packages/*` slices |
| [backend-engineer.md](.agents/agents/backend-engineer.md) | Scoped write | Assigned `services/api`, `services/feedback`, DB/migration/LLM slices |
| [nlp-ml-engineer.md](.agents/agents/nlp-ml-engineer.md) | Scoped write | Assigned Bangla normalizer, spell/rules, `services/analysis`, `ml/` slices |
| [agent-engineer.md](.agents/agents/agent-engineer.md) | Scoped write | Assigned `services/coworker` workflows, Runtime v3, workers, transactions |
| [debugger.md](.agents/agents/debugger.md) | Scoped write | Red -> green root-cause isolation and minimal bug fixes |
| [ui-ux-engineer.md](.cursor/agents/ui-ux-engineer.md) | Scoped write | Shared semantic UI in `packages/design-system` and assigned feature presentation |

Cursor role files in `.cursor/agents/` use `name`, `description`, `model`, and `readonly`. Review roles set `readonly: true`. The verifier leaves `readonly` false because Cursor's readonly mode also blocks the shell commands it must run; its prompt forbids edits. That prompt is not a mechanical path sandbox. `.agents/agents/` remains the Antigravity role text. Reusable workflows live in `.cursor/commands/` (`audit-codebase`, `implement-feature`, `refactor-feature`, `review-code`, `verify-project`, `prepare-commit`). `/prepare-commit` must not commit or push.

> **Portability & delegation note:** `.agents/agents/*.md` files use Antigravity-native YAML frontmatter (`tools`, `subagent`, `mainAgent`, `commandExecutionPolicy`) that is not automatically compatible with Codex, Claude Code, or Cursor; their Markdown bodies remain portable role guides. Run independent read-only or disjoint tasks in parallel when supported, serialize overlapping edits, and **never claim a subagent executed unless native delegation actually occurred**.

---

## 6. Task Execution Workflow & Track Separation

1. **Determine track**:
   - **Coworker product/qualification work**: Read `.agents/skills/shuddho-engineering/SKILL.md` and [docs/coworker-roadmap/README.md](docs/coworker-roadmap/README.md). Refresh main/PR/CI state, use [TASK_TEMPLATE.md](docs/coworker-roadmap/TASK_TEMPLATE.md), and record progress in [docs/coworker-roadmap/PROGRESS.md](docs/coworker-roadmap/PROGRESS.md).
   - **Codebase engineering/refactoring phases**: Read [docs/engineering/PROJECT_CONTEXT.md](docs/engineering/PROJECT_CONTEXT.md), [IMPROVEMENT_ROADMAP.md](docs/engineering/IMPROVEMENT_ROADMAP.md), [REFACTORING_POLICY.md](docs/engineering/REFACTORING_POLICY.md), and record progress in [docs/engineering/PROGRESS.md](docs/engineering/PROGRESS.md).
2. **Establish source truth**: Inspect touched modules, tests, and lockfiles directly; never rely on stale docs or model memory over current code.
3. **Execute bounded slice**: Follow relevant rules/skills; apply edits strictly within authorized scope.
4. **Verify & report honestly**: Run applicable checks after the final edit and distinguish repository checks from staging/production qualification.

---

## 7. Verification Commands

### Backend (CI / `uv` locked — preferred)
```bash
uv lock --check
uv run --frozen --group ci-runtime-imports python -m py_compile services/api/rukh_api/app.py services/api/rukh_api/llm_provider.py services/api/rukh_api/llm_deepseek.py services/api/rukh_api/llm_gemma.py
uv run --frozen --group ci-runtime-imports pytest tests/test_api_app.py tests/test_frontend_backend_only.py tests/test_suggestion_validation.py -q -rs
uv run --frozen --group ci-runtime-imports pytest -q -rs
uv run --frozen --group ci-runtime-imports python -m scripts.release_contract_check
```
*(Coworker integration/migration/replay checks require `--extra coworker`, e.g., `uv run --frozen --group dev --extra coworker pytest ...`.)*

### Backend (Legacy direct Python fallback)
```bash
python -m py_compile services/api/rukh_api/app.py
python -m py_compile services/api/rukh_api/llm_provider.py services/api/rukh_api/llm_deepseek.py services/api/rukh_api/llm_gemma.py
python -m pytest tests/test_api_app.py tests/test_frontend_backend_only.py tests/test_suggestion_validation.py -q
```

### Frontend & Root JS Workspaces
```bash
npm ci   # or npm install when explicitly updating dependencies
npm run test --workspace @rukh/web
npm run build --workspace @rukh/web
npm run test --workspace @rukh/coworker
npm run test --workspace @rukh/writing
npm test
npm run build
npm run lint
npm run format:check
npm run typecheck
npm run check:file-size
npm run check
```

`npm run lint` and `npm run format:check` are strict and fail while recorded debt remains. `npm run check` uses `lint:baseline` and `format:baseline`, which fail only when violations grow.

---

## 8. Git, Approval & Documentation Boundaries

- **Missing `.git` condition**: If the workspace has no `.git` metadata (ZIP snapshot), report it and do **not** run `git init` or publish a repository unless explicitly instructed.
- **Approval required**: Never commit, push, open/merge PRs, install external MCPs/plugins/hooks, provision paid infra, execute external transactions, or activate production flags without explicit user authorization.
- **Do not**: Commit real API keys, remove local Bangla fallback engines, fake ML corrector results, hide AI provider errors, or return `200 OK` without explanation when AI fails.
- **Engineering docs**: [PROJECT_CONTEXT.md](docs/engineering/PROJECT_CONTEXT.md) | [IMPROVEMENT_ROADMAP.md](docs/engineering/IMPROVEMENT_ROADMAP.md) | [REFACTORING_POLICY.md](docs/engineering/REFACTORING_POLICY.md) | [PROGRESS.md](docs/engineering/PROGRESS.md)
