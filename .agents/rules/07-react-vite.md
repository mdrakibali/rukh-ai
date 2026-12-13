---
trigger: glob
globs: "**/apps/web-editor/**/*, **/apps/coworker/**/*, **/apps/editor/**/*, **/apps/web/**/*"
description: "React 18 / Vite frontend architecture, editor state, coworker boundaries, and UX invariants."
---

# React & Vite Frontend Rules

- **React runtime alignment**: Active Vite apps (`apps/web-editor`, `apps/coworker`, `apps/editor`) use **React 18** (`^18.3.1`) and **Vite 6** (`^6.4.6`). Keep legacy `apps/web` (Next.js 15 / React 19) isolated; do not leak React 19-only APIs into Vite apps or `@rukh/*` packages.
- **Writing editor UX invariants**:
  - Provide Deep AI Review trigger, explicit loading indicator, debounced quick local checks, and `AbortController` cancellation for stale/superseded requests.
  - Render explicit AI status states (Ready, Checking, Complete, Warning, Error) and never show a confusing empty/clean result when AI failed.
  - Group suggestions clearly (Spelling, Grammar, Clarity, Fluency, Style), support apply/dismiss/accept-all safely against live text edits, preserve corrected text preview, and keep the Developer diagnostics panel accurate without sticky/stuck UI states.
- **Coworker UI safety boundaries**:
  - Saving a conversation message must never auto-dispatch an Agent run; starting runs, accepting task briefs/automations, and approving external actions require explicit user controls.
  - Never fabricate assistant messages or provider receipts; render actual status, phases, plans, and artifacts from `/api/v1/*`.
  - Use explicit client request keys and snapshot guards so late/rejected responses or A–B–A draft edits cannot corrupt the active draft or duplicate admissions.
  - Keep tokens out of URLs; support plain-text/Markdown artifact opening in Editor and download for binary formats.
- **Backend-only credentials**: Never place `DEEPSEEK_API_KEY`, `GOOGLE_API_KEY`, or backend model selection in `VITE_*` env vars. Default production API calls use the same-origin `/backend` proxy.
