---
name: prepare-commit
description: Draft a commit message and file list without committing or pushing.
---

# Prepare commit

1. Read `.agents/skills/git-commit/SKILL.md` and `.agents/rules/16-git-workflow.md`.
2. Inspect `git status` and `git diff`. Exclude secrets, lockfile accidents, and unrelated user edits.
3. Draft a short message that states why the change exists.
4. Stop. Do not run `git commit`, `git push`, or `gh pr create` unless the user explicitly asks in this turn.
