---
name: testing-verification
description: Plan, execute, and verify Shuddho Python, JavaScript, browser, and release-contract checks with exact command evidence and zero-skip integrity. Use when validating changes or reproducing failures; do not use to skip failing checks, fabricate runs, or replace staging verification with mocks.
---

# Testing & Verification

## When to use / When not to use

- **Use** when reproducing bugs test-first, running targeted or full workspace checks, inspecting `mandatory_test_gate` XML outputs, or signing off verification before handoff.
- **Do not use** to weaken assertions, suppress skips on mandatory tests, or claim production/staging readiness from local mocked suites.

## Required context and rules

- Read `.agents/rules/14-testing.md`, `pyproject.toml`, `package.json`, and `.github/workflows/ci.yml`.

## Workflow

1. **Select exact checks for changed scope** (mirroring `scripts/pr_ci_scope.py` & `.github/workflows/ci.yml`):
   - **Docs-only**: validate file links, metadata/frontmatter, and patch cleanliness (`git diff --check` if in Git).
   - **Frontend**: `npm run test --workspace @shuddho/web-editor`, `@rukh/coworker`, `@rukh/editor`, `npm run build` for touched workspaces, and `npm test` / browser smoke if available.
   - **Backend / shared / full**: `uv lock --check`, `py_compile`, `uv run --frozen --group ci-runtime-imports pytest -q -rs`, `python -m scripts.release_contract_check`, plus `--extra coworker` suites when coworker modules changed.
2. **Inspect skips and environment dependencies**: Run pytest with `-rs` so every skip reason is visible. Never report a suite as clean if a mandatory module was skipped or deselected.
3. **Verify red-to-green on fixes**: When verifying a bug fix, confirm a targeted regression test fails before the fix and passes after the final edit.
4. **Report exact evidence**: Record exact commands executed, total passed/failed/skipped counts, environment limitations (e.g., no Postgres, no Chromium, no `.git`), and build outputs.

## Verification

- Every reported command actually ran **after the final edit** in the current session, with stdout/stderr exit status observed directly.

## Failure and blocker handling

- On failure, inspect the first concrete error/traceback rather than blindly rerunning. If external services (Postgres 17/18, Temporal, Docker, Chromium) are absent locally, state those checks as `BLOCKED / NOT RUN LOCALLY`.

## Output / handoff format

Provide a verification table (`Check | Command | Result (Pass/Fail/Skip) | Scope/Conditions`) plus clear distinction between local verification, CI, and staging.
