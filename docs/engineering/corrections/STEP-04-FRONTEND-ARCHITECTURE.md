# Step 04 — Frontend architecture

**Date:** 2026-12-14  
**Repository:** `https://github.com/mdrakibali/rukh-ai`  
**Status:** Task 01, shared form components, and Task 02, Zod validation and typed mutations, are complete in the working tree. Later Step 04 tasks were not started.  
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

### Remaining

- Step 02 and Step 03 stay partial.
- Strict ESLint still has 76 baseline errors. `npm run lint` exits 1.
- The web renderer suite still fails. Isolated run: 9 failures. Combined `npm test`: those 9 plus one Fly assertion that passed alone.
- Large Projects, Goals, Automation, Conversation, and Editor workspaces were not migrated. Zustand and TanStack Query were not installed.
- Sheet and Dialog were not migrated into feature screens.
- Task 03, the web app and home migration, was not started. The mutation foundation is in place for that work. Home routes, signed-in workspace navigation, and the renderer failures are still open from earlier steps.
