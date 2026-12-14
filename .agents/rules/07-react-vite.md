---
trigger: glob
globs: "**/apps/web/**/*, **/apps/coworker/**/*, **/apps/writing/**/*"
description: "React 18 / Vite frontend architecture, editor state, coworker boundaries, and UX invariants."
---

# React & Vite Frontend Rules

- **React runtime alignment**: Active Vite apps (`apps/web`, `apps/coworker`, `apps/writing`) use **React 18** (`^18.3.1`) and **Vite 6** (`^6.4.6`). Do not introduce React 19-only APIs into Vite apps or `@rukh/*` packages.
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
- **Approved later direction, not this tooling step**: React Router with `Link` and `NavLink` for internal SPA navigation; real anchors for external URLs, downloads, and OAuth redirects; route-level layouts; existing authorization contracts. Do not install the router or change navigation in a foundation step.
- **Component shape**: Export one substantial component per file. Keep a small local props type beside its component. Move shared types to `types/`, pure helpers to `utils/`, static display data to `data/`, and reusable state to `hooks/`. Keep transport out of render functions. Do not declare a React component inside another component.
