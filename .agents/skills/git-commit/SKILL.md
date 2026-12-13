---
name: git-commit
description: Draft a clear behavior-focused commit message or create an explicitly authorized local Git commit in Shuddho. Use only when the user asks to draft a commit message or commit changes; do not use to initialize a missing Git repository, push, or open PRs without explicit authorization.
---

# Git Commit

Adapted from Tushar Imran's `git-commit` skill (`zentonest-web`, MIT License; see [LICENSE](LICENSE)).

## When to use / When not to use

- **Use** when the user asks to draft a commit message or stage/commit an explicitly authorized scope inside an existing Git worktree.
- **Do not use** to run `git init` on a non-Git archive workspace, auto-commit unrequested work, bypass hooks (`--no-verify`), or push/create PRs without explicit authorization.

## Required context and rules

- Read `.agents/rules/16-git-workflow.md` and `.agents/rules/13-security.md`.

## Workflow

1. **Verify Git worktree**: Run `git rev-parse --is-inside-work-tree`. If not a Git repository (such as an extracted ZIP snapshot), stop and report that condition immediately—do not run `git init`.
2. **Inspect status & diff**: Check `git status -sb`, `git diff`, and `git log -n 10 --oneline` to match repository conventions and isolate the requested paths from unrelated user changes.
3. **Secret & hygiene check**: Inspect the diff for `.env*` secrets, API keys, build/test temp artifacts, and whitespace errors (`git diff --check`).
4. **Message-only vs. commit**:
   - **Draft only**: Return an imperative subject line (<=72 chars) plus concise body explaining *why*, behavior change, compatibility/flag impact, and verification scope—without staging files.
   - **Authorized commit**: Stage only the authorized paths (`git add -- <paths>`), keep hooks enabled, commit, and verify with `git status -sb` and `git log -1`.

## Verification

- Confirm intended commit scope matches staged files, hooks ran cleanly, and no secrets or untracked noise were committed.

## Failure and blocker handling

- If the tree lacks `.git`, contains ambiguous unrelated changes, or a pre-commit hook fails, stop and report clearly rather than forcing or bypassing checks.

## Output / handoff format

For drafts: return the proposed commit message block. For executed commits: report short commit SHA, subject, staged file list, and remaining working-tree status.
