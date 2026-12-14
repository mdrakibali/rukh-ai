---
name: refactor-feature
description: Behavior-preserving refactor of one Rukh AI feature using the safe-refactoring skill.
---

# Refactor feature

1. Read `.agents/skills/safe-refactoring/SKILL.md`, `.agents/skills/codebase-design/SKILL.md`, and `.agents/rules/15-refactoring-cleanup.md`.
2. Record the current behavior and the checks that prove it.
3. Move code along an existing seam. Do not change API payloads, Temporal replay, or editor offsets.
4. Review the diff against `.agents/rules/03-code-quality.md`. Do not mechanically split files.
5. Re-run the same checks and report any behavior difference.
