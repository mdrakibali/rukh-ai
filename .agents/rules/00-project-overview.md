---
trigger: always_on
description: "Core Shuddho / Rukh AI project identity, active vs legacy surfaces, and source-truth rules."
---

# Shuddho / Rukh AI Project Overview

Shuddho (evolving into Rukh AI) is a multilingual writing platform (with a foundational Bangla engine) and an authenticated AI coworker platform.

## Active vs. Legacy Surfaces

- **Primary production/staging editor**: `apps/web-editor` (React 18, Vite 6, TypeScript, Tiptap), deployed to Vercel with `/backend/*` proxy rewrites.
- **Standalone split frontends**: `apps/coworker` (`@rukh/coworker`) and `apps/editor` (`@rukh/editor`), sharing `@rukh/auth`, `@rukh/coworker-client`, and `@rukh/design-system`.
- **Primary backend API**: FastAPI in `services/api/shuddho_api/app.py` (writing endpoints + conditionally mounted `services/coworker/api.py` under `/api/v1`), deployed on Render with `services/coworker/worker.py` (Temporal) and `scripts/sandbox_worker.py` / `scripts/browser_worker.mjs` (isolated workers).
- **Secondary / legacy surfaces**: `apps/web` (`@shuddho/web`, Next.js 15 / React 19), `apps/api` (`@shuddho/api`, Node TS gateway), and `apps/chrome-extension` (`@shuddho/chrome-extension`). Keep them working where tested by CI (`apps/web` and root `npm test`), but do not treat them as the active production editor or backend authority.

## Source-Truth Discipline

- Repository source code, `pyproject.toml`, `package.json`, `uv.lock`, `package-lock.json`, and `.github/workflows/ci.yml` govern factual claims.
- Distinguish **implemented**, **repository-verified**, **staging-verified**, **production-qualified**, and **activated** states.
- Keep new coworker, browser, sandbox, skill, and transaction capabilities disabled (`false` / empty allowlists) unless explicitly authorized.
- Never fabricate test passes, staging evidence, provider receipts, or Git state.
