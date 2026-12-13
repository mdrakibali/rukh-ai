# Rukh AI — Engineering Improvement Progress

> Tracks codebase engineering phases (`01`–`10`) defined in [IMPROVEMENT_ROADMAP.md](IMPROVEMENT_ROADMAP.md). For Coworker product & release qualification progress, see [docs/coworker-roadmap/PROGRESS.md](../coworker-roadmap/PROGRESS.md).

---

## Phase Status Summary

| Phase | Title | Status | Notes |
| --- | --- | --- | --- |
| **01** | Agent Engineering Setup | **COMPLETED** (2026-12-13) | Rules, skills, subagents, `AGENTS.md`, and `docs/engineering/` established and validated; zero app files modified. |
| **02** | Full Repository Audit | `NOT_STARTED` | Next recommended phase (read-only audit). |
| **03** | Safe Cleanup | `NOT_STARTED` | Blocked on Phase 02 audit findings. |
| **04** | Monorepo Architecture Refactoring | `NOT_STARTED` | — |
| **05** | Python Backend Refactoring | `NOT_STARTED` | — |
| **06** | Frontend Refactoring | `NOT_STARTED` | — |
| **07** | NLP, ML and LLM Optimization | `NOT_STARTED` | — |
| **08** | AI Agent and Temporal Optimization | `NOT_STARTED` | — |
| **09** | Security and Performance Audit | `NOT_STARTED` | — |
| **10** | Testing and Production Readiness | `NOT_STARTED` | — |

---

## Phase 01 — Agent Engineering Setup (2026-12-13)

### Completed Scope
- **Modular Antigravity rules (`.agents/rules/`):** Created 17 rule files (`00-project-overview.md` through `16-git-workflow.md`) using valid Antigravity YAML frontmatter (`trigger`: `always_on` / `glob` / `model_decision`, `description`, `globs`).
- **Reusable skills (`.agents/skills/`):** Preserved existing `shuddho-engineering/` skill (`SKILL.md` + `agents/openai.yaml`) and created 14 new engineering skills (`codebase-audit`, `codebase-design`, `safe-refactoring`, `dead-code-cleanup`, `python-fastapi`, `react-vite`, `nlp-ml-engineering`, `llm-integration`, `agent-temporal`, `database-migration`, `security-review`, `testing-verification`, `performance-optimization`, `git-commit`), preserving MIT attribution for `codebase-design` and `git-commit` adapted from `zentonest-web`.
- **Custom subagents (`.agents/agents/`):** Created 10 Antigravity subagent definitions (`architect`, `codebase-auditor`, `frontend-engineer`, `backend-engineer`, `nlp-ml-engineer`, `agent-engineer`, `debugger`, `security-reviewer`, `code-reviewer`, `verifier`) with explicit tool permissions enforcing read-only behavior for `architect`, `codebase-auditor`, `security-reviewer`, `code-reviewer`, and non-editing behavior for `verifier`.
- **Root `AGENTS.md` & engineering docs (`docs/engineering/`):** Reconciled `AGENTS.md` as a concise portable entrypoint preserving all original invariants/commands and routing to rules, skills, agents, and roadmaps; created `PROJECT_CONTEXT.md`, `IMPROVEMENT_ROADMAP.md`, `REFACTORING_POLICY.md`, and `PROGRESS.md`.

### Verification & Environment Observations
- Canonical GitHub repository reconciled to `https://github.com/mdrakibali/rukh-ai` (`origin/main` at `17cf464`), with official product naming updated to **Rukh AI** across `AGENTS.md`, `.agents/`, and `docs/engineering/` while preserving Python package names, env vars, DB schemas, API contracts, Temporal workflows, and `shuddho-engineering` intact.
- Verified `agy agents` CLI discovers all 10 workspace agents cleanly (`code-reviewer` overrides plugin `coderabbit:code-reviewer` by workspace precedence).
- Verified all internal Markdown links, YAML frontmatter syntax/triggers, and zero unintended modifications outside `AGENTS.md`, `.agents/`, and `docs/engineering/`.

### Recommended Next Step (Phase 02)
Wait for explicit user authorization, then run a strictly read-only **Phase 02 Full Repository Audit** (`codebase-auditor`, `architect`, `security-reviewer`) targeting:
1. Dependency/import graph across `apps/`, `packages/`, `services/`, `shared/`, `ml/`, and `scripts/` (including the `packages/coworker-client` -> `apps/web-editor` inversion).
2. Exact inventory and split plans for >250-line hotspots (`services/coworker/*`, `services/api/shuddho_api/app.py`, `apps/web-editor/src/App.tsx`, `client.ts`, `FlyWorkspace.tsx`, `ConversationWorkspace.tsx`).
3. 9-surface dead-code qualification for legacy/duplicate files (`apps/api`, `apps/web`, `apps/chrome-extension`, obsolete scripts/styles) and design-token reconciliation (`tokens.css` vs `styles.css`).
