---
name: review-code
description: Review the actual Rukh AI source diff for defects and missing checks.
---

# Review code

1. Read `.agents/rules/03-code-quality.md`, `.agents/rules/13-security.md`, and `.agents/rules/14-testing.md`.
2. Inspect `git diff` and the surrounding source. Do not review a summary in place of the diff.
3. Check secrets, owner boundaries, `/api/check` diagnostics, workflow replay, and new files over 250 lines.
4. Report findings with file references. Do not edit unless the user asks for fixes.
