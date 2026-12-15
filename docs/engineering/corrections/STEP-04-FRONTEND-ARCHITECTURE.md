# Step 04 — Frontend architecture

**Date:** 2026-12-14  
**Repository:** `https://github.com/mdrakibali/rukh-ai`  
**Status:** `PARTIALLY_COMPLETED`. Task 01, Task 02, and Task 03 are in the working tree. Task 17 audited the tree and did not mark Step 04 complete. Task 03 does not complete the step.  
**Not committed.** This agent did not commit, push, reset, stash, switch branches, or deploy.

Step 02 stays `PARTIALLY_COMPLETED`. Step 03 routing stays `PARTIALLY_COMPLETED`. Signed-in workspace navigation was not re-checked here, and the nine existing web renderer failures remain.

## Shared form components

### Components

New shared pieces live in `@rukh/design-system`:

| Piece | Path |
| --- | --- |
| `Field`, `FieldGroup`, `FieldLabel`, `FieldDescription`, `FieldError` | `packages/design-system/src/components/ui/field.tsx` |
| `FormInput` | `packages/design-system/src/components/common/FormInput.tsx` |
| `FormTextarea` | `packages/design-system/src/components/common/FormTextarea.tsx` |
| `FormSelect` | `packages/design-system/src/components/common/FormSelect.tsx` |
| `FormCheckbox` | `packages/design-system/src/components/common/FormCheckbox.tsx` |
| `FormAlert` | `packages/design-system/src/components/common/FormAlert.tsx` |
| `SubmitButton` | `packages/design-system/src/components/common/SubmitButton.tsx` |
| Form prop types | `packages/design-system/src/types/form.types.ts` |
| `resolveFieldError`, `fieldErrorMessages` | `packages/design-system/src/utils/form-error.ts` |

Reused primitives: `Button`, `Input`, `Textarea`, `Label`, `Checkbox`, and Base UI `Select`. `Textarea` and `Checkbox` now forward a React 18 ref. `Input` and `Button` already did. Sheet, Dialog, and AlertDialog were left in place. They already use Base UI and are suitable for a later mobile sheet or side panel. No generic confirmation component was added. Coworker destructive confirms were not changed. The Coworker composer and the writing editor were not replaced.

### Props and types

`FormFieldError` is `string | string[] | null | undefined`. `resolveFieldError` returns the first non-empty message and does not replace it. `fieldErrorMessages` drops empty strings and keeps every remaining message. An array renders as a list.

`FormInput` and `FormTextarea` take the matching primitive props plus `label`, `hint`, `error`, and a string `className`. `FormInput` also takes an optional Lucide `icon` and `rightSlot`. Password fields get a `type="button"` visibility toggle. `FormSelect` takes `name`, `options` (`{ value, label }`), controlled `value` or `defaultValue`, `onValueChange`, `placeholder`, `required`, and `disabled`. `FormCheckbox` uses Base UI `checked` / `defaultChecked` / `onCheckedChange`, plus `name`, `value`, `label`, `description`, `hint`, and `error`. `FormAlert` variants are `error`, `success`, `warning`, and `info`. `action` is a `ReactNode`, so the design system does not import a router. `SubmitButton` takes `label`, `pendingLabel`, `pending`, and the shared `Button` variant and size props. `pending` comes from the caller. The button does not run a mutation and does not use `useActionState` or `useFormStatus`.

### Accessibility

When `id` is omitted, `useId` supplies one. Two fields without ids do not share an id, and the generated id is not the `name`. The label uses `htmlFor`. Hint and error ids are appended to a caller-supplied `aria-describedby`. A failing field sets `aria-invalid`. `FieldError` uses `role="alert"`. `FormAlert` uses `role="alert"` for errors and `role="status"` for success, warning, and info. Empty alert messages render nothing. `SubmitButton` defaults to `type="submit"`, sets `aria-busy` while pending, and is disabled while pending so a second submit does not fire. The password toggle is `type="button"`. Components do not log field values.

### Public exports

`package.json` exports `./forms` to `src/forms.ts`. That entry is the form API. The root barrel does not re-export it, so importing `Button` does not load the select popup. `Field` is also exported from `./ui` next to `Label`. TypeScript and Vite in `apps/web`, `apps/coworker`, and `apps/writing` resolve `@rukh/design-system/forms` to `packages/design-system/src/forms.ts`. The production web build does not contain the dev fixture string `Shared form fixture`.

### Zentonest patterns adapted

Adapted from `zentonest-web`: field chrome around an input, optional icon, password eye button, select items with a hidden named input, alert role by variant, and a pending submit label. Not copied: `next/link`, server actions, `"use server"`, React 19 form status, database bindings, and Cloudflare config. `FormAlert` takes `action` content instead of an app href. `id` falls back to `useId`, not to `name`.

### React 18

React stays 18.3.1. Refs use `forwardRef`. Base UI Select `name` renders the submitted hidden input. Checkbox `onCheckedChange` is not a native change event. A checked box submits `value` (or the native `"on"` when `value` is omitted). Select popup code still warns under `react-test-renderer` because that renderer is not a real button; the browser renders a combobox.

### Fixture

`apps/web/src/FormFixture.tsx` is mounted only when `import.meta.env.DEV` is true, at `/form-fixture`. Production route matching does not include it. The fixture shows a controlled name, a nickname error, a disabled email, a password field, a textarea, a controlled language select, a checkbox, `FormAlert`, and `SubmitButton`. Submit reads `FormData` in the page and waits 400ms. The password value is not written into the result text. Disabled email is omitted by the browser, which matches native disabled-field submission.

### Verification

`scripts/form-fields.test.mjs` covers label `htmlFor`, unique generated ids, caller `aria-describedby`, `aria-invalid`, input and textarea refs, string and array errors, controlled and uncontrolled input values, password type toggle, select hidden input value `bn`, checkbox name/value/checked state, submit `type="submit"`, pending `disabled` plus `aria-busy`, `type="button"` override, and alert roles.

| Command | Exit | Result |
| --- | --- | --- |
| `npm run lint` | 1 | 76 existing errors, 0 warnings. Strict lint did not pass. |
| `npm run lint:baseline` | 0 | `messages=76 baseline=76 new-or-increased=0` |
| `npm run format:check` | 0 | All matched files use Prettier. An earlier run failed on 12 drifted files, including `CoworkerWelcome.tsx` and several design-system primitives. Those files were formatted, and the check was run again. |
| `npm run format:baseline` | 0 | `unformatted=0 baseline=3 new=0` |
| `npm run typecheck` | 0 | |
| `npm run check:file-size` | 0 | `new=0 grown=0 pre-existing=400` |
| `npm run check:architecture` | 0 | Includes the three-app forms export resolution. |
| `npm test` | 1 | Root script tests, including the new form tests, passed. `@rukh/web` is 412 tests, 403 passed, 9 failed. Those nine are the existing Fly renderer and project/conversation count failures. Writing, coworker, nlp, and shared suites passed. |
| `npm run build` | 0 | Web, coworker, and writing production builds completed. |

Browser, `http://127.0.0.1:5173/form-fixture`:

- Dark theme: labels, required marks, hint text, red nickname error, disabled email, password control, Bangla select, and checkbox were visible on `bg-background`.
- Light theme: the same structure used the light semantic surface. The theme button read “Switch to dark theme”.
- Accessibility tree: Name is required, Nickname is invalid, Email is disabled, Language is a combobox, the password button switches between “Show password” and “Hide password”, and the password value is exposed only while shown.
- Submit: the button name became “Saving profile” with `disabled` and `busy`.
- The select popup did not open from the automated click or ArrowDown. The closed combobox still displayed Bangla. Hidden-input submission is covered by the unit test.
- A focus ring pixel check and the post-timeout success sentence were not captured. The accessibility tree did report `focused` on the password toggle and the language combobox during the session.

## Zod, typed mutations, and error handling

Task 02 adds the reusable validation and mutation foundation. It does not migrate Projects, Goals, Automations, conversations, or the writing editor.

### Zod

Zod `4.6.7` is a direct dependency of `@rukh/http` and `@rukh/web`. `@rukh/http` owns the generic parser. The only product schema in this task is the development profile fixture, owned by `apps/web`.

| Piece | Path |
| --- | --- |
| `ActionResult` | `packages/http/src/action-result.ts` |
| `parseInput`, `fieldErrorsFromZod` | `packages/http/src/validate.ts` |
| `formText`, `formNumber`, `formBoolean` | `packages/http/src/form-values.ts` |
| `normalizeActionError` | `packages/http/src/normalize-error.ts` |
| `useFormAction` | `packages/design-system/src/hooks/useFormAction.ts` |
| Profile schema | `apps/web/src/features/profile/validators/profile.validator.ts` |
| Profile action | `apps/web/src/features/profile/profile.action.ts` |
| Fixture form | `apps/web/src/features/profile/ProfileForm.tsx` |

`ActionResult` is a discriminated union. Success carries `data` and an optional message. Failure carries a safe `message`, optional `fieldErrors`, a `code`, optional `status`, `retryable: false`, and `outcomeUnknown` when a timeout, network loss, or cancellation means the server may already have accepted the mutation. Codes cover validation, authentication, authorization, not found, conflict, invalid request, rate limit, network, timeout, cancellation, server, unknown outcome, and unexpected failure.

`parseInput` uses `safeParse`. Empty paths become the form message. Nested paths use a dot (`address.city`). Several issues for one field stay in order. Text is not trimmed. `formNumber("")` and `" 1"` are malformed, not `0`. A missing checkbox stays `undefined`. `false` stays `false`. `0` stays `0`.

### Errors

`WorkspaceError` still takes message, status, and code. An optional fourth argument stores safe field details (`loc`, `message`, `type`). The name is now `WorkspaceError`. Coworker envelopes `{ error: { code, message } }` keep the same message and code. A writing `422` body `{ error: "request_validation_error", message, detail }` now keeps that message, the string code, and `detail` entries limited to `type`, `loc`, and `msg`. Coworker `422` `fields` locations are attached the same way. Raw rejected input is not copied.

`normalizeActionError` maps `FetchTimeoutError`, `AbortError`, `TypeError`, and `WorkspaceError`. Messages that look like SQL, stack traces, filesystem paths, tokens, or connection strings are replaced with a generic sentence. Nothing in this path logs the form body. Failures are not marked retryable.

### React 18 hook

`useFormAction(action)` returns `execute`, `pending`, `result`, `fieldErrors`, `formError`, `reset`, and `cancel`. A ref blocks a second submit before React re-renders. A generation counter drops a late response after `reset`, `cancel`, or a newer submit. Unmount aborts the signal and skips `setState`. `formError` is hidden when the code is `cancelled`. `pending` is React state, not `useTransition`. The hook does not navigate and does not retry.

The profile fixture at `/form-fixture` validates with Zod, skips the submit function when input is invalid, shows field errors on the shared inputs, shows `FormAlert` for the form message, and disables `SubmitButton` while pending. A nickname of `taken` throws a local `409` `WorkspaceError`. No real API call is made. Entered values are left in place.

### Verification

Commands run from the repository root after the Task 02 edits. HEAD was `081b6de689b47d5e1d2df69734b2e08a8071670d`. Nothing was committed.

| Command | Exit |
| --- | --- |
| `npm ci` | 0 |
| `npm run lint` | 1, 76 baseline errors |
| `npm run lint:baseline` | 0, `eslint messages=76 baseline=76 new-or-increased=0` |
| `npm run format:check` | 0 |
| `npm run format:baseline` | 0, `prettier unformatted=0 baseline=3 new=0` |
| `npm run typecheck` | 0 |
| `npm run check:file-size` | 0. `CoworkerWorkspace.tsx` stayed 1426. |
| `npm run check:architecture` | 0 |
| `npm test` | 1 |
| `npm run build` | 0 |

`npm run lint` is the strict ESLint run. It still fails on the existing 76-message baseline. `lint:baseline` is the growth gate, and it passed.

`npm test` reaches the workspace suites and exits 1. `@rukh/web` run on its own reported 300 tests and 9 failures, all in the existing `react-test-renderer` Fly, conversation, and Projects cases. The combined `npm test` process also failed `Fly stale sync keeps edited code and project switching restores each local draft` (`assert.ok(...includes("workspace changed"))`). That case passed in the isolated web run. The mutation script reported 6 passing tests. The new profile action and `parseInput` cases are in the web runner and were not among the failures. Python regression was not run. The production web build does not contain the string `Shared form fixture`.

Browser check of `http://127.0.0.1:5185/form-fixture` in development: name `R` stayed in the field, the name control became invalid, and the alert read “Check the highlighted fields.” A valid submit showed “Saving profile” with `disabled` and `busy`, then “Profile saved.” Nickname `taken` showed “That nickname is already in use.” and left Name `Rakib` and Nickname `taken` in place. The theme control then read “Switch to dark theme.”

## Task 17 — Final audit

**Verdict:** Step 04 stays `PARTIALLY_COMPLETED`. Step 02 and Step 03 stay `PARTIALLY_COMPLETED`. Step 05 was not started. Zustand and TanStack Query were not installed. Nothing was committed, pushed, or deployed.

[rukh-code-reviewer](f3ee924f-8e35-4c14-8c7a-8c913d145c73) inspected the current frontend source. It confirmed Zod ownership, the React 18 hook, one `BrowserRouter` per Vite app, the dev-only fixture route, no second HTTP client, the Chrome extension boundary, and the new file sizes. It found one fixture defect: `ProfileForm` keeps native `required` and `minLength`, so a normal browser submit can stop before Zod. An earlier automated session still showed the Zod alert for the name `R`. This audit did not add `noValidate` after the measured command run.

### What the source shows

- Feature folders, shared form adoption, and Zod actions stop at the development profile fixture. Projects, Goals, Automations, conversations, Fly, and the editor still live in the large workspace modules.
- `packages/coworker-ui/src` has no raw `<button`. Native `<select>`, the composer `<textarea>`, and `window.confirm` remain in the workspace files named in the Step 02 closeout. The Chrome extension does not import `@rukh/design-system`.
- Each of `apps/web`, `apps/writing`, and `apps/coworker` mounts one `BrowserRouter` from `react-router`. Shared packages do not. `MemoryRouter` appears only in a coworker navigation test.
- `useTransition`, `useActionState`, `useFormStatus`, Zustand, TanStack Query, Axios, and Next.js are absent from the frontend source.
- Sheet exists as a design-system primitive and is not the navigation surface of the large workspaces. At 390px the writing screen exposes an “Open navigation” control.
- `/form-fixture` is registered only when `import.meta.env.DEV` is true. The production web build does not contain `Shared form fixture`.

### Commands

Same working tree, after `npm ci`. Baselines were not enlarged and rules were not suppressed.

| Command | Exit |
| --- | --- |
| `npm ci` | 0 |
| `npm run lint` | 1, 76 errors |
| `npm run format:check` | 0 |
| `npm run typecheck` | 0 |
| `npm run check:file-size` | 0, `new=0 grown=0 pre-existing=400` |
| `npm run check:architecture` | 0 |
| `npm run check` | 0. This uses `lint:baseline` and `format:baseline`, so it passes while strict lint still has 76 errors. |
| `npm test` | 1. `@rukh/web` 300 tests, 291 pass, 9 fail. After that, `@rukh/coworker` passed 4/4 and `@rukh/writing` passed 38/38. The root script still exits 1 because the web suite failed. |
| `npm run build` | 0 |
| `npm run build:extension` | 0 |

The nine failures are the existing renderer cases: five Fly tests, one conversation-progress test, one grounded-answer test, and two Projects tests. There is no `playwright.config`. Playwright coverage that exists is inside the Node suites (`writing-roundtrip`, coworker browser scripts). Those did not get a separate green run after the web suite failed. Python regression was not run.

`CoworkerWorkspace.tsx` stayed 1426 lines. The 400 oversized files stay on the baseline. Splitting them in this pass would not satisfy the 250-line target and would mix behavior changes into the audit.

### Bundles

| App | CSS | JavaScript |
| --- | --- | --- |
| Web | `4.21 kB` and `132.08 kB` (gzip `1.28` / `23.78`) | `index` `482.31 kB` (gzip `124.68`), `EditorWorkspace` `185.94` (gzip `52.54`), `WorkspaceNavigation` `284.33` (gzip `78.04`), plus smaller callback and client chunks |
| Coworker | `106.61 kB` (gzip `19.76`) | `index` `1,005.13 kB` (gzip `275.94`) |
| Writing | `118.37 kB` (gzip `21.36`) | `index` `701.50 kB` (gzip `201.66`) |
| Extension | — | background `5.09 kB`, content `57.72 kB`, popup `5.93 kB` |

The Step 03 note attributed the ~1002 kB chunk to Writing and the ~699 kB chunk to Coworker. This build’s workspace labels are the ones in the table.

### Browser

No sign-in bypass. Account access is not configured, so signed-in conversation streaming, project records, automation configuration, Fly editing, approval actions, and account isolation were not opened.

- Web `http://127.0.0.1:5190/workspaces` showed the directory. Writing Assistant changed the URL to `/writing` in the same document. The document library and Bangla editor opened. “New document” showed the Bangla editor textbox.
- Dark body color on that route was `rgb(23, 25, 22)` with text `rgb(240, 242, 236)`. Light was `rgb(247, 247, 245)` with text `rgb(23, 24, 22)`. At 390px, `scrollWidth` matched `clientWidth`.
- Coworker `http://127.0.0.1:5192/` showed the welcome and “Account access is not configured for this deployment.” Fly changed the URL to `/fly` and the public welcome stayed.
- Writing `http://127.0.0.1:5191/` showed the document library. The Coworker control is an `<a href="/coworker">`.

### Still open

- Strict ESLint: 76 errors. `npm run lint` exits 1.
- 400 inventoried files remain over 250 lines, including the Coworker and editor workspaces and backend modules. That debt is recorded, not cleared.
- Nine web renderer failures.
- Shared forms and Zod cover the development fixture, not the product workspaces.
- Native selects, `window.confirm`, and the composer textarea stay.
- Task 17 recorded that the profile form could lose a short value to native constraint validation before Zod. Task 03 added `noValidate` on that development fixture.
- Step 05 was not started.

## Task 03 — Web home architecture

**Verdict:** Task 03 is `COMPLETED` for the authorized `apps/web` home and fixture slice. Step 04 stays `PARTIALLY_COMPLETED`. Coworker and Writing Editor feature implementations were not refactored. Step 05 was not started. Nothing was committed, pushed, reset, stashed, or deployed.

### Files

Created under `apps/web/src/features/home/`:

- `index.tsx`
- `components/HomeHeader.tsx`, `HomeNavigation.tsx`, `HeroSection.tsx`, `WorkspaceCard.tsx`, `WorkspaceSection.tsx`, `FeatureSection.tsx`, `WorkflowSection.tsx`, `HomeFooter.tsx`, `HomeMarks.tsx`
- `types/home.types.ts`
- `constants/home.constants.ts`
- `data/home.data.ts`

`apps/web/src/RukhHome.tsx` now re-exports the home page so existing `@/RukhHome` imports stay valid. `ProfileForm.tsx` gained `noValidate` on the form. No `utils/` or `hooks/` folder was added. A temporary `WritingStudio.tsx` and a server-render profile test were removed before the final gates. Routes, `AppRouter`, and `globals.css` were inspected and left in place.

### Home size

`RukhHome.tsx` was 468 physical lines. It is now 2 lines. The composition file `features/home/index.tsx` is 20 lines. Extracted files stay under 250: FeatureSection 32, HeroSection 34, HomeFooter 15, HomeHeader 46, HomeMarks 139, HomeNavigation 18, WorkflowSection 50, WorkspaceCard 104, WorkspaceSection 29, types 20, constants 14, data 62.

### Shared UI

Workspace cards use `Card` and `Badge` from `@rukh/design-system`. Header and card actions stay `AppLink` and compose `buttonVariants`. `ThemeToggle` stays the shared control. Ordinary action icons use Lucide `ArrowUpRight`. Coworker, editor, code, and writing marks stay the existing SVG illustrations in `HomeMarks.tsx`. Card spacing uses `gap-0!` and `ring-0` so the Card primitive does not replace the home card layout. Status text uses `bg-transparent!` so Badge does not turn the status line into a pill.

### Data ownership

`home.data.ts` holds navigation items, the three workspace descriptions, the coworker flow steps, and the writing checks. `home.constants.ts` holds the repeated class strings. `home.types.ts` holds `RukhHomeProps` and the home data types. There was no pure helper that earned a `utils/` module.

### Routing

`AppRouter` is unchanged. One `BrowserRouter` remains. `/`, `/workspaces`, `/writing`, `/coworker`, `/fly`, the OAuth callbacks, the lazy routes, and the fallback stay as they were. Internal home links use `AppLink`. The dev fixture stays behind `import.meta.env.DEV`.

### Profile fixture

The form sets `noValidate`. Name and language keep `required` so accessible required semantics remain. A browser submit of name `R` reached Zod: the alert read “Check the highlighted fields.”, the name control was `aria-invalid`, and the value stayed `R`. The save function is only called after `parseInput` succeeds. A following valid submit showed “Saving profile” with `disabled` and `busy`, then “Profile saved.”, and Name stayed `Rakib`. The hook sets `pending` around the whole action, so an invalid submit can show “Saving profile” for one frame before the Zod result. Duplicate clicks are ignored while `inFlight` is set, and the button is disabled for that interval.

### Production exclusion

`/form-fixture` is registered only in development. After `npm run build:web`, a search of `apps/web/dist/assets/*.js` for `Shared form fixture` returned 0 matches.

### Gates

| Command | Exit | Result |
| --- | --- | --- |
| `npm run test --workspace @rukh/web` | 1 | Home tests passed. The same nine Fly, conversation, and Projects renderer failures remain. No new failure was introduced. |
| `npm run build:web` | 0 | Fixture string absent from the JS chunks. |
| `npm run lint` | 1 | 74 errors, down from the Task 17 count of 76, after the Fly preview quotes left JSX text. |
| `npm run lint:baseline` | 0 | `messages=74 baseline=76 new-or-increased=0` |
| `npm run format:check` | 0 | |
| `npm run typecheck` | 0 | |
| `npm run check:file-size` | 0 | `new=0 grown=0 pre-existing=399` |
| `npm run check:architecture` | 0 | |

`RukhHome.tsx` left the oversized inventory because it is now 2 lines. The baseline file was not edited. The pre-existing count dropped from 400 to 399.

### Browser

Checked on `http://127.0.0.1:5193` without signing in. Account-gated workspace behavior was not claimed.

- Desktop `/workspaces` rendered the home heading, three workspace cards, and the workspace navigation.
- Light theme body was `rgb(247, 247, 245)` with text `rgb(23, 24, 22)`. Dark theme body was `rgb(23, 25, 22)`.
- At 390px, `scrollWidth` and `clientWidth` were both 390.
- Writing Assistant, Fly, and AI Coworker changed the URL inside the same document (`/writing`, `/fly`, `/coworker`). History returned to `/workspaces`. The signed-out Coworker shell showed “Sign in to see your conversations.”
- Focusing the Writing Assistant link with `focusVisible` applied a 3px outline. A mouse focus on the theme button did not show a box-shadow, which matches `focus-visible`.
- `/form-fixture` had `noValidate` true. Name `R` produced the Zod alert and stayed in the field. Valid Name `Rakib` saved.

### Still open after Task 03

- Step 04 was not complete at the end of Task 03. Task 04 is recorded below and stays partial for the reasons in that section.
- The nine web renderer failures remain. They were not edited.
- Signed-in conversation, project, automation, Fly editing, and approval screens were not opened.
- Task 05 was not started.

## Task 04 — Shared navigation

**Verdict:** `PARTIALLY_COMPLETED`. The shared sidebar, query-aware links, and mobile Sheet are in the working tree and the signed-out browser checks below passed. Task 04 is not complete: signed-in navigation was not opened, focus did not return to the menu button in the programmatic check, the conversation-list drawer was left in place, and [rukh-code-reviewer](aa9fa888-6218-4847-88cc-bb6cb2e2658f) had not returned a written verdict. Nothing was committed, pushed, reset, stashed, or deployed. Step 02 and Step 03 stay `PARTIALLY_COMPLETED`. Task 05 was not started.

### Layout

`packages/coworker-ui/src/features/navigation/` holds the feature. Public paths `WorkspaceNavigation.tsx` and `WorkspaceNavigationIcon.tsx` re-export it. `navigation.mjs` is still the alias catalog. `appNavigation.tsx` is still the only `AppLink` / `AppRouteOwner` / `CoworkerHistoryBridge`.

- `types/navigation.types.ts` — icon names, destination, and click types.
- `constants/navigation.constants.ts` — primary destinations, workspace destinations, more-tool views, link classes, desktop and sheet classes.
- `utils/navigation-match.ts` — hrefs, active view, modified-click detection.
- `hooks/useCoworkerLocationRevision.ts` — one subscription so signed-out entry re-renders after a router navigation.
- `components/WorkspaceNavLink.tsx`, `WorkspaceSwitcher.tsx`, `NavigationGroup.tsx`, `WorkspaceNavigation.tsx`, `WorkspaceNavigationIcon.tsx`, `SignedOutWorkspaceSidebar.tsx`, `SectionSidebar.tsx`, `MobileNavigationSheet.tsx`.
- `navigation.test.tsx` — query active state, aliases, ownership, one activation, `aria-current`, and one bound publish.

`MobileNavigationSheet` composes `Sheet`, `SheetContent`, `SheetTitle`, and `SheetDescription` from `@rukh/design-system/ui`. The desktop `<aside>` stays outside the sheet and uses `max-[900px]:hidden`. The sheet is the second instance of the same sidebar props, because one React element cannot sit in both trees. Below 900px the aside is hidden. The conversation-list drawer in `ConversationWorkspace` was not converted; that workspace was out of scope.

### Links and history

`WorkspaceNavLink` renders `AppLink`. `active` is passed in. `aria-current="page"` is set only for that destination. An unmodified primary click with `onActivate` calls `preventDefault` and then the callback, so view changes still go through `navigateView` or the signed-out sign-in handler and do not push a second history entry. Coworker, Fly, and Writing Assistant have no `onActivate`, so `AppLink` is the writer. Modified clicks are left to the browser. `disabled={false}` is forwarded because the signed-out Projects test reads that prop on the node that also carries `rukh-design-nav-link`.

`CoworkerGate` does not call `useLocation`, because its unit tests render it without a router. `useCoworkerLocationRevision` subscribes to `subscribeCoworkerLocation`. When the bridge is bound, that subscription is the listener set. When `window.addEventListener` is missing, as in the gate test stub, the subscription no-ops. A direct load of `/fly` and an in-app Fly activation both show the Fly entry and `aria-current` on `/fly`. Back returns to `/` and the coworker welcome. Forward returns to `/fly`.

### Icons and ownership

Ordinary navigation icons go through `@rukh/design-system` `Icon` (Lucide), including `chat`, `layout`, `grid`, `chevron-right`, and `panel-left`. `sliders` and the three arrows stay small SVG fallbacks. `RukhCompanionMark` is unchanged. `packages/coworker-ui` does not depend on `lucide-react` directly.

Web `AppLink` to `/coworker` is a router link (`data-discover="true"`). On the writing origin, `/coworker` and `/fly` stay plain anchors. On the coworker origin, `/writing` stays a plain anchor. `followAppHref` is still used when the writing library selects a coworker view.

### Size

| File | Before | After |
| --- | --- | --- |
| `CoworkerWorkspace.tsx` | 1426 | 1276 |
| `CoworkerEntry.tsx` | 429 | 316 |
| `CoworkerGate.tsx` | 564 baseline | 561 |
| `EditorWorkspace.tsx` | 1252 | 1238 |
| `EditorLibrarySidebar.tsx` | 349 | 179 |

`EditorLibraryFiles.tsx` is 241 lines. New navigation files are under 250. `npm run check:file-size` exited 0: `new=0 grown=0 pre-existing=398 exempt=0 scanned=1130`. The previous Task 03 count was 399.

### Gates

| Command | Exit | Result |
| --- | --- | --- |
| `npm run lint` | 1 | 71 errors. The Task 03 count was 74. This is not a clean lint. |
| `npm run lint:baseline` | 0 | `messages=71 baseline=76 new-or-increased=0` |
| `npm run format:check` | 0 | |
| `npm run typecheck` | 0 | Web, coworker, writing, and the extension `tsc --noEmit` calls completed. |
| `npm run check:file-size` | 0 | `pre-existing=398` |
| `npm run check:architecture` | 0 | 10 Node tests and 5 Python tests passed. |
| `npm run test --workspace @rukh/coworker` | 0 | 4 passed. |
| `npm run test --workspace @rukh/writing` | 0 | 38 passed, after the round-trip bundle gained the same `createRequire` banner the web runner uses for Base UI. |
| `npm run test --workspace @rukh/web` | 1 | Final run: 309 registered, 300 passed, 9 failed. The 9 are the existing Fly sync, Fly panel, conversation, and Projects renderer failures. An uncaught `sessionStorage.getItem` after a test ended stopped the runner before the writing-editor cases in this script were registered. An earlier run in the same session, before the location subscription, registered 424 tests (413 passed, 11 failed); the two extra failures were the signed-out Projects and signed-out navigation assertions, which passed in the final run. |
| `npm run build:web` | 0 | |
| `npm run build:coworker` | 0 | Chunk-size warning only. |
| `npm run build:writing` | 0 | Chunk-size warning only. |

### Browser

Signed-out only. Supabase is not configured. No authenticated workspace was opened.

- Coworker `http://127.0.0.1:5203/`: desktop sidebar showed Coworker current. Fly went to `/fly`, the heading became “Build, run and review code.”, and Fly was `aria-current`. Back returned to `/` and the coworker welcome. Forward returned to `/fly`. Writing Assistant is an `<a href="/writing">` without `data-discover`.
- At 390px, overflow was 0. “Open navigation” controls `rukh-entry-navigation`. The sheet title was “Workspace navigation”, and Projects inside the dialog navigated to `/coworker?view=projects` with the projects entry and the private-projects alert. Escape set `aria-expanded` back to false and the dialog left the document. Focus was not observed back on the menu button.
- Writing `http://127.0.0.1:5202/`: Writing Assistant was current. `/coworker` and `/fly` had no `data-discover`. Dark body `rgb(23, 25, 22)` / text `rgb(240, 242, 236)`. Light body `rgb(247, 247, 245)` / text `rgb(23, 24, 22)`. At 390px the library sheet opened with title “Workspace navigation” and closed after Escape.
- Web `http://127.0.0.1:5201/workspaces`: the AI Coworker link is a router link. `/coworker` rendered the signed-out shell and “What shall we work on today?”. Back returned to `/workspaces`. At 768px the desktop aside was `display: none`, the menu button was present, and overflow was 0.

### Review

[architect](12d2f534-a088-4a28-a965-02c3e9946b72) placed the feature under `packages/coworker-ui`, rejected `NavLink` for query views, and required one history write per click. The implementation follows that history rule by letting `navigateView` or the sign-in handler write for view clicks, and letting `AppLink` write for Coworker, Fly, and Writing. The architect’s single mounted child was not used: the desktop aside and the sheet each render the sidebar, with the aside hidden below 900px. [rukh-code-reviewer](aa9fa888-6218-4847-88cc-bb6cb2e2658f) found one Major defect: More tools stayed closed when Agent, Browser, Drafts, Transactions, or Negotiations was current, so the active link was not exposed. The Workspace group had the same first-render-only open state. Both groups now open when their destination becomes current. The same review asked for the Coworker sheet to close at the desktop breakpoint, for the writing library ids to exist once, and for the menu button to stay outside `aria-hidden`. Those three are in place. It did not find a double-history bug. Remaining review notes: the collapsed brand is still a link, signed-out Settings stays in the signed-in footer only, and `layout` and `grid` share one Lucide glyph. No frontend-engineer, ui-ux-engineer, or verifier subagent was launched. The gates and browser checks above were run in this session.

### Still open after Task 04

- Strict ESLint has 71 errors. The file-size inventory still has 398 files over 250 lines.
- The nine Fly, conversation, and Projects renderer failures remain.
- Signed-in sidebar, project, conversation, and approval navigation were not verified.
- Menu-button focus restoration after the sheet closes was not confirmed.
- The conversation mobile list is still its own drawer.
- The web test script did not register its writing-editor cases on the final runs because a late `sessionStorage.getItem` aborted the runner.
- Task 05 was not started.
