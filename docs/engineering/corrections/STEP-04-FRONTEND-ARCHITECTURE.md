# Step 04 — Frontend architecture

**Date:** 2026-12-14  
**Repository:** `https://github.com/mdrakibali/rukh-ai`  
**Status:** Task 01, shared form components, is complete in the working tree. Later Step 04 tasks were not started.  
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

### Remaining

- Step 02 and Step 03 stay partial.
- Strict ESLint still has 76 baseline errors. `npm run lint` exits 1. `lint:baseline` reports no new messages.
- Nine web tests still fail in `react-test-renderer`.
- Feature forms, Zod, mutation hooks, Zustand, and TanStack Query were not started.
- Sheet and Dialog were not migrated into feature screens.
