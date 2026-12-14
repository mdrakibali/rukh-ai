---
name: shadcn
description: Add future shadcn-compatible React primitives only inside @rukh/design-system for Rukh AI. Use when a task explicitly asks for shadcn or a shared primitive. Do not use it to install components during unrelated work.
---

# shadcn-compatible primitives

## Decision

Shared primitives live in `packages/design-system`. The installed kit is shadcn Base Nova on `@base-ui/react` 1.9.0, which declares React 18 support. React Server Components stay off. Do not add `packages/ui` or `apps/*/src/components/ui`.

## When implementation is authorized

1. Read `packages/design-system/src/tailwind-theme.css` and `.agents/rules/08-design-system.md`.
2. Map colors to existing `--rukh-*` variables. Do not copy another product's palette.
3. Export frequently used controls from `src/index.ts`. Export overlay primitives from `@rukh/design-system/ui` so the root barrel does not load every dialog.
4. Keep Prettier `tailwindFunctions` set to `cn`, `cva`, and `clsx`.
5. Preserve `data-rukh-theme`. The Tailwind `dark` variant already points at that attribute.

## Destination

- Own primitives in `packages/design-system`.
- Do not add `apps/*/src/components/ui` as a second kit.
- Do not add another shared UI package.
- Style with Tailwind CSS v4 and the existing `@theme inline` tokens, including `bg-background`, `text-foreground`, and `border-border`.
- Keep React 18. Do not upgrade React to satisfy a generator.

## Do not

- Run an upstream installer that overwrites `tokens.css`, app CSS entrypoints, or package exports.
- Copy another product's palette or component paths.
- Mix Base UI primitives with a second Radix implementation.
- Put Shadcn global styles or Tailwind Preflight into the Chrome extension.

This skill has no executable scripts.
