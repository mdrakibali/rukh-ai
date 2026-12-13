---
name: codebase-audit
description: Perform an evidence-backed read-only audit of Rukh AI monorepo modules, boundaries, dead code, file sizes, risks, and technical debt. Use for Phase 02 audits or scoped architecture/quality investigations; do not use for editing code (use safe-refactoring) or Coworker roadmap feature delivery (use shuddho-engineering).
---

# Codebase Audit

## When to use / When not to use

- **Use** when inventorying module boundaries, oversized files (>250 lines), coupling hotspots, duplicated logic, configuration drift, security/reliability risks, or candidate cleanup targets without mutating code.
- **Do not use** to edit source files, delete code without cross-surface evidence, or replace focused code review on a small PR diff.

## Required context and rules

- Read `AGENTS.md`, `.agents/rules/00-project-overview.md`, `.agents/rules/01-architecture.md`, `.agents/rules/03-code-quality.md`, `.agents/rules/13-security.md`, and `docs/engineering/PROJECT_CONTEXT.md`.
- Respect active vs. legacy boundaries (`apps/web` + `services/api` + `services/coworker` vs. `apps/web` / `apps/api-gateway`).

## Workflow

1. **Scope definition**: List exact directories/workspaces under inspection and separate active runtime code from legacy, ML/training, script, and test files.
2. **Inventory & metrics**: Measure physical line counts, public exports, route handlers, database models/migrations, and cross-package imports using read-only commands (`wc`, `rg`, `find`).
3. **Boundary & coupling check**: Identify circular dependencies, cross-app private imports, fat route handlers, god repositories, duplicated client/server helpers, and inconsistent design tokens.
4. **Contract & invariant check**: Verify Bangla normalizer/offset paths, DeepSeek/Gemma fail-closed config, Coworker ownership/JWT guards, Temporal determinism, and default-off feature flags against rules.
5. **Prioritized findings**: Rank defects and refactoring candidates by severity (`P0`–`P3`) and blast radius, citing exact file paths and line numbers observed.

## Verification

- Confirm every cited path, symbol, line count, and dependency edge was observed directly via `read_file` or read-only `run_command`.
- Confirm zero workspace files were modified during the audit.

## Failure and blocker handling

- If runtime/CI checks cannot run locally (e.g., missing PostgreSQL, Docker, Playwright Chromium, or `.git` metadata), record the missing dependency explicitly instead of assuming behavior.

## Output / handoff format

Return structured Markdown with:
1. Scope & measurement commands run
2. Quantitative summary (hotspots, file-size outliers, coupling edges)
3. Prioritized findings (`Severity | Location | Evidence | Impact | Recommended Phase/Slice`)
4. Verification & environment gaps
5. Concrete bounded next-step proposals
