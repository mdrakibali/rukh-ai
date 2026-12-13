# Phase 03A — Security Hardening & Agent Configuration

**Date:** 2026-12-13  
**Repository:** `https://github.com/mdrakibali/rukh-ai` (`main` at `a9f63bc` + Phase 03A working tree)  
**Scope:** Security hardening (`SEC-01`), agent configuration (`CFG-01`, `CFG-02`, `CFG-03`), and narrow CI syntax coverage (`TST-04`). Zero Phase 03B+ deletions, application refactors, or dependency/lockfile edits were performed.

---

## 1. Git Baseline & Preserved State

- **Branch / HEAD:** `main` at `a9f63bc` (`[ahead 1]` relative to `origin/main` `cea2c21`).
- **Pre-existing user changes:** The `.agents/skills/shuddho-engineering/` updates and Phase 02 audit documents were already committed in `a9f63bc` (`17 files changed`). No user changes were overwritten, discarded, reset, or stashed.
- **Git actions:** Zero commits, pushes, branch changes, or remote mutations were performed.

---

## 2. Finding Resolution Ledger

| ID | Original Evidence | Actual Changes Applied | Verification | Status | Remaining Limitations |
| --- | --- | --- | --- | --- | --- |
| **`SEC-01`** | `.github/workflows/claude.yml:1-28` allowed any external `@claude` commenter to trigger `contents: write`, `pull-requests: write`, `issues: write`, `id-token: write`, `actions: read`, `ANTHROPIC_API_KEY`, and unpinned `anthropics/claude-code-action@beta`. | Disabled `jobs.claude` by default (`if: false`, line 19), reduced `permissions:` to `contents: read` (lines 21–22), documented 4 re-enablement prerequisites (40-char SHA pin, `author_association` gate, prompt-injection sanitization, minimal permissions/secrets), and added [tests/test_claude_workflow_security.py](../../../tests/test_claude_workflow_security.py). | `python3 -m unittest tests/test_claude_workflow_security.py -v` (2 tests passed, 0 failed); `security-reviewer` & `rukh-code-reviewer` reviewed. | **Implemented & Source-Verified** (disabled by default) | `anthropics/claude-code-action@beta` and `actions/checkout@v4` remain in the disabled job body; cannot be re-enabled without online 40-char commit SHA resolution and live GitHub Actions verification. |
| **`CFG-01`** | `.agents/rules/05-fastapi.md:3` had `globs: "**/services/api/**/*.py, **/services/coworker/api.py, **/apps/api/**/*.ts"`, firing FastAPI rules on legacy Node TS files. | Removed `**/apps/api/**/*.ts` from `.agents/rules/05-fastapi.md:3`. TypeScript rules for `apps/api` remain covered by `.agents/rules/06-typescript.md`. | Inspected `.agents/rules/05-fastapi.md` & `06-typescript.md`; `security-reviewer` & `rukh-code-reviewer` confirmed. | **Completed** | None. |
| **`CFG-02`** | `.agents/agents/code-reviewer.md:2` (`name: code-reviewer`) collided with the installed CodeRabbit plugin `code-reviewer` agent. | Renamed `.agents/agents/code-reviewer.md` -> `.agents/agents/rukh-code-reviewer.md` via `git mv`, set `name: rukh-code-reviewer`, and updated [AGENTS.md](../../../AGENTS.md#L93). Global CodeRabbit plugin left untouched. | Native subagent `rukh-code-reviewer` (`3b9958bb`) invoked and executed; link check passed (0 broken links). | **Completed** | Historical Phase 01/02 progress notes still reference the prior filename historically. |
| **`CFG-03`** | `.agents/agents/{architect,codebase-auditor,code-reviewer,security-reviewer}.md` granted `run_command` in YAML `tools:` despite read-only roles. | Removed `run_command` from `tools:` in `architect.md`, `codebase-auditor.md`, `rukh-code-reviewer.md`, and `security-reviewer.md` (leaving `read_file` and `send_message` only), and updated instructions to delegate required commands to `verifier`. Kept `run_command` + `manage_task` on `verifier.md`. | Inspected all 5 agent files; invoked `architect`, `security-reviewer`, `rukh-code-reviewer`, and `verifier` in Phase 03A. | **Completed** | Antigravity frontmatter enforces `tools:` natively, whereas Codex/Claude Code/Cursor treat `.agents/agents/*.md` as prompt guidance only; instructions alone are not a security boundary. |

---

## 3. Native Subagent Execution Log

1. `architect` (`df41d3c7`) — Reviewed Phase 03A scope/boundaries and confirmed strict isolation from Phase 03B+.
2. `debugger` (`8b391b81`) — Implemented `SEC-01`, `CFG-01`, `CFG-02`, `CFG-03`, and `TST-04` edits cleanly.
3. `rukh-code-reviewer` (`3b9958bb`) — Confirmed zero Critical/Major defects and identified 2 Minor test-hardening improvements for `tests/test_claude_workflow_security.py` (subsequently applied).
4. `security-reviewer` (`9ddbcb22`) — Independently verified `SEC-01`, `CFG-01`–`CFG-03`, and `TST-04`/`TST-05` boundaries and documented host-enforcement caveats.
5. `verifier` (`56a0fb5f`) — Executed the full offline JS/TS + Python stdlib test and build baseline after `npm ci`.
