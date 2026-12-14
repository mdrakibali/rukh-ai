---
name: frontend-design
description: Design Rukh AI React 18 interfaces with Tailwind CSS v4 semantic tokens, shared UI, and accessible keyboard behavior. Use when changing layout, color, typography, or component presentation in apps or packages/design-system.
---

# Frontend design

## When to use

Use for visual and interaction work in `apps/web`, `apps/coworker`, `apps/writing`, `packages/design-system`, `packages/coworker-ui`, and `packages/writing-editor`.

Do not use this skill to install a component kit, replace routing, or redesign a product surface that the task did not name.

## Canonical sources

- `.agents/rules/08-design-system.md`
- `packages/design-system/src/tokens.css`
- `packages/design-system/src/tailwind-theme.css`
- App `globals.css` entries, which import the shared theme and omit Preflight

## Practice

- Style ordinary layout with Tailwind utilities and semantic colors: `bg-background`, `text-foreground`, `border-border`, `bg-primary`, `text-muted-foreground`.
- Put repeated custom values in `--rukh-*` tokens. Keep arbitrary values rare and explain them.
- Reuse `Button`, `Badge`, `Icon`, `RukhMark`, `ThemeToggle`, and `ErrorBoundary` from `@rukh/design-system`.
- Support light and dark through the existing theme attributes.
- Keep Bangla fonts from the token file. Do not clip vowel signs.
- Provide an accessible name, visible focus, and a keyboard path for every control.
- Check `1440x900`, `1366x768`, `390x844`, and `375x812` when the layout changes and a browser is available.

## Out of scope

A Rukh-specific Figma implementation skill is not part of this foundation. The design-system tokens are the source of truth until a Rukh Figma file is explicitly adopted. Do not copy a company-specific Figma-to-code skill.

This skill has no executable scripts.
