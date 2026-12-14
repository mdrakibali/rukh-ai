# Step 01 — Cursor engineering foundation

**Date:** 2026-12-14  
**Repository:** `https://github.com/mdrakibali/rukh-ai`  
**Starting HEAD:** `420debc` (`main`, clean, tracking `origin/main`)  
**Recorded commit:** `33f19f9` — `chore: add code quality baselines, linting, formatting, and architecture checks` (author Md Rakib Ali). `391` files, `+53057 / -13738`. This commit is on `origin/main`.  
**This follow-up is uncommitted:** removal of three temporary negative fixtures that were included in `33f19f9`, the matching file-size baseline correction, `.test-dist` ignores, and this report.

Step 01 did not migrate the application, install shadcn, or change routing, auth, Temporal, or the database.

## 1. Cursor configuration

```text
.cursor/rules/     17 .mdc adapters
.cursor/agents/    11 role prompts
.cursor/commands/  audit-codebase, implement-feature, refactor-feature,
                   review-code, verify-project, prepare-commit
```

Canonical detail stays in `.agents/rules/` and `.agents/skills/`. Each Cursor rule tells the agent to read that file. Adapters use Cursor frontmatter (`description`, `globs`, `alwaysApply`). Antigravity `tools` and `commandExecutionPolicy` keys are not copied into `.cursor/agents/`.

Always applied: project overview, architecture, code quality, security, git workflow. Domain rules attach by glob.

Official Cursor docs say the Agents Window loads `.agents/skills/` and `.cursor/skills/`. This session already listed the existing project skills from `.agents/skills/`, so no second skill copy was added. The four new skills were created after that catalog was loaded, so this same session could not observe them being rediscovered.

Project command files use the documented plugin shape (`name`, `description`, markdown body) under `.cursor/commands/`. A project-command discovery command was not available here, so discovery is not claimed.

## 2. Subagents actually run

Native Task agents:

| Role | ID | Work |
| --- | --- | --- |
| explore | `5559ee6f-e2d0-4e39-b865-d72f2eb80bb4` | Tooling and CI inventory |
| cursor-guide | `c03b9b53-0775-42fb-adc3-1b4a65a4a021` | Rules, skills, agents, and command formats |
| generalPurpose | `c1299f7b-3f8c-4468-9893-a81de5a3a26b` | Zentonest standards at `7d46aae` |

The custom `.cursor/agents/` roles were written for later delegation. This session's Task tool does not expose them as selectable types, so they were not executed. Review roles set `readonly: true`. The verifier leaves `readonly` false because that host flag also blocks the shell commands it must run. The prompt forbids edits. That is an instruction, not a path sandbox.

## 3. Zentonest practices

Adopted, and rewritten for React 18 + Vite + FastAPI:

- PascalCase components and types, camelCase values, `UPPER_SNAKE_CASE` constants.
- `import type`, `unknown` then narrowing, local types stay local.
- Local state first, derived values during render, URL state for shareable selection.
- Semantic tokens, light and dark, keyboard and focus.
- Prettier: semicolons, double quotes, tab width 2, trailing commas, print width 80.
- ESLint flat config: `typescript-eslint` recommended, React Hooks, accessibility, then `eslint-config-prettier`.
- Explicit authorization before commit, push, or deploy.

Excluded: ViNext, Next.js App Router, React Server Components, Server Actions, Cloudflare Workers, D1, `vinext lint`, and Zentonest admin, content, and Figma paths. A Rukh Figma skill was not added. Design-system tokens remain the source of truth.

React Router, Zustand, TanStack Query, and Zod are documented as later choices. They are not installed.

## 4. Skills

Preserved the existing fifteen skills. Added, with no executable scripts:

- `frontend-design`
- `shadcn` (destination only: future primitives inside `packages/design-system`)
- `vercel-react-best-practices` (client React 18 only)
- `web-perf` (frontend measurement; backend measurement stays in `performance-optimization`)

## 5. Dependencies

Installed without `--force` or `--legacy-peer-deps`:

| Package | Version |
| --- | --- |
| eslint / @eslint/js | 9.39.5 |
| typescript-eslint | 8.75.0 |
| eslint-plugin-react | 7.37.5 |
| eslint-plugin-react-hooks | 5.2.0 |
| eslint-plugin-jsx-a11y | 6.10.2 |
| eslint-config-prettier | 10.2.0 |
| globals | 16.5.0 |
| prettier | 3.10.3 |
| prettier-plugin-tailwindcss | 0.6.14 |

ESLint 10 is current, and npm warns that 9.39.5 is unsupported. `eslint-plugin-react@7.37.5` and `eslint-plugin-react-hooks@5.2.0` declare a peer range through ESLint 9. ESLint 10 was not installed, because that would need `--force` or a plugin set that was not verified for React 18. No import plugin was added. `scripts/workspace_boundaries.test.mjs` already rejects cross-app and undeclared imports.

## 6. ESLint and Prettier

`eslint.config.mjs` scopes browser React, shared TypeScript, the Node gateway, scripts, tests, and the Chrome extension. React settings use version `18.3`. Hook rules are errors. `console.info`, `console.warn`, and `console.error` are allowed. The observability logger may use `console.log` because it is the logging implementation. Generated `**/.test-dist/**` is ignored.

`npm run lint` is strict. On 2026-12-14 it exited `1` with `76` errors and `0` warnings.

`npm run lint:baseline` compares per-file rule counts with `config/eslint-baseline.json`. It exited `0`: `76` messages, `0` new or increased.

Remaining strict errors:

| Rule | Count |
| --- | --- |
| `react-hooks/exhaustive-deps` | 31 |
| `@typescript-eslint/no-explicit-any` | 12 |
| `no-control-regex` | 6 |
| `react/no-unescaped-entities` | 5 |
| `jsx-a11y/no-autofocus` | 5 |
| `jsx-a11y/no-noninteractive-element-interactions` | 4 |
| `jsx-a11y/no-noninteractive-tabindex` | 3 |
| `@typescript-eslint/no-unsafe-declaration-merging` | 2 |
| `jsx-a11y/no-static-element-interactions` | 2 |
| `no-empty` | 2 |
| `jsx-a11y/anchor-is-valid` | 1 |
| `jsx-a11y/no-noninteractive-element-to-interactive-role` | 1 |
| `@typescript-eslint/no-empty-object-type` | 1 |
| `@typescript-eslint/no-this-alias` | 1 |

Safe `import type` fixes were applied. Hook dependencies, `any`, and accessibility findings were left as debt rather than rewritten.

Prettier uses the Zentonest options plus `prettier-plugin-tailwindcss`. Stylesheets:

- `apps/web/src/globals.css`
- `apps/coworker/src/globals.css`
- `apps/writing/src/globals.css`
- `packages/design-system/src/tailwind-theme.css` for shared UI packages

`tailwindFunctions` includes `cn`, `cva`, and `clsx` for a later primitive. `.prettierignore` excludes dependencies, build output, `.test-dist`, lockfiles, migrations, `data/`, model artifacts, docs, and Markdown.

A temporary web component `className="text-foreground p-2 border-border bg-background"` formatted to `border-border bg-background p-2 text-foreground`. A package component `border-border bg-background text-foreground` stayed in that order. The probes were deleted.

`npm run format:check` exited `1` with these three files:

- `apps/web/test/coworker-browser.mjs`
- `apps/web/test/fly-workspace.test.tsx`
- `packages/writing-editor/src/persistence.d.mts`

`npm run format:baseline` exited `0` (`3` known, `0` new).

## 7. Import aliases

`@/` is configured only in `apps/web`, `apps/coworker`, `apps/writing`, and `apps/chrome-extension`. Vite matches `/^@\//`, so `@shared` and `@rukh` are unchanged. `apps/api-gateway` has no `@/` alias because NodeNext emit would not rewrite it. Shared packages do not use `@/`.

Representative conversions: `apps/web/src/main.tsx`, `apps/coworker/src/main.tsx`, and `apps/writing/src/main.tsx`.

`scripts/alias-resolution.test.mjs` checks TypeScript and Vite. During `npm test` those three alias tests passed, including the cross-app negative case.

## 8. File size

`npm run check:file-size` counts Prettier-formatted lines for JS/TS/CSS and physical lines for Python. Limit: `250`.

Exclusions: `node_modules`, `dist`, dot directories such as `.test-dist`, coverage, virtualenvs, Alembic migrations, `data/`, and ML checkpoint or model directories.

`config/file-size-exceptions.json` is empty. The inventory is not an exemption. New files over the limit fail. Growth of an inventoried file fails.

Current inventory: `401` files (`apps` 12, `packages` 68, `services` 78, `scripts` 107, `tests` 130, `ml` 4, `shared` 2). Largest: `scripts/cohort_release_ledger.py` at `7740` formatted-equivalent physical lines. The clean run scanned `1041` files and exited `0` (`new=0`, `grown=0`, `exempt=0`).

Isolated fixtures, removed afterward, exited `1` for a new oversized file, a grown inventoried file, a new `any`, and a new Prettier mismatch. `33f19f9` still contains `scripts/_negative_size.ts`, `scripts/_negative_lint.ts`, and `scripts/_negative_format.js`. The working tree deletes them and drops the size fixture from the baseline.

## 9. Commands and CI

`npm run check` is transitional: `lint:baseline`, `format:baseline`, `typecheck`, `check:file-size`, and `check:architecture`. Strict `lint` and `format:check` stay available and currently fail on the debt above.

The frontend CI job runs the transitional JavaScript gates and its timeout is `40` minutes. The full `test-and-build` job runs `check:architecture` when scope is not `docs` or `frontend`. Existing security, coworker, Postgres, and governance jobs are unchanged.

## 10. Verification on 2026-12-14

| Command | Exit | Result |
| --- | --- | --- |
| `npm run lint:baseline` | 0 | 76 = 76, no increase |
| `npm run format:baseline` | 0 | 3 known files, no new file |
| `npm run check:file-size` | 0 | 401 pre-existing, 0 new, 0 grown, 1041 scanned |
| `npm run lint` | 1 | 76 errors, 0 warnings |
| `npm run format:check` | 1 | the 3 baseline files |
| `npm run check:architecture` | 0 | 6 Node tests passed; `5 passed` in `tests/test_architecture_boundaries.py` |
| `npm run typecheck` | 0 | library builds plus app `tsc --noEmit` |
| `npm test` | 0 | root 34, `@rukh/web` 409, `@rukh/coworker` 4, `@rukh/writing` 38; gateway, NLP, and shared scripts passed |
| `npm run build` | 0 | shared packages and Vite apps built |
| `npm run build:extension` | 0 | content, background, and popup bundles built |
| `uv lock --check` | 0 | lockfile matches |
| `uv run --frozen --group ci-runtime-imports python -m scripts.release_contract_check` | 0 | `{"status":"passed","failures":[]}` |

`python -m scripts.release_contract_check` exited `127` because `python` is not on `PATH`. The `uv` command above is the one that ran. This was not a full Python regression suite.

## 11. Remaining debt

- 76 strict ESLint errors, mostly hook dependencies, explicit `any`, and accessibility.
- 3 Prettier files.
- 401 inventoried files over 250 lines. They are not scheduled for splitting in this step.
- ESLint 9 peer ceiling.
- Custom Cursor agents and slash commands are installed, not execution-proven in this session.
- `33f19f9` still contains the three negative fixtures. The working tree removes them, ignores generated `.test-dist`, and updates two formatted line counts (`apps/web/test/coworker-browser.mjs` 950 to 954, `apps/web/test/fly-workspace.test.tsx` 1063 to 1065). That follow-up is not committed.

## 12. Step 02

Step 01 is repository-verified for the tooling foundation. Step 02 can start the shared semantic UI migration inside `packages/design-system`. It should not install shadcn, React Router, Zustand, or TanStack Query until that step explicitly authorizes them.
