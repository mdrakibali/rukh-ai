---
name: react-vite
description: Develop, debug, or refactor Rukh AI React 18 TypeScript frontends (`apps/web`, `apps/coworker`, `apps/writing`, `@rukh/*`). Use for editor UI, Coworker views, Tiptap suggestion transactions, AbortController/timeout handling, and design-token compliance; do not use for Python FastAPI code (`python-fastapi`).
---

# React & Vite Frontend Engineering

## When to use / When not to use

- **Use** when working in `apps/web/`, `apps/coworker/`, `apps/writing/`, `packages/design-system/`, `packages/auth/`, `packages/coworker-client/`, or frontend CSS/TS tests.
- **Do not use** for backend Python changes (`python-fastapi`) or introducing Next.js or React 19 patterns into the Vite React 18 apps. Use `shadcn` only when a task explicitly adds a primitive to `@rukh/design-system`.

## Required context and rules

- Read `.agents/rules/06-typescript.md`, `.agents/rules/07-react-vite.md`, `.agents/rules/08-design-system.md`, and `docs/frontend/ARCHITECTURE.md`.

## Workflow

1. **Verify target app & package boundaries**: Confirm whether the task affects `apps/web` (production shell), `apps/coworker`/`apps/writing` (split apps), or `@rukh/*`/`@rukh/shared`.
2. **Preserve UX & safety invariants**:
   - Writing editor: preserve Deep AI Review trigger, debounced local check, `AbortController` cancellation for stale requests, explicit AI status chips, UTF-16 span safety & empty-string deletion, apply/dismiss/accept-all, and diagnostics panel.
   - Coworker UI: preserve explicit user dispatch/approval controls, idempotent request keys, snapshot guards against stale A–B–A responses, and token-free URLs.
   - Secrets: never read backend provider keys or expose secrets in `VITE_*`.
3. **Apply design tokens**: Use `--rukh-*` tokens (`@rukh/design-system/tokens.css`), light/dark parity, `Noto Serif Bengali` + `Manrope`, visible focus states, and >=44px mobile touch targets.
4. **Test & build**: Run workspace tests and `tsc --noEmit && vite build`. Check responsive layout across `1440x900`, `1366x768`, `390x844`, and `375x812` when browser checks are available.

## Verification

- `npm run test --workspace @rukh/web` (and `@rukh/coworker` / `@rukh/writing` when touched)
- `npm run build --workspace @rukh/web` (and touched workspaces)
- Report Playwright browser checks separately if Chromium/fixture server is unavailable.

## Failure and blocker handling

- If Playwright Chromium or a backend fixture server is unavailable locally, run all `node` / esbuild unit & component suites and report the unexecuted browser rendering scope explicitly.

## Output / handoff format

Summarize files changed, preserved UX/safety invariants, TypeScript + Vite build status, unit/component test counts, and viewport/browser check status.
