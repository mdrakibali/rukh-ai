---
trigger: glob
globs: "**/*.css, **/packages/design-system/**/*, **/packages/coworker-ui/src/**/*.tsx, **/packages/writing-editor/src/**/*.tsx, **/apps/web-editor/src/**/*.tsx, **/apps/coworker/src/**/*.tsx, **/apps/editor/src/**/*.tsx"
description: "Rukh AI design system tokens, light/dark themes, Bangla typography, and responsive accessibility rules."
---

# Design System & Accessibility Rules

- **Token source of truth**: Use `@rukh/design-system/tokens.css` (`--rukh-*` CSS variables) and shared primitives (`Button`, `Badge`, `Icon`, `RukhMark`) across `apps/coworker`, `apps/editor`, and `apps/web-editor`. Do not hardcode competing accent colors (note: reconcile legacy `#5b35d5` focus outline in `packages/writing-editor/src/writing.css` toward `--rukh-focus` in future UI cleanup).
- **Theme support**: Support both light (`:root`) and dark (`[data-rukh-theme="dark"]`) surfaces using semantic `--rukh-bg`, `--rukh-surface`, `--rukh-text`, `--rukh-muted`, `--rukh-border`, `--rukh-accent`, and semantic status tokens (`--rukh-success`, `--rukh-warning`, `--rukh-danger`, `--rukh-info`).
- **Multilingual & Bangla typography**: Preserve `--rukh-font-ui` (`system-ui` + `"Noto Serif Bengali"`), `--rukh-font-display` (`"Manrope"`), and `--rukh-font-writing` (`"Noto Serif Bengali", Georgia, serif`) so Bangla conjuncts, vowel signs, and mixed English/RTL text remain legible without clipping.
- **Accessibility & touch targets**: Maintain visible `:focus-visible` states (`var(--rukh-focus)`), accessible names/ARIA labels on icon-only controls, semantic status text (never color alone), and >=44px interactive tap targets on mobile controls.
- **Responsive layout**: Verify layout behavior across canonical viewports documented in `docs/frontend/design-reference/design-tokens.json`: `1440x900`, `1366x768`, `390x844`, and `375x812`. Keep responsive rules in CSS rather than JS resize hacks where possible.
