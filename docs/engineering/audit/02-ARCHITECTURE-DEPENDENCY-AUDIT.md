# 02 — Monorepo & Architecture Dependency Audit

## 1. Current Architecture Diagram

```mermaid
flowchart TD
  subgraph ActiveVite["Active Vite Frontends (Circular Cross-App Imports)"]
    WE["apps/web-editor (@shuddho/web-editor)"]
    CW["apps/coworker (@rukh/coworker)"]
    ED["apps/editor (@rukh/editor)"]
    WE <--> CW
    WE <--> ED
  end

  subgraph Packages["packages/*"]
    CC["@rukh/coworker-client"]
    DS["@rukh/design-system"]
    AUTH["@rukh/auth"]
    SH_PKG["@shuddho/{shared,nlp,config,observability}"]
  end

  CC -->|"REVERSED: re-exports client.ts"| WE
  WE --> AUTH
  ED --> AUTH
  CW --> DS
  ED --> DS
  WE -.->|"unlisted css import"| DS

  subgraph LegacyJS["Legacy JS Surfaces (CI-Required)"]
    WEB["apps/web (Next 15 / React 19)"]
    NAPI["apps/api (Node TS Gateway)"]
    EXT["apps/chrome-extension"]
    WEB --> SH_PKG
    NAPI --> SH_PKG
  end

  subgraph Python["Python Backend & ML"]
    FAPI["services/api/shuddho_api (FastAPI)"]
    ANA["services/analysis + normalizer/rules/spell/feedback"]
    CWK["services/coworker (140+ flat files, internal 2-cycles)"]
    ML["ml/ (Optional PyTorch)"]
    SCR["scripts/ (Workers & Ops)"]
    SHD["shared/ (Contracts & Fixtures)"]

    FAPI -->|"conditional mount"| CWK
    CWK -->|"imports _post_review & resolve_llm_config"| FAPI
    CWK -->|"imports fly_stdio_profile"| SCR
    FAPI --> ANA
    ANA <-->|"span_resolution <-> infer/runtime"| ML
    FAPI --> SHD
    ANA --> SHD
  end
```

---

## 2. Material Architectural Findings

### `ARCH-01`: Reversed Package Dependency (`@rukh/coworker-client` -> `apps/web-editor`)
- **Location:** `packages/coworker-client/src/index.ts:1-2` (`export * from "../../../apps/web-editor/src/coworker/client";`), `apps/editor/src/handoff.ts:1`
- **Problem:** A shared workspace package re-exports private application source, while sibling apps bypass the package to import `../../web-editor/src/coworker/client` directly.
- **Severity & confidence:** Critical | High
- **Affected deps:** `@rukh/coworker-client`, `apps/web-editor`, `apps/coworker`, `apps/editor`
- **Recommended action:** Move canonical `CoworkerClient` and types into `packages/coworker-client/src/` and import `@rukh/coworker-client` from all 3 Vite apps.
- **Expected benefit:** Restores acyclic `apps -> packages` dependency direction.
- **Regression risk:** Low–Medium (type-checked across all 3 apps).
- **Required verification:** `npm run test` & `npm run build` across `@shuddho/web-editor`, `@rukh/coworker`, `@rukh/editor`.
- **Target phase:** Phase 04

### `ARCH-02`: Mutual Circular Cross-Application Private Imports (`apps/web-editor` <-> `apps/coworker` & `apps/editor`)
- **Location:** `apps/web-editor/src/WorkspaceShell.tsx:7-13`, `apps/web-editor/src/main.tsx:4`, `apps/coworker/src/App.tsx:1-2`, `apps/coworker/src/main.tsx:4-10`, `apps/editor/src/App.tsx:5-10`, `apps/editor/src/main.tsx:4-8`
- **Problem:** Bidirectional source-level cycles prevent `apps/coworker` and `apps/editor` from building or evolving independently of `apps/web-editor`.
- **Severity & confidence:** High | High
- **Affected deps:** `apps/web-editor`, `apps/coworker`, `apps/editor`, `packages/design-system`
- **Recommended action:** Move shared UI (`ErrorBoundary`, `ThemeToggle`, `theme.ts`, `approved-design.css`) to `@rukh/design-system` and shared Coworker views/navigation into a new `@rukh/coworker-ui` package (and shared editor shell if needed).
- **Expected benefit:** Clean DAG (`apps/* -> packages/*`) and independent app builds.
- **Regression risk:** Medium (CSS cascade order and lazy route chunks in `WorkspaceShell.tsx`).
- **Required verification:** `npm test`, `npm run build`, `coworker-app-navigation.test.tsx`, `editor-workspace-layout.test.tsx`, `rukh-responsive-ui.test.tsx`.
- **Target phase:** Phase 04 & Phase 06

### `ARCH-03`: Bidirectional Cross-Service Dependency (`services/api` <-> `services/coworker`)
- **Location:** `services/api/shuddho_api/app.py:325-331` vs `services/coworker/config.py:444`, `conversation_replies.py:11`, `agent_planning_model.py:11`, `drafting.py:12`, `negotiation_model.py:10`, `suggestion_relevance_model.py:10` (importing `llm_deepseek._post_review`, `ResponseTooLarge`, `resolve_llm_config`)
- **Problem:** `services/coworker` reaches back into `services/api.shuddho_api` private internals (`_post_review`), creating a service-level cycle.
- **Severity & confidence:** High | High
- **Affected deps:** `services/api/shuddho_api/*`, `services/coworker/*`
- **Recommended action:** Extract LLM provider config + public `post_deepseek_chat` transport into `shared/llm/` so both `services/api` and `services/coworker` depend downward on `shared/`.
- **Expected benefit:** One-way `services/api -> services/coworker` mount and public LLM transport interface.
- **Regression risk:** Low–Medium.
- **Required verification:** `uv run --frozen --group ci-runtime-imports pytest tests/test_api_app.py -q -rs` + Coworker LLM tests.
- **Target phase:** Phase 04 & Phase 05

### `ARCH-04`: Internal 2-Cycles Inside `services/coworker/` Masked by Deferred Imports
- **Location:** `conversation_context` (`:147`) <-> `conversation_task_briefs` (`:18`); `conversation_context` <-> `repository` (`:1927`); `conversation_gemma` <-> `conversation_replies` (`:217`); `exports` (`:127,261`) <-> `work_exports`; `memory_repository` (`:15`) <-> `repository` (`:1928`); `project_scope` <-> `repository` (`:1802,1918`).
- **Problem:** Six mutual 2-cycles inside a flat ~140-file `services/coworker/` package obscure layer boundaries.
- **Severity & confidence:** High | High
- **Affected deps:** `services/coworker/*`
- **Recommended action:** Extract shared query/scope helpers into lower-layer persistence/domain modules and organize `services/coworker/` into subpackages (`api/`, `domain/`, `repositories/`, `workflows/`, `connectors/`, `workers/`) with backward-compatible re-exports.
- **Expected benefit:** Acyclic module layers and isolated unit testing.
- **Regression risk:** Medium (preserve Temporal workflow/activity names and `scripts/*` imports).
- **Required verification:** `scripts.release_contract_check`, `temporal_history_replay`, and Coworker test suites.
- **Target phase:** Phase 05 & Phase 08

### `ARCH-05`: Bidirectional Coupling Between `services/analysis` and `ml/`
- **Location:** `services/analysis/shuddho_analysis/{corrector_service,detector,ranking}.py` -> `ml.*` vs `ml/corrector/infer.py:12-17` -> `services.analysis.shuddho_analysis.span_resolution`
- **Problem:** Optional offline `ml/` package depends back on `services/analysis` internals.
- **Severity & confidence:** Medium | High
- **Affected deps:** `services/analysis/*`, `ml/corrector/infer.py`, `ml/evaluation/*`
- **Recommended action:** Move pure `SentenceSpan` / `split_sentences` / anchor helpers to `shared/utils/spans.py`.
- **Expected benefit:** Breaks `services/analysis <-> ml` cycle.
- **Regression risk:** Low.
- **Required verification:** `tests/test_suggestion_validation.py` + ML corrector/evaluation tests.
- **Target phase:** Phase 04 & Phase 07

### `ARCH-06`: Inconsistent Workspace Package Naming (`@shuddho/*` vs `@rukh/*`)
- **Location:** `apps/*/package.json`, `packages/*/package.json`
- **Problem:** `@shuddho/*` (legacy/writing) and `@rukh/*` (Coworker/split apps) coexist while `@shuddho/web-editor` bridges both.
- **Severity & confidence:** Medium | High
- **Affected deps:** Root `package.json`, workspace packages
- **Recommended action:** Standardize new shared packages under `@rukh/*` and freeze `@shuddho/*` for legacy compatibility.
- **Expected benefit:** Clear active vs legacy workspace boundaries.
- **Regression risk:** Low.
- **Required verification:** `npm test && npm run build`.
- **Target phase:** Phase 04

### `ARCH-07`: Duplicate TS Contracts, Local-NLP Fallbacks, and HTTP Clients
- **Location:** `packages/shared/src/index.ts` (140L) vs `shared/schemas/contracts.ts` (435L); `apps/web-editor/src/lib/localAnalysis.ts` (815L) vs `packages/nlp/src/providers/local-rule-provider.ts` (41L); `apps/web-editor/src/lib/api.ts` vs `apps/web/lib/api.ts` vs `apps/chrome-extension/src/analyzer.ts`
- **Problem:** Active Vite apps bypass `packages/shared` and `packages/nlp` via `@shared` aliases and app-local fallbacks.
- **Severity & confidence:** Medium | High
- **Affected deps:** `shared/schemas/contracts.ts`, `packages/{shared,nlp}`, `apps/*`
- **Recommended action:** Designate `shared/schemas/contracts.ts` (or one shared TS package export) as canonical contract source and keep legacy adapters thin.
- **Expected benefit:** Prevents Python/TS schema drift.
- **Regression risk:** Medium (`apps/web` & `apps/api` compatibility).
- **Required verification:** `npm test`, `npm run build`, `tests/test_frontend_backend_only.py`.
- **Target phase:** Phase 04 & Phase 06

### `ARCH-08`: Reverse Dependency `services/coworker/sandbox.py` -> `scripts/fly_stdio_profile.py`
- **Location:** `services/coworker/sandbox.py:15-18`
- **Problem:** Production service module imports operational worker script `scripts.fly_stdio_profile`.
- **Severity & confidence:** High | High
- **Affected deps:** `services/coworker/sandbox.py`, `scripts/fly_stdio_profile.py`, `scripts/sandbox_worker.py`
- **Recommended action:** Move `fly_stdio_profile` contract into `shared/` or `services/coworker/` so `scripts/` depends on `services/`/`shared/`, not vice versa.
- **Expected benefit:** Clean packaging boundary (especially since `pyproject.toml` excludes `scripts*` from wheel discovery!).
- **Regression risk:** Low–Medium.
- **Required verification:** `tests/test_fly_stdio_profile.py`, `tests/test_fly_repository_execution.py`, `tests/test_sandbox_control_plane.py`.
- **Target phase:** Phase 04
