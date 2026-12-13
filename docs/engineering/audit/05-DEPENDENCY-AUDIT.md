# 05 — Dependency Audit (`pyproject.toml` & `package.json`)

## 1. Python Dependencies (`pyproject.toml` & `uv.lock`)

- Base runtime (`fastapi`, `pydantic`, `python-dotenv`, `uvicorn`, `httpx`, `google-genai`) and optional groups (`ci-runtime-imports`, `coworker`, `ml`) all map to verified imports in `services/`, `ml/`, `scripts/`, or `tests/`.
- `ml` (`torch`, `sentencepiece`) and `coworker` (`sqlalchemy`, `alembic`, `psycopg`, `temporalio`, `boto3`, Office libs, `weasyprint`) are cleanly excluded from the default lightweight Render install (`Dockerfile`, `DEPLOYMENT.md`).

### `DEP-02`: Duplicate `ci-runtime-imports` Group & Setuptools Exclude Typo
- **Location:** `pyproject.toml:24-30` vs `33-47`; `pyproject.toml:64` (`"services.suggestion-manager*"`)
- **Problem:** `[dependency-groups] ci-runtime-imports` duplicates 5 package constraints from `[project.optional-dependencies] coworker` (risking version drift), and line 64 uses a hyphen instead of underscore (`services/suggestion_manager`).
- **Severity & confidence:** Low | High
- **Affected deps:** `pyproject.toml`, `uv.lock`
- **Recommended action:** Fix `"services.suggestion_manager*"` in `exclude` and document/verify parity between `ci-runtime-imports` and `coworker` ranges.
- **Expected benefit:** Accurate packaging metadata and lockfile consistency.
- **Regression risk:** Very Low.
- **Required verification:** `uv lock --check` & `uv run --frozen --group ci-runtime-imports pytest -q -rs`.
- **Target phase:** Phase 03

---

## 2. Node / npm Workspaces (`package.json` & `package-lock.json`)

### `DEP-01`: Undeclared Hoisted Consumers (`playwright`, `@rukh/design-system`) & Unused App Deps
- **Location:** `apps/web-editor/package.json:30`, `apps/web-editor/src/WorkspaceShell.tsx:8`, `apps/coworker/package.json:13-14`, `apps/editor/package.json:14,17-19`
- **Problem:**
  1. `scripts/browser_worker.mjs`, `scripts/vite-app-smoke-worker.mjs`, `scripts/browser_worker_chromium.test.mjs`, and `apps/coworker/test/chat-browser.mjs` import `playwright`, which is only declared in `apps/web-editor/package.json`.
  2. `apps/web-editor/src/WorkspaceShell.tsx:8` imports `../../../packages/design-system/src/tokens.css` without declaring `@rukh/design-system` in `apps/web-editor/package.json`.
  3. `apps/coworker/package.json` declares `@rukh/auth` and `@rukh/coworker-client` (unused directly in `src/`), and `apps/editor/package.json` declares `@rukh/coworker-client` and `@tiptap/*` (unused directly in `src/`, pulled via `../../web-editor/src/*`).
  4. `apps/web-editor` & `apps/editor` mix `@tiptap/core: ^2.27.3` with `@tiptap/react: ^2.10.0` / `@tiptap/starter-kit: ^2.10.0`.
  5. `apps/web` uses React 19 (`^19.0.0`) while Vite apps use React 18 (`^18.3.1`) — intentional legacy isolation, must not leak across workspaces.
- **Severity & confidence:** Medium | High
- **Affected deps:** `package.json` (root, `apps/web-editor`, `apps/coworker`, `apps/editor`), `package-lock.json`
- **Recommended action:** Declare `@rukh/design-system` in `apps/web-editor`, move shared `playwright` devDependency to root if used by `scripts/`, align `@tiptap/*` usage (or prune unused `@tiptap/*` in Phase 03/04), and clean up workspace deps once Phase 04 breaks cross-app imports.
- **Expected benefit:** Eliminates fragile npm hoisting assumptions.
- **Regression risk:** Low–Medium (requires `npm install` + `npm ci` verification).
- **Required verification:** `npm ci && npm test && npm run build`.
- **Target phase:** Phase 04
