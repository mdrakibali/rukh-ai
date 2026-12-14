---
name: shadcn
description: Add future shadcn-compatible React primitives only inside @rukh/design-system for Rukh AI. Use when a task explicitly asks for shadcn or a shared primitive. Do not use it to install components during unrelated work.
---

# shadcn-compatible primitives

## Decision

Do not install or generate shadcn components unless the current task explicitly authorizes that migration. Step 01 only records the destination.

## Destination

- Own primitives in `packages/design-system`.
- Do not add `apps/*/src/components/ui` as a second kit.
- Do not add another shared UI package.
- Style with Tailwind CSS v4 and the existing `@theme inline` tokens, including `bg-background`, `text-foreground`, and `border-border`.
- Keep React 18. Do not upgrade React to satisfy a generator.

## When implementation is authorized

1. Read `packages/design-system/src/tailwind-theme.css` and `.agents/rules/08-design-system.md`.
2. Map the primitive's colors to existing `--rukh-*` variables.
3. Export it from the design-system public entry.
4. Confirm Prettier's `tailwindFunctions` already include `cn`, `cva`, and `clsx`.
5. Add a workspace test or story only where the package already has a test runner.

## Do not

- Run an upstream installer that edits unknown files.
- Copy ZentoNest, Base Nova, or another product's component paths.
- Treat this file as permission to migrate existing CSS. That migration is a later step.

This skill has no executable scripts.
