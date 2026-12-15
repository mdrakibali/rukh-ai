# Step 03 — React Router and navigation

**Date:** 2026-12-14  
**Repository:** `https://github.com/mdrakibali/rukh-ai`  
**Status:** `PARTIALLY_COMPLETED`  
**Starting HEAD:** `c43ce50531e22e15e7610c6a3db1c18ff89717a5` on `main`, clean, matching `origin/main`.  
**Observed remote mentioned by the task:** `b3be8102d47738ad8c52d06f3acba6dab8a71b34`. Local `main` is ahead of that commit. This agent did not commit, push, reset, stash, or deploy.

Step 02 stays `PARTIALLY_COMPLETED`. Its shared-UI leftovers stay with Step 04. Routing in this step stays `PARTIALLY_COMPLETED`. Shared form components are recorded separately in [STEP-04-FRONTEND-ARCHITECTURE.md](STEP-04-FRONTEND-ARCHITECTURE.md).

## 1. Router choice

`react-router@7.18.7`. Peers are `react` and `react-dom` `>=18`. Engines require Node `>=20`. The installed React remains `18.3.1`. One package, imported from `react-router`. `react-router-dom` was not added.

Mode is declarative `BrowserRouter`, `Routes`, and `Route`. There is no React Router framework mode, no SSR, and no route loaders. A data router was not required: the editor has no `useBlocker` or `beforeunload` flow, and drafts stay in the existing local persistence. `useBlocker` is not used.

## 2. Ownership

Each Vite app has one `BrowserRouter` in its entry:

- `apps/web` via `apps/web/src/routes/AppRouter.tsx`, re-exported by `WorkspaceShell`.
- `apps/coworker` and `apps/writing` in their `main.tsx` files.

Shared UI does not mount a second router. `AppRouteOwner` publishes the paths that app owns. `AppLink` renders `Link` only for a same-origin owned path. Every other href stays an `<a>`, including another app, an external site, a download, and `target="_blank"`.

Owned sets live in `packages/coworker-ui/src/appNavigation.tsx`:

- Web: `/`, `/coworker/*`, `/fly`, `/writing`, `/workspaces/*`, and the three OAuth callbacks.
- Coworker standalone: `/`, `/coworker/*`, `/fly`, and the OAuth callbacks. `/writing` and `/workspaces` stay document navigations.
- Writing standalone: `/` and `/writing`. `/coworker` stays a document navigation unless that screen is mounted inside the web router.

## 3. Public URLs

`getWorkspaceAppRoute` is unchanged. The web route table matches it:

- `/` opens Coworker when `VITE_COWORKER_ENABLED` is not `"false"`, otherwise the workspace directory.
- `/workspaces/*` is the directory.
- `/writing` is the editor.
- `/coworker` and `/coworker/*` and `/fly` open Coworker.
- `/oauth/google/callback`, `/oauth/microsoft/callback`, and `/oauth/linkedin/callback` open Coworker.
- `/editor` and other unknown paths render the workspace directory. No `/editor` route was added.

Coworker views stay on `?view=` and `/fly`. Aliases in `navigation.mjs` are unchanged. Conversation ids stay `?conversation=` and still require a UUID. Notification `?view=automations` is unchanged.

## 4. URL state

`CoworkerWorkspace` still owns local interaction state. Navigable view and conversation changes call `publishCoworkerLocation`. When `CoworkerHistoryBridge` is mounted, that calls `navigate` and does not also call `pushState`. The bridge notifies the workspace on later location keys. The first key is ignored so the initial load does not look like Back. Project-entry revision increments on an explicit projects click and on POP, not on the PUSH that the click already counted.

When the bridge is absent, `pushState` / `replaceState` and a `popstate` listener remain so existing unit tests that stub `window.history` keep working. Production entries mount the bridge, so the two paths do not run together.

OAuth modules still capture the callback query at import and `replaceState` to `/` before Supabase can treat the code as a sign-in. `AlignRouterWithWindow` then `replace`s the router location to the stripped window URL. Provider redirects still use `location.assign`. They were not replayed in tests.

## 5. Handoff and drafts

`EditorWorkspace` uses `publishCoworkerLocation(..., true)` to drop `artifact_id` after a successful read, and `followAppHref` after a handoff. Same-origin owned paths navigate inside the router. Other origins, and the writing app's unowned `/coworker` path, still assign the document. `target="_blank"` workspace links stay anchors. Draft storage, owner checks, and idempotent handoff calls were not rewritten.

## 6. Deployment

Root `vercel.json` and `apps/web/vercel.json` were not edited. `/backend/:path*` stays before the SPA catch-all. Ports stay 5173, 5174, and 5175.

## 7. Checks in this step

- `tsc` for `@rukh/web`, `@rukh/writing`, and `@rukh/coworker`: exit 0. Root `npm run typecheck`: exit 0.
- File size: `new=0`, `grown=0`, `pre-existing=400`, exit 0.
- Architecture check: exit 0.
- Strict Prettier `format:check`: exit 0. `format:baseline`: exit 0.
- Strict ESLint: exit 1. The first run had 77 messages, one new `jsx-a11y/anchor-has-content` on `AppLink` because the link text was only in a spread. `AppLink` now renders `children` directly. A later `lint:baseline` reported `messages=76`, `baseline=76`, `new-or-increased=0`, exit 0. The remaining 76 are the existing debt.
- `@rukh/web` tests: 412 total, 403 pass, 9 fail, exit 1. The new route tests passed. The 9 failures are not router-history failures:
  - Fly sync tests reach the sync call, then the test renderer tree does not contain the expected “Saved revision” or “workspace changed” text, or an empty imported file is missing. One refresh click throws because the shared Button host calls `preventDefault` on a missing event.
  - Two Fly code-panel tests throw the same `preventDefault` error when `onClick()` is called with no event.
  - Conversation progress expects 3 nodes and sees 9. Grounded file references expect 1 and see 3. Two project-card counts expect 1 and see 2. `react-test-renderer` matches both the shared `Button` and the host node that carries the same class.
- Root `npm test`: 40 pass and 1 fail while Vite was already bound to port 5173. After that listener was stopped, `scripts/vite-dev-server-security.test.mjs` passed 2/2.
- `npm run build`: exit 0. Web JS includes `index` 482.21 kB (gzip 124.66 kB), `EditorWorkspace` 185.92 kB (gzip 52.52 kB), and `WorkspaceNavigation` 282.32 kB (gzip 77.38 kB). Writing `index` 1,002.37 kB (gzip 275.29 kB). Coworker `index` 698.82 kB (gzip 200.84 kB). There is no pre-router production build from this step, so this is not a performance comparison. `build:extension`: exit 0.
- `uv lock --check`: exit 0. `uv run --frozen python -m scripts.release_contract_check`: exit 0.
- `npm ci` was not run again. `node_modules` was already installed, and replacing it would have stopped the dev servers used for the browser check.
- Python `pytest` for the full suite was not run.

Direct browser check after the router was mounted:

- Web `http://127.0.0.1:5173/workspaces`: Writing Assistant changed the URL to `/writing` in the same document. Back returned to `/workspaces` and forward returned to `/writing`. A fresh load of `/fly` opened Coworker. A fresh load of `/editor` showed the workspace directory. At 390px and 768px the directory did not scroll sideways. The theme control switched to dark and offered light again.
- Writing `http://127.0.0.1:5175/`: the app rendered the document library and the Bangla editor. The Coworker link is a real `<a href="/coworker">`. Activating it loaded a new document at `/coworker` on port 5175; the in-page probe was gone. That origin still serves the Writing app.
- Coworker `http://127.0.0.1:5174/`: Fly changed the URL to `/fly` in the same document, and back returned to `/`. The Writing Assistant link is a real `<a href="/writing">`. Activating it loaded a new document at `/writing` on port 5174; the probe was gone. That origin still serves Coworker. The page said account access is not configured, so this was the public sign-in gate, not a signed-in workspace.
- No authenticated workspace was opened. Supabase is not configured in this dev session, and authentication was not bypassed.

## 8. Subagents

- [architect](8381cf0c-22ec-494a-bd32-3144b6be8795) recommended one declarative `BrowserRouter` per Vite app, `AppLink` only for paths that app owns, Coworker views driven from the URL, and full document loads for OAuth starts, cross-origin handoff, downloads, and reloads. It rejected a data router, a second router inside shared packages, and splitting `CoworkerWorkspace.tsx`. The mounted apps follow that shape. `CoworkerHistoryBridge` is the single writer from router location into existing view state; the `popstate` listener runs only when no navigate function is bound. OAuth callback modules still capture the query at import and `replaceState` to `/` once. `AlignRouterWithWindow` then replace-navigates if the router location still shows the callback path.
- [codebase-auditor](19caf7dc-e5ed-4fde-9dba-5d5b1752fa93) inventoried the tree while the new router files were not yet mounted: 41 `<a href` sites, 2 live `pushState` calls, 6 live `replaceState` calls, 1 `popstate` listener, and 7 `location.assign` calls, plus uncalled helpers in `coworkerHistory.ts`. That count is the pre-mount baseline. The later browser check shows web internal navigation no longer reloads the document. The auditor’s retain list still matches the implementation: OAuth provider redirects, GitHub host checks, markdown and citation links, downloads, `target="_blank"`, and Writing-owned apps leaving `/coworker` as a document navigation.
- Follow-up from the architect: `clearCallbackParameters` was still calling `history.replaceState` after the router was mounted, so the address bar could drop `code` and `state` while the router search kept them. It now uses `publishCoworkerLocation(..., true)`, which replace-navigates when the bridge is bound and falls back to `replaceState` otherwise. GitHub authorize and install redirects stay `location.assign` after `safeGitHubRedirect`.
- [rukh-code-reviewer](c95933cc-25fc-401f-ae8d-2f74afa58d90) found no Major or Minor defects. The history bridge notifies listeners after navigation, and `CoworkerWorkspace` only updates view state, so that path does not loop or push a second entry. `/coworker` is an exact route plus `/coworker/*`. `AppLink` stays an anchor outside `AppRouteOwner`. The touched workspace files are at or under the file-size baseline.
- [security-reviewer](195a6d55-4438-45f3-b31a-abc7c2538ffa) found no critical, high, or medium issues. Client navigation stays on this origin. OAuth finish handlers still run once, and the callback routes still render through the existing sign-in gate. One low finding: on the web app, `BrowserRouter` was recording `/oauth/*/callback?code&state` before the lazy Coworker chunk imported the capture modules, so the one-time `code` stayed in the address bar until that chunk ran and then stayed in router memory after `replaceState`. Follow-up: `apps/web/src/main.tsx` now calls `captureProviderCallback()` before `createRoot` on those three paths only. The same modules still capture the query and `replaceState` to `/` once, and `BrowserRouter` then reads `/`. When the Coworker feature flag is off, `/` still mounts Coworker for that page if the capture ran, so the existing finish handler is reached. Other visits do not load those modules early. A unit test sets `/oauth/google/callback?code=one-time&state=abc`, runs the capture, and checks that the address bar search is empty while `hasPendingGoogleCallback()` stays true.
- Residual items left in place: the writing origin does not import the callback strippers, and provider redirect URIs stay pinned to the connecting origin. `isOwnedAppPath` still looks at the pathname only; `sameOrigin` blocks a client transition for `//evil.example/coworker`, and no current caller passes that href. No frontend-engineer or verifier subagent was launched.

## 9. Step 04

Do not treat Step 02 as complete. Do not assume every remaining `<a>`, `location.assign`, or `replaceState` is a defect. OAuth, provider redirects, Fly repository navigation, cross-app links, and the history fallback outside the bridge are intentional.

Task 04, recorded in [STEP-04-FRONTEND-ARCHITECTURE.md](STEP-04-FRONTEND-ARCHITECTURE.md), keeps this router shape. `AppLink` is still the owned-path `Link` and the unowned-path anchor. React Router `NavLink` is not used for Coworker views, because its active match is pathname-only and would mark every `/coworker?view=` link current together. View clicks still prevent the anchor’s default and call the existing `navigateView` or sign-in handler, so that handler remains the one history write. Coworker, Fly, and Writing Assistant do not use that callback; `AppLink` navigates them. `CoworkerGate` subscribes to `subscribeCoworkerLocation` so a signed-out Fly or Coworker navigation re-renders the entry from `window.location`. The `pushState` fallback in `coworkerHistory.ts` remains for tests that mount the workspace without a router. OAuth `replaceState` cleanup was not changed.
