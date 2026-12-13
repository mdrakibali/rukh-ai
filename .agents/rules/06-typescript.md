---
trigger: glob
globs: "**/*.ts, **/*.tsx, **/*.mts, **/*.mjs, **/tsconfig*.json"
description: "Strict TypeScript rules, workspace boundaries, UTF-16 span offsets, and network safety."
---

# TypeScript Engineering Rules

- **Strict compiler baseline**: Respect `tsconfig.base.json` (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `target: ES2022`, `moduleResolution: Bundler`). Never weaken compiler strictness or introduce `any` at typed boundaries; start with `unknown` and narrow explicitly.
- **Workspace boundaries**:
  - Import shared writing contracts/fixtures via `@shared/*` or `@shuddho/shared`, and shared UI/auth/client primitives via `@rukh/design-system`, `@rukh/auth`, and `@rukh/coworker-client`.
  - Never import private internals directly across `apps/*` boundaries.
- **Unicode & UTF-16 offset safety**: JavaScript strings use UTF-16 code units while Python indexes Unicode code points. Always preserve explicit UTF-16 offset conversion (`packages/writing-editor/src/lib/` / `@shuddho/shared`) and empty-string deletion support when adapting or applying suggestions.
- **Network & timeout discipline**: Use `fetchWithTimeout` (or equivalent abort-bounded fetch) so timeouts and `AbortController` cancellations cover the **entire response body stream**, not only HTTP headers.
- **Prototype & JSON safety**: Validate parsed JSON structures and avoid prototype-pollution patterns when mapping dynamic keys or HTML/editor attributes.
- **Module hygiene**: Keep shared packages (`packages/*`) lightweight, tree-shakeable, and free of backend secrets or server-only APIs.
