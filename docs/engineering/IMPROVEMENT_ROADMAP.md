# Rukh AI — Engineering Improvement Roadmap

> **Separation notice:** This roadmap governs codebase architecture, modularity, maintainability, performance, and engineering hygiene (`docs/engineering/`). It is **separate** from the product/Coworker feature and release-qualification roadmap tracked under `docs/coworker-roadmap/`. Never mark a Coworker staging/production gate complete from engineering refactoring work.

---

## Phase Overview

| Phase | Name | Primary Focus | Mutates App Code? |
| --- | --- | --- | --- |
| **01** | Agent Engineering Setup | `AGENTS.md`, `.agents/rules/`, `.agents/skills/`, `.agents/agents/`, `docs/engineering/` | No |
| **02** | Full Repository Audit | Quantitative mapping of coupling, oversized files, duplicated logic, dead-code candidates, token/doc drift | No (read-only) |
| **03** | Safe Cleanup | Evidence-backed dead code removal, stale comment/doc reconciliation, test-runner/style hygiene | Bounded only |
| **04** | Monorepo & Folder Architecture | Resolve `packages/coworker-client` -> `apps/web-editor` inversion, clarify `@shuddho/*` vs `@rukh/*` vs `shared/` boundaries | Yes |
| **05** | Python & FastAPI Refactoring | Decompose `app.py`, `coworker/api.py`, oversized `*_repository.py`, `browser.py`, `sandbox.py` into cohesive <=250-line modules | Yes |
| **06** | Frontend Refactoring | Separate Writing, Editor, Coworker and client responsibilities within the existing package boundaries; apply semantic focus tokens | Yes |
| **07** | NLP, ML and LLM Optimization | Benchmark & optimize Bangla normalizer/analysis hot paths, span alignment, LLM payload/schema checks without weakening ML fallback | Yes |
| **08** | AI Agent and Temporal Optimization | Harden Runtime v3 seams, repository/activity separation, replay coverage, and isolated worker lifecycle maintainability | Yes |
| **09** | Security and Performance Audit | Full adversarial security review, SSRF/sandbox/JWT checks, DB query profiling, frontend bundle/CWV baselines | Audit + targeted fixes |
| **10** | Testing and Production Readiness | Close unit/integration test gaps, stabilize zero-skip CI suites, verify build/deploy readiness (staging/prod gates remain separate) | Verification + fixes |

---

## Detailed Phase Definitions

### 01. Agent Engineering Setup (Current)
- **Objective:** Establish `.agents/` rules, reusable skills, custom subagents, portable `AGENTS.md`, and `docs/engineering/` baseline without altering application behavior.
- **Exit gate:** Validated rule/skill/agent metadata, `agy agents` discovery confirmed, links checked, zero application source modifications.

### 02. Full Repository Audit
- **Objective:** Produce an evidence-backed inventory of architectural hotspots, circular/inverted imports, duplicated writing/coworker UI & Python helpers, candidate dead code (9-surface verified), and security/performance risks.
- **Recommended roles:** `codebase-auditor`, `architect`, `security-reviewer` (all read-only).
- **Exit gate:** Complete audit artifact in `docs/engineering/` with ranked `P0`–`P3` findings and approved Phase 03/04 slice backlog.

### 03. Safe Cleanup
- **Objective:** Remove only `CONFIRMED_DEAD` symbols/files verified across all 9 dead-code surfaces, fix obvious token/doc drift (e.g., stray focus ring colors, obsolete doc banners), without touching legacy CI-required surfaces or default-off Coworker capabilities.
- **Exit gate:** All root + workspace builds and Python/JS tests pass after every bounded cleanup slice.

### 04. Monorepo & Folder Architecture
- **Objective:** Establish application shells and shared feature, client, transport and service boundaries. Keep canonical writing contracts in `shared/schemas` and gateway adapters in `packages/shared`.
- **Exit gate:** Zero cross-application and package-to-application imports, clean workspace builds, and comparison against the fresh offline Python baseline. See the [Phase 04 report](refactoring/PHASE-04-MONOREPO-ARCHITECTURE.md) for evidence and exceptions.

### 05. Python & FastAPI Refactoring
- **Objective:** Separate FastAPI composition, public route adapters, writing review execution and Coworker domain routes. Extract proven repository seams while preserving transaction, ORM, migration and runtime identities.
- **Exit gate:** Route and OpenAPI parity, compatible SQLAlchemy and Alembic metadata, and no new regressions across the frozen lightweight and Coworker-extra suites. Track the PostgreSQL and Temporal integration gates in the [Phase 05 report](refactoring/PHASE-05-PYTHON-BACKEND-REFACTORING.md).

### 06. Frontend Refactoring
- **Objective** Separate Writing Assistant, Editor workspace, Coworker and Fly responsibilities into feature-owned modules. Keep the public clients, route shells, and design tokens stable.
- **Exit gate** Verify the Deep AI Review lifecycle, UTF-16 deletion, owner and approval boundaries, workspace tests and Vite builds. Compare browser flows, screenshots and frozen suites against the pre-change baseline. See the [Phase 06 report](refactoring/PHASE-06-FRONTEND-REFACTORING.md).

### 07. NLP, ML and LLM Optimization
- **Objective:** Establish latency/memory benchmarks on `shared/fixtures/`, optimize hot paths in `services/analysis/` (`detector.py`, `candidate_generator.py`, `pipeline.py`), verify DeepSeek/Gemma diagnostic parity, and keep optional ML non-blocking.
- **Exit gate:** Verified before/after benchmarks + zero regressions in Bangla normalization, offsets, and LLM validation suites.
- **Carry-forward** Investigate the local Python suggestion validator's rejection of explicit empty replacements. The frontend accepts validated empty options while preserving original-text and grapheme checks.

### 08. AI Agent and Temporal Optimization
- **Objective:** Refine Runtime v3 coordinator seams, budget accounting clarity, Temporal replay isolation, and isolated sandbox/browser worker interfaces without altering workflow IDs, history replay compatibility, or default-off gates.
- **Exit gate:** `scripts.release_contract_check`, Temporal replay, and transaction/worker test suites pass without skips.

### 09. Security and Performance Audit
- **Objective:** Execute independent security review across auth, secrets, CORS, SSRF/DNS pinning, sandbox AppArmor, approval hashes, plus baseline performance profiling (API latency, SQL plans, bundle chunks).
- **Exit gate:** Zero open `P0`/`P1` code/security defects; measured baselines documented.

### 10. Testing and Production Readiness
- **Objective:** Strengthen regression tests around refactored seams, verify reproducible clean installs/builds (`uv`, `npm ci`), and hand off verified repository engineering state for separate Coworker staging/operator qualification.
- **Exit gate:** All repository CI checks (`test-and-build`, `frontend`, `coworker`, `browser-qualification`, `postgres-18-qualification`) passing on exact target commit; staging/production activation explicitly remains separate operator responsibility.
