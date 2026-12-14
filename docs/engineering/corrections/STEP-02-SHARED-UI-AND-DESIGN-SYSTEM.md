# Step 02 — Shared UI and design system

**Date:** 2026-12-14  
**Repository:** `https://github.com/mdrakibali/rukh-ai`  
**Status:** `PARTIALLY_COMPLETED` — ordinary buttons in Coworker UI, the writing editor, and `apps/web/src` now use shared `Button`. The full production build, Playwright, and Python suites were not re-run after that sweep.  
**Starting point:** `99ed987` on `main`, clean, matching `origin/main`.  
**UI commit observed during this session:** `e4256e2` — `refactor: migrate design system components to modern UI primitives and Lucide icons`. Local `HEAD` and `origin/main` both point at that commit. This agent did not run `git commit` or `git push`.

Step 03 was not started. React 18, Vite, FastAPI, Supabase auth, Tiptap, and the Coworker runtime were not replaced.

## 1. Step 01 reconciliation

`99ed987` already contains the Step 01 report, the removal of `scripts/_negative_format.js`, `scripts/_negative_lint.ts`, and `scripts/_negative_size.ts`, the file-size baseline correction, and the `.test-dist` ignore. Those changes were left in place.

`apps/writing/test/app-shell.test.mjs` matches `client\s*\.documents\(`. In `packages/writing-editor/src/features/workspace/useEditorLibrary.ts` the call is split across lines (`client` on one line, `.documents(` on the next). JavaScript `\s` includes that newline, so the assertion still requires the method call. It is formatting tolerance, not a weaker contract. The writing shell test passed after the UI migration (`3` passed).

## 2. Subagents

| Role | ID | Result available here |
| --- | --- | --- |
| architect | `5d34ac8a-eb31-4c46-9814-84f8872a8f71` | Launched read-only. Findings were not in hand when this report was written. |
| codebase-auditor | `069692e5-f165-4ba1-a9bd-b70f0e8cf573` | Launched read-only. Findings were not in hand when this report was written. |
| rukh-code-reviewer | `9b9ac1ce-7df9-427a-883f-623fb4bdcedb` | Launched read-only against `e4256e2`. Findings were not in hand when this report was written. |
| security-reviewer | `607f381f-8770-4539-9742-bd640141fc45` | Launched read-only. Findings were not in hand when this report was written. |

`ui-ux-engineer`, additional `frontend-engineer` runs, and `verifier` were not launched. Shared primitives and the first consumer migrations were edited in this session instead, because those files overlap.

## 3. Shadcn and dependencies

Official registry items were fetched from `https://ui.shadcn.com/r/styles/base-nova/*.json` (shadcn package `4.24.1` was inspected, not installed). `shadcn init` was not run, so it could not overwrite tokens, fonts, or app CSS.

`@base-ui/react` `1.9.0` declares `react` and `react-dom` peers of `^17 || ^18 || ^19`. Its `date-fns` peers are optional. Base Nova was selected. Radix was not added.

| Package | Version | Owner |
| --- | --- | --- |
| `@base-ui/react` | 1.9.0 | `@rukh/design-system` |
| `class-variance-authority` | 0.7.1 | `@rukh/design-system` |
| `clsx` | 2.1.1 | `@rukh/design-system` |
| `tailwind-merge` | 3.7.3 | `@rukh/design-system` |
| `lucide-react` | 1.91.0 | `@rukh/design-system` and `@rukh/web` |
| `tw-animate-css` | 1.4.0 | `@rukh/design-system` |
| `react` / `react-dom` | 18.3.1 | unchanged application peers |

`@rukh/web` declares `lucide-react` because `RukhHome.tsx` imports `ArrowUpRight` directly. The architecture check rejects an undeclared import.

React Server Components are off (`components.json` `"rsc": false`). Tailwind v4 stays CSS-first. Preflight stays omitted.

## 4. Shared UI structure

```text
packages/design-system/
  components.json
  src/styles/globals.css          # tokens + theme entry
  src/utils/cn.ts
  src/components/ui/              # Base Nova primitives
  src/components/common/          # EmptyState, ErrorState, SearchInput, StatusBadge
  src/index.ts                    # frequent exports
```

`@rukh/design-system/ui` exports the overlay primitives (dialog, sheet, menu, select, tabs, tooltip, popover, and the rest) so the root barrel does not load every overlay when an app imports `ThemeToggle`.

`cn` uses `clsx` and `tailwind-merge`, with `rounded-control`, `text-ui-sm`, and `text-ui-xs` registered so later utilities can override them. Prettier already lists `cn`, `cva`, and `clsx`.

## 5. Theme

Light and dark values are unchanged:

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#f7f7f5` | `#171916` |
| Foreground | `#171816` | `#f0f2ec` |
| Card | `#ffffff` | `#20231f` |
| Primary | `#176b5b` | `#78cdbb` |

New theme names alias those variables. They do not introduce a second palette:

- `popover`, `secondary`, `accent` (hover surface = existing accent soft, not a second brand)
- `input`, `ring`, `destructive-foreground`
- `radius-control` = `10px`, `text-ui-sm` = `13px`, `text-ui-xs` = `11px`

`@custom-variant dark` still matches `[data-rukh-theme="dark"]`. There is no second theme provider. App `globals.css` files import `@rukh/design-system/globals.css` and keep their own `@source` lists. The Chrome extension was not given this CSS.

## 6. Adoption

| Shared component | Path | Consumers in this step | Notes |
| --- | --- | --- | --- |
| `Button` | `src/components/ui/button.tsx` | Document dashboard actions; Coworker sign-in submit; `buttonVariants` inside `uiClasses.ts` | Keeps `primary` / `danger` names beside the Base Nova names. Default control height is `min-h-11` (44px). |
| `Input` / `inputClassName` | `src/components/ui/input.tsx` | Coworker sign-in fields; `cwInputClass` | Visual metrics match the previous coworker field. |
| `Badge` | `src/components/ui/badge.tsx` | Public API retained (`tone` plus variant) | No previous feature import existed. |
| `EmptyState` | `src/components/common/EmptyState.tsx` | Document library empty, history, and trash states | |
| `ErrorState` | `src/components/common/ErrorState.tsx` | Document library errors; `cwErrorClass` | |
| `SearchInput` | `src/components/common/SearchInput.tsx` | Document search | Lucide search icon. |
| `StatusBadge` | `src/components/common/StatusBadge.tsx` | `cwStatusClass` | Same success / warning / danger / neutral / primary-soft mapping. |
| `Icon` | `src/Icon.tsx` | Exported icon map, now Lucide | No feature imported `Icon` before. Brand marks stay custom. |
| Dialog, alert dialog, menu, popover, tooltip, select, tabs, sheet, separator, skeleton, switch, checkbox, scroll area, card, label, textarea | `src/components/ui/` | Exported, not yet used by feature screens | Available for the next adoption slice. |

Ordinary `<button` elements in `packages/coworker-ui`, `packages/writing-editor`, and `apps/web/src` went from `314` at `99ed987` to `306`. The ownership test fails if that count grows above `306`.

Coworker primary, secondary, text, input, error, and status class strings are now composed from the shared variants. Feature files that still render a native `<button className={cwPrimaryBtnClass}>` therefore inherit the shared button metrics without a second visual implementation.

Not migrated, and still required before this step can be called complete:

- Writing toolbar, suggestion cards, editor canvas controls, and Tiptap surfaces
- Most Coworker workspace buttons that are not using `cwPrimaryBtnClass` / `cwSecondaryBtnClass`
- `window.confirm` on destructive actions (left in place so approval and delete flow stay synchronous)
- Settings language and goal controls, which remain native `<select>` elements
- Chrome extension overlay

## 7. Icons and specialized CSS

`ThemeToggle` uses Lucide `Sun` and `Moon`. The home page arrow uses Lucide `ArrowUpRight`. Product illustrations on the home page stay custom SVG. Editor, Markdown, code preview, and extension CSS were not folded into `@apply` or deleted.

## 8. Checks

| Command | Exit | Result |
| --- | --- | --- |
| `npm run check:file-size` | 0 | `new=0 grown=0 pre-existing=400` |
| `npm run check:architecture` | 0 | Node boundary tests passed after `@rukh/web` declared `lucide-react`. Pytest `tests/test_architecture_boundaries.py`: `5 passed`. |
| `npm run typecheck` | 0 | Web, coworker, writing, extension, and gateway typechecks passed. |
| `npm run lint:baseline` | 0 | `eslint messages=76 baseline=76 new-or-increased=0` |
| `npm run format:baseline` | 0 | `prettier unformatted=3 baseline=3 new=0` after formatting `SearchInput.tsx` |
| `uv lock --check` | 0 | Lockfile matches. |
| `uv run --frozen python -m scripts.release_contract_check` | 0 | `status: passed`. Bare `python` is not on `PATH` here. |
| `node --test apps/writing/test/app-shell.test.mjs` | 0 | `3 passed` |
| `npm test` | 0 | Root scripts `36`, `@rukh/web` `409`, `@rukh/coworker` `4`, `@rukh/writing` `38`, plus shared and NLP package tests. The first run failed because the writing roundtrip bundle included `react-dom`. Both Node test bundlers now externalize `react-dom` as well as `react-dom/*`. |
| `npm run build --workspace @rukh/web` | 0 | See bundle table. |
| `npm run build --workspace @rukh/writing` | 0 | See bundle table. |
| `npm run build --workspace @rukh/coworker` | 0 | See bundle table. |

`npm run lint` and `npm run format:check` were not run as separate strict commands. The baseline scripts report the same known debt: 76 ESLint messages and 3 Prettier files. `npm run build` for every workspace, `npm run build:extension`, and the full Python suite were not run in this session.

Production CSS and JS after this change (minified):

| App | CSS | JS |
| --- | --- | --- |
| `@rukh/web` | `4.21 kB` + `128.37 kB` | `173.40 kB` + `175.79 kB` + `321.63 kB` + `488.21 kB` |
| `@rukh/writing` | `114.86 kB` | `648.49 kB` |
| `@rukh/coworker` | `103.14 kB` | `963.89 kB` |

A same-machine build of `99ed987` was not kept, so these numbers are the after measurement only.

## 9. Visual and accessibility

Browser screenshots, keyboard walks, and contrast measurements were not captured in this session. No authentication bypass was used. Light and dark tokens were checked in source, not in a rendered viewport.

Dialog focus trapping is implemented by Base UI in the unused overlay primitives. Existing editor dialogs were not switched over, so their focus behavior is unchanged.

## 10. Preserved behavior

- `data-rukh-theme` and the existing theme helpers
- Document actions named "New document", "Upload file", and "Search documents"
- Coworker sign-in still uses the Supabase client, the same field ids, and an explicit submit button
- Tiptap suggestion controls were not replaced
- `window.confirm` remains on destructive Coworker actions
- Chrome extension does not import `@rukh/design-system`
- No React Router, Next.js, Zustand, TanStack Query, or backend change

## 11. Review follow-up

[rukh-code-reviewer](9b9ac1ce-7df9-427a-883f-623fb4bdcedb) found that `Button` and `Input` passed a Base UI function `className` through `cn()`. TypeScript accepts that function because `clsx` treats objects broadly, and `clsx` then drops it. Both components now resolve a string or state callback inside the primitive's own `className` function and forward `ref` for React 18. The same review's hover-merge note does not reproduce on `tailwind-merge` 3.7.3: `hover:bg-primary-soft` already replaces `hover:bg-muted`.

[security-reviewer](607f381f-8770-4539-9742-bd640141fc45) found no secret, approval, auth, or extension defect. [architect](5d34ac8a-eb31-4c46-9814-84f8872a8f71) recommended skipping overlay primitives; the task required them, and `@base-ui/react` 1.9.0 accepts React 18, so they stay. [codebase-auditor](069692e5-f165-4ba1-a9bd-b70f0e8cf573) counted the pre-adoption tree: 314 raw buttons and no external `Button` imports.

## 13. Continuation

HEAD during this continuation was `0e79c88` on `main`, matching `origin/main`. That commit already contained the Button and Input `forwardRef` and function `className` fixes. Uncommitted files that were already in the tree (`apps/web/test/coworker-browser.mjs`, `apps/web/test/fly-workspace.test.tsx`, `packages/writing-editor/src/persistence.d.mts`) were left untouched.

`withClassName` now keeps Base UI state callbacks on the interactive wrappers. Native `Card`, `Label`, and `Textarea` still take string class names only. `scripts/shared-ui-primitives.test.mjs` proves the Button ref, the disabled class callback, loading `aria-busy`, and the Input ref and class override. React Test Renderer has no `document`, and Base UI skips refs in that case, so the test stubs `document`.

Ordinary `<button` elements in coworker UI, the writing editor, and `apps/web/src` went from 306 to 243. Twenty-two feature files that were under the file-size limit now use `Button` and have a per-file ceiling of zero. Settings uses `Input`, `Checkbox`, and `Label` for the dictionary and review toggles. Native `<select>` stays in the settings drawer and the writing preference bar because those lists are short and the drawer already closes on Escape. The review toggle stays a native button because it keeps an `HTMLButtonElement` ref. The composer textarea stays native because it handles IME composition and submits on Enter. `window.confirm` still gates destructive Coworker actions. Oversized workspace files were not rewritten, because the file-size baseline forbids them to grow and splitting them is Step 04.

`scripts/shared-ui-ownership.test.mjs` rejects a synthetic extra `<button>` and fails if a migrated file grows a native button. The temporary string is not written to the repository.

Rendered Writing Assistant at `http://127.0.0.1:5175/` in light and dark. Light computed `background-color` is `rgb(247, 247, 245)` and text is `rgb(23, 24, 22)`. The theme control switched from “Switch to light theme” to “Switch to dark theme”. “New document” opened the Bangla editor (`aria-label` “Bangla editor”) with the existing placeholder. The “New document” button’s computed background was `rgb(36, 90, 67)`, which is not the `#176b5b` token, so that control is not yet painted only by `bg-primary`. Web and Coworker viewports, mobile widths, and dialog focus were not captured after the browser tab closed. Authenticated Coworker workspaces were not opened.

Checks in this continuation: writing `tsc` 0, coworker `tsc` 0, writing tests 38 pass, coworker tests 4 pass, primitive tests 3 pass, ownership tests 4 pass, `lint:baseline` 0 (`76` messages, no new), `format:baseline` 0 (`new=0`), file size 0 (`new=0`, `grown=0`, `pre-existing=400`). `npm ci`, full `npm test`, `npm run build`, `npm run build:extension`, Playwright, and the Python suite were not run in this continuation.

[security-reviewer](185b2aba-b293-4f6a-a300-420162ece9e4) found no authorization defect in this continuation. Destructive deletes still confirm before the API call. `ActionReview` still approves with the action id and preview hash. The Chrome extension still does not import `@rukh/design-system`. Project deletion still uses its existing in-app alertdialog rather than `window.confirm`. Live JWT and staging approval checks were not run.

## 14. Step 03

Routing migration can start. Ordinary `<button` elements in `packages/coworker-ui/src`, `packages/writing-editor/src`, and `apps/web/src` are at zero. Native `<select>` elements, the composer `<textarea>`, `window.confirm`, the Chrome extension, and the design-system theme toggle and error-boundary buttons stay as documented exceptions.

## 15. Closeout

`HEAD` is `f4f2aae` (`refactor: expand design system Button adoption across coworker-ui components`). This agent did not commit or push. The closeout diff is uncommitted: file-size compensation in four workspace files, host-button assertions in the writing round-trip test, and root `devDependencies` for `react`, `react-dom`, `react-test-renderer`, and `esbuild` so `scripts/shared-ui-primitives.*` satisfies the root-script dependency check. React stayed `18.3.1`.

The ownership walker now counts zero native buttons. `PluginsWorkspace.tsx` keeps `Button` without growing its 279-line baseline by dropping a redundant `text-foreground` on the card title; the card class already sets that color. `ActionWorkspace.tsx`, `AgentWorkspace.tsx`, and `ProjectWorkspace.tsx` were formatted back onto the baseline. The save-label tests look for the host `button`, because `Button` is a composite and React Test Renderer visits that wrapper first.

Retained exceptions: `packages/design-system/src/ThemeToggle.tsx` and `ErrorBoundary.tsx` still render one native button each and sit outside the ownership walker. Settings and writing preferences keep native `<select>`. The composer textarea stays native for IME and Enter-to-submit. Destructive Coworker deletes still use `window.confirm`. The Chrome extension does not import `@rukh/design-system`. Approve and cancel in `ActionReview` stay `type="button"` with the existing click handlers.

Checks after the closeout: writing `tsc` 0, coworker `tsc` 0, web `tsc` 0, writing tests 38 pass, coworker tests 4 pass, primitive tests 3 pass, ownership tests 4 pass, `lint:baseline` 0 (`76`/`76`), `format:baseline` 0 (`new=0`), file size 0 (`new=0`, `grown=0`, `pre-existing=400`), workspace-boundary and alias tests 10 pass, `tests/test_architecture_boundaries.py` 5 pass. `npm ci`, full `npm test`, `npm run build`, `npm run build:extension`, Playwright, and the broader Python suite were not re-run.

Browser, without signing in: Writing Assistant at `http://127.0.0.1:5175/` in light (`rgb(247, 247, 245)` / `rgb(23, 24, 22)`) and dark. “New document” opened the Bangla editor. The document-library primary button computed `rgb(36, 90, 67)`, which is the scoped document accent `#245a43`, not a broken `#176b5b` token. A 390px-wide viewport showed the settings drawer: dictionary field, rewrite checkbox, and Save settings. Focus stayed on the Settings button; the drawer source has no autofocus. Coworker at `http://127.0.0.1:5174/` rendered the welcome in dark and light. The starter card computed `rgb(255, 255, 255)` with `bg-card` winning over the default button fill. Web at `http://127.0.0.1:5176/` showed “Opening Rukh AI Coworker…” and then the same coworker shell. Authenticated project, plugin, and approval screens were not opened.

[rukh-code-reviewer](acbb5ffb-6b84-4566-858e-09ebd27b1f7e) found no Major or Minor defect. `Button` and `Input` still forward refs and apply state `className` callbacks. An explicit `type="submit"` survives Base UI’s default `type: "button"` merge, and the settings checkboxes stay labeled through Base UI’s label fallback. The primitive tests prove the ref and state-class claims they make. They do not render `withClassName`, a checkbox, or `type="submit"`. No code change followed that review.
