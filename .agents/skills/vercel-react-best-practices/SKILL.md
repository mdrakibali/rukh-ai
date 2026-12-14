---
name: vercel-react-best-practices
description: Apply client-rendered React 18 performance and rendering practices in Rukh AI Vite apps. Use when reviewing data fetching, rerenders, or bundle imports. Excludes Next.js, Server Components, and Server Actions.
---

# React practices for Vite

Adapted for Rukh AI's React 18 Vite clients from public Vercel React performance guidance. Server Component, Server Action, and Next.js cache rules do not apply here and must not be introduced.

## Use

- Start independent browser requests together. Do not wait for one request when the next one does not need its result.
- Keep server state at the network boundary. Do not copy a response into extra client stores without a reason.
- Derive values during render. Store state only when an interaction changes it.
- Move a component that does not need frequent updates outside a parent that rerenders often.
- Import the module a route needs. Avoid a barrel file that pulls unused editor or coworker modules into the first screen.
- Use `fetchWithTimeout` from `@rukh/http` so cancellation covers the response body.

## Do not

- Add `use cache`, React Server Components, or server actions.
- Upgrade to React 19 to follow a newer checklist.
- Change Tiptap transaction ownership or Coworker streaming while "optimizing" renders.

## Verify

Record a before and after measurement before calling a change faster. Use `.agents/skills/performance-optimization/SKILL.md` when the work needs a benchmark.

This skill has no executable scripts.
