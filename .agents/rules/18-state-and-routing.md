---
trigger: model_decision
description: "Future React Router, URL state, and client-state ownership. Do not install the libraries during tooling setup."
---

# State Management and Routing

These rules describe the approved direction. Do not install React Router, Zustand, TanStack Query, or Zod in a foundation step, and do not move SSE, editor state, authentication, or API ownership while documenting them.

## Routing

- Use the installed React Router 7 `BrowserRouter` for internal navigation. Each Vite app has one provider.
- Use `Link` for routes that provider owns. Use a normal anchor for external sites, downloads, OAuth redirects, and other applications.
- Keep route files as layouts and composition. Put feature behavior in the owning feature module.
- Preserve the current authorization checks.

## State

- Use component state for state that one interaction owns.
- Lift state only to the nearest parent that renders every consumer.
- Derive values during render.
- Put shareable selection in the URL.
- Add Zustand only when several distant parts of one feature must share client state that React state cannot carry cleanly.
- Add TanStack Query only for server state that needs caching, refetch, or mutation status.
- Validate unchecked browser input with Zod where a schema helps. Keep FastAPI boundaries on Pydantic.
