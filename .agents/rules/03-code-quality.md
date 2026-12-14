---
trigger: always_on
description: "Mandatory code quality, modularity, file-size target, interface design, and contract preservation standards."
---

# Code Quality Standards

Write maintainable, typed, cohesive, review-ready code for all future engineering changes.

## File Size & Cohesion

- Target a maximum of **250 physical lines** per handwritten source file.
- Allow justified exceptions for cohesive domain implementations, generated files, database migrations (`services/coworker/migrations/versions/`), fixtures (`shared/fixtures/`), and focused test suites (`tests/`, `*.test.*`) when splitting would harm clarity.
- Do not mechanically split files solely to satisfy line counts; decompose along clear responsibility boundaries.
- Enforce the target with `npm run check:file-size`. JavaScript and CSS counts use Prettier output. Python counts use physical lines.
- `config/file-size-baseline.json` inventories existing files over the limit. It is not a permanent exemption. New oversized files fail, and growth of an inventoried file fails.
- Record a true exception only in `config/file-size-exceptions.json` with a reason. Generated output, dependency trees, lockfiles, Alembic history, and raw datasets are excluded from the scan rather than listed as exceptions.

## Module & Interface Design

- Separate modules by responsibility: keep HTTP transport handlers thin and separate business logic, validation, infrastructure adapters, and persistence.
- Prefer deep modules with small, clear public interfaces and cohesive internal implementations.
- Avoid circular dependencies and cross-application private source imports in new code (consume workspace packages via their public exports, e.g., `@rukh/*`, `@shuddho/*`, `shared/`).
- Prefer existing reusable repository implementations over duplicating helpers or parallel state stores.
- Avoid unnecessary abstractions, speculative wrapper layers, and unrequested dependencies.
- Keep request-specific state isolated (no hidden mutable request state on singletons or global caches across owners).
- Preserve current functionality, wire contracts, and backward compatibility unless a task explicitly authorizes a contract change.
