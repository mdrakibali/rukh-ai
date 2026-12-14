---
name: verify-project
description: Run applicable Rukh AI checks and report exact outcomes.
---

# Verify project

1. Read `.agents/skills/testing-verification/SKILL.md` and `.agents/rules/14-testing.md`.
2. Run the commands that match the change. The transitional local gate is `npm run check`.
3. Strict commands are `npm run lint` and `npm run format:check`. They may fail on recorded debt. Say so.
4. For Python slices, run `uv lock --check` and the focused pytest module. Do not call a focused run the full suite.
5. Report every command, exit code, counts, and skipped check. Do not start a deploy.
