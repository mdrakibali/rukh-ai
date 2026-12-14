---
name: audit-codebase
description: Read-only audit of Rukh AI boundaries, file size, and unused surface area.
---

# Audit codebase

1. Read `.agents/skills/codebase-audit/SKILL.md`, `.agents/rules/01-architecture.md`, `.agents/rules/02-folder-structure.md`, and `.agents/rules/03-code-quality.md`.
2. Do not edit files.
3. Inspect the current tree. Use `npm run check:file-size` and `npm run check:architecture` as evidence.
4. Report paths, owners, and whether each finding is proven. Do not start a later refactor slice.
