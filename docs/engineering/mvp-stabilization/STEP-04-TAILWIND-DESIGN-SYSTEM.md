# Rukh AI — MVP Stabilization Step 04: Tailwind CSS v4 Migration & Frontend Design System Standardization

**Date:** 2026-12-13  
**Git Baseline:** `main` at `632ee47` (`origin/main` = `git@github.com:mdrakibali/rukh-ai.git`). Zero commits, pushes, resets, or deployments were executed.  
**Tailwind Version:** `tailwindcss@4.3.5` + `@tailwindcss/vite@4.3.5` installed in `apps/web`, `apps/writing`, and `apps/coworker` (React `18.3.1` and Vite `6.4.6` preserved).

---

## 1. Shared Semantic Theme & Vite Integration

- **Canonical Theme Owner (`packages/design-system/`):**
  - [tokens.css](../../packages/design-system/src/tokens.css): Preserves all `--rukh-*` light (`:root`, `#f7f7f5` bg, `#ffffff` surface, `#171816` text, `#e3e3de` border, `#176b5b` accent) and dark (`[data-rukh-theme="dark"]`, `#171916` bg, `#20231f` surface, `#f0f2ec` text, `#373d35` border, `#78cdbb` accent) tokens, adds `--rukh-accent-foreground` (`#ffffff` light / `#171916` dark) for accessible primary-button contrast, and wraps base resets inside `@layer base`.
  - [tailwind-theme.css](../../packages/design-system/src/tailwind-theme.css): Defines `@custom-variant dark (&:where([data-rukh-theme="dark"], [data-rukh-theme="dark"] *));` and `@theme inline` mapping `--color-{background,foreground,card,card-foreground,primary,primary-foreground,muted,muted-foreground,border,destructive,success,warning,info}` and `--font-{sans,display,writing}` dynamically to `--rukh-*`.
  - [package.json](../../packages/design-system/package.json): Exports `./tailwind-theme.css` cleanly without coupling `@rukh/design-system` to `tailwindcss`.
- **Vite & Monorepo Source Detection:**
  - Added `tailwindcss()` to `apps/web/vite.config.ts`, `apps/writing/vite.config.ts`, and `apps/coworker/vite.config.ts` while preserving `react()`, `@shared` alias, `/backend` proxy, `fs.allow`, and ports (`5173`/`5174`/`5175`).
  - Created `src/globals.css` in `apps/web`, `apps/writing`, and `apps/coworker` with `@layer theme, base, components, utilities;`, Google Fonts `@import` at the top (zero CSS optimizer warnings), `tailwindcss/theme.css`, `@rukh/design-system/{tokens,tailwind-theme}.css`, and `tailwindcss/utilities.css` scoped with `source("../src")` + explicit `@source` paths to consumed `packages/*/src` (`@source not "**/*.test.*"`).
  - **Preflight & Cascade:** Omitted `tailwindcss/preflight.css` to protect Writing editor overlays, Tiptap contenteditable, and Markdown prose headings/lists/forms.
- **Chrome Extension Decision:** Excluded `apps/chrome-extension/` from Tailwind CSS v4 so `IssueOverlay` Shadow DOM (`overlay.ts`) and MV3 popup (`popup.html`) remain self-contained with zero host-page style collisions and strict MV3 CSP compliance.

---

## 2. Migrated Components & Retained Specialized CSS

- **Migrated Surfaces:**
  - `packages/design-system/src/ErrorBoundary.tsx`: Removed static `style={{...}}` props in favor of semantic Tailwind utilities (`p-6 font-sans text-foreground bg-background`, `whitespace-pre-wrap`, `text-destructive`).
  - `apps/web/src/RukhHome.tsx`: Added semantic Tailwind utilities (`bg-background text-foreground font-sans`, `bg-card border-b border-border`) while preserving `rukh-home.css` responsive grid and breakpoints.
  - `packages/writing-editor/src/features/assistant/SettingsDrawer.tsx`: Added semantic utilities (`bg-card text-foreground border-l border-border`, `flex items-center justify-between gap-2`) while preserving editor geometry and test hooks.
  - Note: Preserved exact `className="rukh-login-page"` prop in `packages/coworker-ui/src/CoworkerGate.tsx` required by `CoworkerGate.test.tsx`.
- **Retained Specialized CSS (Technical Justification):**
  - Writing editor mirrored highlight overlay & textarea (`packages/writing-editor/src/styles/assistant/canvas.css`, `studio-canvas.css`) for exact glyph/caret/underline parity.
  - Fly syntax-highlighted code editor & HTML preview (`packages/coworker-ui/src/fly-workspace.css`).
  - Markdown prose (`packages/coworker-ui/src/markdown-message.css`), Browser takeover coordinate surface (`workspace.css`), and approved Figma palettes (`approved-design.css`).

---

## 3. CSS & Bundle Measurements (Before vs. After)

| Metric | Before | After |
| --- | ---: | ---: |
| CSS files (`apps/` + `packages/`) | `35` (`33` `.css` + `2` extension) | `39` (`33` + `3` `globals.css` + `tailwind-theme.css` + `2` ext) |
| Raw CSS lines / bytes | `5,878` lines / `295,522` B | `5,935` lines / `297,808` B |
| `apps/web` dist CSS (raw / gzip) | `180K + 74K` / `42,552` B gzip | `183K + 74K` / `43,308` B gzip |
| `apps/writing` dist CSS (raw / gzip) | `95K` / `15,799` B gzip | `99K` / `16,617` B gzip |
| `apps/coworker` dist CSS (raw / gzip) | `178K` / `30,330` B gzip | `179K` / `30,775` B gzip |

---

## 4. Visual Regression & Final Verification

- **Playwright Chromium Visual Comparison:** Captured `36` pre-migration and `36` post-migration screenshots (`6` routes × `3` viewports `390x844`/`768x1024`/`1440x900` × `2` themes `light`/`dark`) against GPU-free `uvicorn` + Vite previews: **`0` console errors, `0` page errors, `0` failed requests, `0` horizontal overflows, and `0` computed background/foreground/viewport geometry diffs**.
- **Regression Suites:** `npm ci` / `npm test` (`482+` Node tests across root + all workspaces), `npm run build` (all 9 workspaces + Chrome Extension `dist/`), `uv lock --check`, `uv run --frozen --group ci-runtime-imports pytest` (`272 passed`), `--extra coworker` (`26 passed`), and `scripts.release_contract_check` (`passed`) all green.
- **Remaining Blockers:** Unresolved 95,712-entry lexicon license (`runtime_words.csv`), `4.07%` held-out spelling recall, absent `torch`/ML checkpoints, and unavailable live PostgreSQL/Temporal/LLM services.
