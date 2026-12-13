---
trigger: always_on
description: "Core Rukh AI project identity, active vs legacy surfaces, and source-truth rules."
---

# Rukh AI Project Overview

**Rukh AI** (canonical repo `mdrakibali/rukh-ai`) is a multilingual writing platform (with a foundational Bangla engine) and an authenticated AI coworker platform.

## Active vs. Legacy Surfaces

- **Primary production/staging editor**: `apps/web` (React 18, Vite 6, TypeScript, Tiptap), deployed to Vercel with `/backend/*` proxy rewrites.
- **Standalone split frontends**: `apps/coworker` (`@rukh/coworker`) and `apps/writing` (`@rukh/writing`), composing `@rukh/coworker-ui` and `@rukh/writing-editor`.
- **Primary backend API**: FastAPI in `services/api/rukh_api/app.py` (writing endpoints + conditionally mounted `services/coworker/api.py` under `/api/v1`), deployed on Render with `services/coworker/worker.py` (Temporal) and `scripts/sandbox_worker.py` / `scripts/browser_worker.mjs` (isolated workers).
- **Secondary / legacy surfaces**: `apps/api-gateway` (`@rukh/api-gateway`, Node TS gateway) and `apps/chrome-extension` (`@rukh/chrome-extension`). Keep `apps/api-gateway` working where tested by root `npm test` and consumed by `apps/chrome-extension`, without treating it as the active production backend authority. (`apps/web` was retired in Phase 03.)

## Source-Truth Discipline

- Repository source code, `pyproject.toml`, `package.json`, `uv.lock`, `package-lock.json`, and `.github/workflows/ci.yml` govern factual claims.
- Distinguish **implemented**, **repository-verified**, **staging-verified**, **production-qualified**, and **activated** states.
- Keep new coworker, browser, sandbox, skill, and transaction capabilities disabled (`false` / empty allowlists) unless explicitly authorized.
- Never fabricate test passes, staging evidence, provider receipts, or Git state.
