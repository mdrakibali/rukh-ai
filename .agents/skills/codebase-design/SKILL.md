---
name: codebase-design
description: Design deep modules, clean seams, and narrow interfaces before refactoring or adding subsystems in Shuddho. Use when structuring new packages/services or decomposing oversized modules (`app.py`, `App.tsx`, `api.py`, repositories); do not use for simple bug fixes (use debugger) or deleting unused code (use dead-code-cleanup).
---

# Codebase Design

Adapted from Tushar Imran's `codebase-design` skill (`zentonest-web`, MIT License; see [LICENSE](LICENSE)).

## When to use / When not to use

- **Use** when designing module boundaries, deciding where a seam goes before decomposing oversized Shuddho modules, or comparing alternative interface designs.
- **Do not use** for trivial one-file edits, mechanical line-count slicing, or speculative abstractions with only one implementation.

## Required context and rules

- Read `.agents/rules/01-architecture.md`, `.agents/rules/03-code-quality.md`, `.agents/rules/15-refactoring-cleanup.md`, and `docs/engineering/REFACTORING_POLICY.md`.

## Core vocabulary & principles

- **Module**: Any cohesive unit with an interface and implementation (function, class, Python service package, or TypeScript workspace package).
- **Interface**: Everything callers and tests must know (types, invariants, ordering constraints, error modes, configuration, latency/timeout guarantees).
- **Seam & Adapter**: A seam is where behavior can swap without editing callers (e.g., `LlmReviewProvider`, Temporal activity boundaries, `@rukh/coworker-client`); an adapter implements it. Require at least two real adapters (e.g., DeepSeek + Gemma, or Postgres/S3 + test stand-in) before introducing a port.
- **Deep module**: Small, simple interface hiding substantial complexity; high leverage and locality. Reject shallow pass-through wrappers.
- **Deletion test**: If deleting a proposed module pushes complexity across callers, it earns its keep; if complexity vanishes, collapse it.

## Workflow

1. **Map callers & dependencies**: Classify dependencies as in-process (pure Bangla normalizer/rules), local-substitutable (SQLite/Postgres test fixtures), owned remote/process boundaries (FastAPI <-> Temporal/sandbox/browser workers), or external third-party APIs (DeepSeek, Gemma, Google/Microsoft OAuth).
2. **Place the seam**: Keep HTTP routing thin (`app.py`, `coworker/api.py`); group cohesive domain logic behind explicit service interfaces (`services/analysis`, `services/coworker/*`).
3. **Design for testability**: Accept dependencies explicitly rather than constructing network clients inside pure logic; return structured results/diagnostics rather than mutating hidden globals.
4. **Compare alternatives ("Design It Twice")**: For major decompositions (e.g., splitting `agent_repository.py` or `App.tsx`), sketch at least two candidate interfaces contrasting depth, locality, and contract preservation before editing.
5. **Plan interface-level tests**: Test at the module's seam; replace obsolete tests of dissolved shallow helpers instead of layering brittle mocks.

## Verification

- Verify the proposed interface preserves all public HTTP/TS/Python contracts, Temporal replay identities, and 250-line cohesion goals without circular imports.

## Failure and blocker handling

- If cross-module invariants are unclear (e.g., hidden side effects in `services/coworker`), inspect all callers and tests before finalizing the seam.

## Output / handoff format

Provide:
1. Proposed module boundaries and public interface signatures/invariants
2. Dependency classification and adapter strategy
3. Rejected shallow alternatives and trade-offs
4. Affected files and seam-level test plan
