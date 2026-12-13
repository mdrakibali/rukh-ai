---
name: safe-refactoring
description: Execute incremental, behavior-preserving refactoring slices across Rukh AI Python services and TypeScript workspaces. Use when decomposing oversized files, removing duplication, or tightening module boundaries without altering contracts; do not use for feature additions or evidence-free deletions (use dead-code-cleanup).
---

# Safe Refactoring

## When to use / When not to use

- **Use** when breaking apart monolithic files (`app.py`, `App.tsx`, `client.ts`, `coworker/api.py`, repositories), consolidating duplicate helpers, or enforcing layer separation while keeping behavior identical.
- **Do not use** to simultaneously change product semantics, alter API payloads, migrate frameworks, or drop code without dead-code verification.

## Required context and rules

- Read `.agents/rules/03-code-quality.md`, `.agents/rules/14-testing.md`, `.agents/rules/15-refactoring-cleanup.md`, and `docs/engineering/REFACTORING_POLICY.md`.
- Consult language-specific rules (`04-python.md`–`12-database-auth.md`) for the target files.

## Workflow

1. **Pin baseline**: Inspect all callers, public exports, and existing tests for the target module. Run the relevant baseline test suite before editing.
2. **Define the seam**: Use `codebase-design` to pick a cohesive split (router vs. service vs. schema vs. persistence) targeting <=250 lines per new handwritten file without mechanical fragmentation.
3. **Preserve compatibility**: Keep public function/route/export names, Temporal workflow/activity IDs, DB table/column names, and error diagnostic codes intact (add re-exports temporarily only if needed during transition).
4. **Apply one bounded slice**: Extract one cohesive unit at a time, eliminate duplicate code paths, and verify no circular imports or cross-app private imports were introduced.
5. **Re-run verification**: Run syntax checks, typechecks, builds, and targeted + suite tests after the final edit.

## Verification

- Baseline tests pass identically before and after refactoring with zero skipped mandatory assertions.
- Production builds (`npm run build` / workspace builds) and `py_compile` pass for touched stacks.

## Failure and blocker handling

- If a refactor breaks Temporal replay compatibility, Alembic metadata, or API response schemas, stop and restore contract compatibility rather than weakening tests.

## Output / handoff format

Report:
1. Target module(s) and extracted cohesive units (with line counts before/after)
2. Contracts/exports preserved
3. Exact verification commands run and pass/fail/skip outcomes
4. Residual hotspots deferred to follow-up slices
