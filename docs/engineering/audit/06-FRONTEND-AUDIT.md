# 06 — Frontend Audit (React, Vite, TypeScript & Design System)

**Scope:** `apps/web-editor`, `apps/coworker`, `apps/editor`, `apps/web`, `apps/chrome-extension`, `packages/design-system`, `packages/auth`, `packages/coworker-client`, `packages/shared`.  
**Verified positive controls:** Zero `VITE_*` secrets in client code; `fetchWithTimeout` + `AbortController` consistently used across `CoworkerClient` (including SSE) and `analyzeText`.

---

## Material Findings

### `FE-01`: Package Boundary Inversion & Cross-App Private Source Imports
- **Location:** `packages/coworker-client/src/index.ts:2`, `apps/coworker/src/App.tsx:1-2`, `apps/coworker/src/main.tsx:4-10`, `apps/editor/src/App.tsx:5-10`, `apps/editor/src/handoff.ts:1`, `apps/web-editor/src/main.tsx:4`, `apps/web-editor/src/WorkspaceShell.tsx:7-13`
- **Problem:** `@rukh/coworker-client` re-exports from `apps/web-editor/src/coworker/client.ts`, and all 3 Vite apps import each other's internal `src/` components, hooks, and CSS.
- **Severity & confidence:** High | High
- **Affected deps:** `@rukh/coworker-client`, `@rukh/coworker`, `@rukh/editor`, `@shuddho/web-editor`
- **Recommended action:** Move canonical `CoworkerClient` into `packages/coworker-client/src/`, shared UI (`ErrorBoundary`, `ThemeToggle`, `theme.ts`) into `@rukh/design-system`, and Coworker workspace views into `@rukh/coworker-ui`.
- **Expected benefit:** Acyclic monorepo packages and independent app builds.
- **Regression risk:** Medium (CSS cascade and lazy chunking).
- **Required verification:** `npm test` & `npm run build` across all 3 Vite apps.
- **Target phase:** Phase 04

### `FE-02`: Oversized `apps/web-editor/src/App.tsx` (2,381 Lines) with Mixed Queue, State, and DOM Coupling
- **Location:** `apps/web-editor/src/App.tsx:142-230` (25+ `useState`, 15+ `useRef`), `562-811` (analysis queue), `837` (`document.querySelector(".editor-highlight-layer")`), `1375-2381` (JSX)
- **Problem:** Single monolith owns editor state, preferences, health/LLM diagnostics, demo mode, request queue/abort, inline popover, settings modal, and suggestion panels, plus direct DOM querying.
- **Severity & confidence:** High | High
- **Affected deps:** `apps/web-editor`, `apps/editor` (`WritingAssistant`)
- **Recommended action:** Extract `useAnalysisQueue`, `useBackendHealth`, `EditorCanvas` (using React `ref`), `SuggestionsPanel`, `SettingsModal`, and `DiagnosticsPanel`.
- **Expected benefit:** Maintainable <250-line modules and isolated queue/abort testing.
- **Regression risk:** Medium (must preserve `requestSequenceRef` / `activeControllerRef` cancellation).
- **Required verification:** `npm run test --workspace @shuddho/web-editor` & `npm run build --workspace @shuddho/web-editor`.
- **Target phase:** Phase 06

### `FE-03`: Empty-String Deletion (`""`) Hidden in Inline Suggestion Popover & `applyAllSafeSuggestions`
- **Location:** `apps/web-editor/src/App.tsx:1386, 1423-1448`, `1950` (`applyAllSafeSuggestions`); `apps/web-editor/src/lib/suggestionAdapter.ts:55-57`
- **Problem:** `getPrimaryReplacement(suggestion)` returns `""` for valid deletion suggestions. In `App.tsx:1423-1448`, `{replacement ? ... : null}` treats `""` as falsy—hiding the `→` indicator and `Apply` button in the inline popover (unlike `SuggestionCard.tsx:46-47` which checks `replacementOptions.length > 0`). `applyAllSafeSuggestions` at `:1950` also filters out `length === 0` replacements. (Confirmed by `code-reviewer`.)
- **Severity & confidence:** High | High
- **Affected deps:** `apps/web-editor/src/App.tsx`, `apps/web-editor/src/lib/suggestionAdapter.ts`
- **Recommended action:** Gate inline popover actions on `getReplacementOptions(suggestion).length > 0` with an explicit `(delete)` label for `""`, and ensure `applyAllSafeSuggestions` supports safe deletion edits.
- **Expected benefit:** Restores empty-string deletion UX invariant across all editor surfaces.
- **Regression risk:** Low.
- **Required verification:** Regression test for `""` deletion in inline popover + `applyAllSafeSuggestions` in `App.test.tsx`.
- **Target phase:** Phase 06 (or early hotfix slice)

### `FE-04`: Oversized `apps/web-editor/src/coworker/client.ts` (1,570 Lines)
- **Location:** `apps/web-editor/src/coworker/client.ts:1-581` (types), `583-650` (HTTP/SSE transport), `651-1570` (~100 methods)
- **Problem:** Monolithic client combining all Coworker domain types, transport, and endpoints.
- **Severity & confidence:** Medium | High
- **Affected deps:** `packages/coworker-client`, `apps/web-editor`, `apps/coworker`, `apps/editor`
- **Recommended action:** Split into `transport.ts`, `types/*.ts`, and domain modules re-exported from `packages/coworker-client`.
- **Expected benefit:** Clean package boundary and readable client modules.
- **Regression risk:** Low.
- **Required verification:** `client.test.ts` + workspace builds.
- **Target phase:** Phase 04 / Phase 06

### `FE-05`: Oversized Workspace Components (`FlyWorkspace.tsx`, `ConversationWorkspace.tsx`, `apps/editor/src/App.tsx`)
- **Location:** `FlyWorkspace.tsx` (1,124L, incl. `dangerouslySetInnerHTML` syntax highlighter at `:131-150,:1059`), `ConversationWorkspace.tsx` (1,093L), `apps/editor/src/App.tsx` (1,053L)
- **Problem:** Each file >1,000 lines mixing API orchestration, local persistence, and UI trees.
- **Severity & confidence:** Medium | High
- **Affected deps:** `apps/web-editor`, `apps/coworker`, `apps/editor`
- **Recommended action:** Extract `useFlySession`, `useConversationStream`, `useEditorLibrary`, and focused subcomponents.
- **Expected benefit:** Smaller testable components; safer `FlyWorkspace` code rendering.
- **Regression risk:** Medium (preserve idempotency keys and `HandoffAttempt`/`SaveAttempt` state).
- **Required verification:** `FlyCodePanel.test.tsx`, `conversationUsability.test.tsx`, `apps/editor/test/*.test.mjs`.
- **Target phase:** Phase 06

### `FE-06`: Missing `AbortSignal` Support on `rewriteText` and `analyzeTone`
- **Location:** `apps/web-editor/src/lib/api.ts:562-596`, `apps/web-editor/src/App.tsx:977` (`handleRewrite`)
- **Problem:** `rewriteText` and `analyzeTone` do not accept `AbortSignal`, and `handleRewrite` does not cancel prior in-flight requests or guard against text changes before `setRewriteResult`.
- **Severity & confidence:** Medium | High
- **Affected deps:** `apps/web-editor/src/lib/api.ts`, `apps/web-editor/src/App.tsx`
- **Recommended action:** Add `{ signal?: AbortSignal }` to `rewriteText`/`analyzeTone` and wire `AbortController` in `App.tsx`.
- **Expected benefit:** Prevents stale rewrite/tone responses overwriting newer editor state.
- **Regression risk:** Low.
- **Required verification:** `api.test.ts` & `App.test.tsx`.
- **Target phase:** Phase 06

### `FE-07`: Design-Token Drift, Hardcoded Hex Colors, and Unused `@rukh/design-system` Primitives
- **Location:** `apps/web-editor/src/styles.css:54` (`rgba(91, 53, 213, 0.22)`), `apps/web-editor/src/coworker/workspace.css:7,38,69-74,116-126,214,220`, `approved-design.css:9-22`, `fly-workspace.css:5-27`, `packages/design-system/src/index.ts:1-4`
- **Problem:** Hardcoded light-mode hex values bypass `--rukh-*` tokens and break dark mode; `Button`, `Badge`, `Icon`, `RukhMark` in `@rukh/design-system` have 0 app callers.
- **Severity & confidence:** Medium | High
- **Affected deps:** `packages/design-system`, `apps/web-editor`, `apps/coworker`, `apps/editor`
- **Recommended action:** Replace hardcoded hex/focus colors with `--rukh-*` tokens and adopt `@rukh/design-system` primitives.
- **Expected benefit:** Consistent light/dark theming and reduced CSS duplication.
- **Regression risk:** Low–Medium (visual check across 4 canonical viewports).
- **Required verification:** Light/dark CSS + Playwright viewport tests.
- **Target phase:** Phase 03 / Phase 06

### `FE-08`: Accessibility Issue in `.editor-highlight-layer` Mirrored Text Overlay
- **Location:** `apps/web-editor/src/App.tsx:1381-1401` (`aria-hidden="false"`, clickable `<span className="inline-issue">`)
- **Problem:** `aria-hidden="false"` exposes duplicate document text to screen readers alongside `<textarea aria-label="Bangla editor">`, and `<span className="inline-issue">` is non-focusable via keyboard.
- **Severity & confidence:** Medium | High
- **Affected deps:** `apps/web-editor/src/App.tsx`
- **Recommended action:** Keep mirrored backdrop `aria-hidden="true"` (render popover via portal/separate accessible region) and keep suggestion actions keyboard-accessible in `SuggestionsPanel`.
- **Expected benefit:** Clean screen-reader output and keyboard navigation.
- **Regression risk:** Low.
- **Required verification:** `App.test.tsx` + keyboard/a11y check.
- **Target phase:** Phase 06
