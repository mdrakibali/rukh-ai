# Phase 03C — Python Environment, Safe Cleanup & Dependency Management

**Date:** 2026-12-13  
**Repository:** `https://github.com/mdrakibali/rukh-ai` (`main` at `46e57de` + Phase 03B & Phase 03C working tree)  
**Scope:** Revalidation of `DC-02`, `DEP-02`, Python dependency groups, and `DEP-01` npm ownership under host `uv`-missing constraints.

---

## 1. Python Environment & Blocker Status

- **Host Python:** `Python 3.13.5` (stdlib only: `setuptools`, `wheel`, `build`, `pip`, `pytest`, and `fastapi` are all `MISSING`).
- **`uv`:** **`MISSING`** on `PATH` and in `~/.local/bin` / `~/.cargo/bin`.
- **Policy compliance:** No `sudo`, global Python installs, dependency upgrades, or lockfile regeneration were performed.
- **Blocked commands:** `uv lock --check`, `uv sync --frozen --group dev --group ci-runtime-imports`, `uv run --frozen --group ci-runtime-imports pytest -q -rs` (276 Python test files), and built-wheel distribution inspection outside the source checkout.

---

## 2. Candidate & Dependency Decisions

| ID | Target | Disposition | Evidence & Rationale |
| --- | --- | --- | --- |
| **`DC-02`** | `services/coworker/cw0914_capability_registry.py` (95L) | **RETAINED / BLOCKED** | Has 0 runtime/test/CI references outside `docs/engineering/`, but Python `pytest` baseline cannot run without `uv`/`.venv`. Retained untouched until Python regression tests pass. |
| **`DEP-02`** | `pyproject.toml:64` (`"services.suggestion-manager*"`) | **FIXED** (removed obsolete hyphenated exclude) | `services/suggestion_manager/shuddho_suggestion_manager/manager.py` (`SuggestionManager`) is actively imported by `app.py:36`, `pipeline.py:8`, and 3 test files. Renaming to `"services.suggestion_manager*"` would **exclude** a required runtime package from built wheels; removing the stale hyphenated string preserves wheel inclusion cleanly. Verified TOML parse via `tomllib`. Built-wheel verification remains blocked on `uv`/`setuptools`/`build`. |
| **Dep Groups** | `pyproject.toml:24-30` (`ci-runtime-imports`) vs `33-47` (`coworker`) | **INTENTIONALLY RETAINED** | PEP 735 `ci-runtime-imports` is a lightweight 5-package CI/test group; PEP 621 `coworker` is a 13-package extra pulling `temporalio`, `psycopg[binary]`, `weasyprint`, and Office libs. Merging them would bloat CI or break `pip install .[coworker]`. |
| **`DEP-01`** | `apps/{web-editor,coworker,editor}/package.json` & root `playwright` | **DEFERRED TO PHASE 04** | `apps/coworker` and `apps/editor` import `../../web-editor/src/*` across app boundaries and rely on root `npm` hoisting (`playwright`, `@rukh/*`, `@tiptap/*`); `apps/web` React 19 isolation is intentional. Pruning/re-homing belongs in Phase 04 alongside breaking cross-app `src/` imports. `package.json` and `package-lock.json` left untouched. |

---

## 3. Native Subagent Execution Log

1. `architect` (`d19bb882`) — Reviewed `DEP-02` wheel exclusion risk, intentional `ci-runtime-imports` vs `coworker` separation, and `DEP-01` Phase 04 deferral.
2. `codebase-auditor` (`4ca0cf4e`) — Revalidated `DC-02`, `DEP-02`, and `DEP-01` sub-items.
3. `backend-engineer` (`c53d1125`) — Removed `"services.suggestion-manager*"` from `pyproject.toml:64` and verified `tomllib` parsing.
4. `rukh-code-reviewer` & `verifier` — Final diff review and offline regression/link/build verification (see Section 4).

---

## 4. Verification Summary

- `python3 -c "import tomllib; ..."` on `pyproject.toml`: exit `0`
- `python3 -m py_compile services/api/shuddho_api/app.py services/analysis/shuddho_analysis/pipeline.py services/suggestion_manager/shuddho_suggestion_manager/manager.py`: exit `0`
- `npm test` & `npm run build` (all 10 JS/TS workspaces): exit `0` (`0` fail / `0` skip)
- `python3 -m scripts.release_contract_check`: exit `0` (`{"status": "passed", "failures": []}`)
- `python3 -m unittest tests/test_claude_workflow_security.py -v`: exit `0` (`2/2` pass)
- **Remaining blockers:** `uv` installation required to run `uv lock --check`, built-wheel `services.suggestion_manager` verification, `DC-02` removal after `pytest`, and full 276-file Python regression suite.
