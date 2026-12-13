---
trigger: model_decision
description: "Apply when inspecting Git state, branching, classifying CI scope, staging, committing, or writing handoff checkpoints."
---

# Git, PR & Handoff Workflow Rules

- **Non-Git workspace guard**: Check `git rev-parse --is-inside-work-tree` before any Git operation. If the workspace is an archive without `.git` metadata (as observed in the initial Phase 01 snapshot), **report that condition** and never initialize (`git init`), publish, or fabricate Git history without explicit user authorization.
- **Authorization boundaries**: Never commit, amend, rebase, push, tag, open/merge a PR, or deploy unless the user explicitly authorizes that specific action. Keep Git hooks enabled and never use `--no-verify`.
- **Clean patch hygiene**: Inspect diffs for unintended files, build outputs, `.env*` secrets, or test artifacts before staging. Check whitespace/line-ending integrity (`git diff --check`).
- **PR CI scope awareness (`scripts/pr_ci_scope.py`)**:
  - `docs`: only `README.md` or `docs/**/*.md` changed -> runs `test-and-build` (doc diff check) + `PR head ancestry`.
  - `frontend`: only `apps/(web-editor|editor|coworker)/(src|test|public)/**` changed -> runs `test-and-build`, `frontend`, `browser-qualification`.
  - `full`: any other path (including `.agents/**`, `packages/**`, `services/**`, `scripts/**`, `package.json`, `pyproject.toml`, `.github/**`) -> triggers full CI including `coworker` and `postgres-18-qualification`.
- **Roadmap vs. engineering tracking**:
  - Product/Coworker feature tasks update `docs/coworker-roadmap/PROGRESS.md` and follow `TASK_TEMPLATE.md`.
  - Codebase architecture/engineering cleanup tasks update `docs/engineering/PROGRESS.md` and follow `docs/engineering/IMPROVEMENT_ROADMAP.md`.
