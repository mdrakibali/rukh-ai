# 04 — Dead Code & Duplication Audit (9-Surface Verification)

Every candidate was checked across all 9 required surfaces: (1) static imports, (2) dynamic/lazy imports & bundlers, (3) route registries & rewrites, (4) `package.json` / `pyproject.toml` exports, (5) `scripts/*` CLIs, (6) `.env*` & feature flags, (7) Alembic migrations & Temporal workflows, (8) CI / Docker / deploy configs, and (9) `tests/` & `shared/fixtures/`.

---

## Classification Table

| Candidate | 9-Surface Evidence | Classification | Target Phase |
| --- | --- | --- | --- |
| `apps/web-editor/src/lib/editorExtensions.ts` (32L) | 0 code/test/CI/config/route references; `dependency-security.test.mjs` tests `@tiptap/core` directly | **REMOVE_CANDIDATE** | Phase 03 |
| `apps/web-editor/src/lib/highlight.ts` (86L) | 0 code/test/CI/config/route references; `App.tsx` uses `<div className="editor-highlight-layer">` over `<textarea>` | **REMOVE_CANDIDATE** | Phase 03 |
| `apps/web-editor/src/coworker/SandboxWorkspace.tsx` (266L) | 0 code/test/CI references; superseded by `FlyWorkspace.tsx`; appears only in historical docs | **REMOVE_CANDIDATE** | Phase 03 |
| `services/coworker/cw0914_capability_registry.py` (95L) | 0 imports/references across `services/`, `scripts/`, `tests/`, `.github/`, `docs/`, `Dockerfile*` | **REMOVE_CANDIDATE** | Phase 03 |
| `ROOT-CAUSE-REPORT.md`, `LOCAL_REFACTOR_PLAN.md`, `DEPLOYMENT-QUICK-FIX.md` | Obsolete Gemma-only docs contradicting `README.md`, `DEPLOYMENT.md`, `llm_provider.py` (DeepSeek default) | **MERGE** / **REMOVE_CANDIDATE** | Phase 03 |
| `packages/coworker-client/src/index.ts` (2L) | Re-exports `apps/web-editor/src/coworker/client`; never imported directly by apps | **REFACTOR** / **MERGE** | Phase 04 |
| `apps/web-editor/src/styles.css`, `apps/editor/src/styles.css`, `apps/coworker/src/styles.css` | Cross-imported & duplicated CSS layers + stray `#5b35d5` focus ring | **REFACTOR** / **MERGE** | Phase 04/06 |
| `scripts/*_activation.py` & `scripts/staging_live_*.py` (9+ files, ~600L each) | Duplicated CLI scaffolding across action types | **REFACTOR** | Phase 05 |
| `scripts/clean_corpus.py` (27L) | 0 references in CI/tests/services; possible manual corpus prep CLI | **NEEDS_VERIFICATION** | Phase 03 |
| `ml/evaluation/{evaluate_shuddho_quality.py, precision_eval.py}` | 0 CI references; standalone offline ML evaluation scripts | **KEEP** / **NEEDS_VERIFICATION** | Phase 07 |
| `apps/web`, `apps/api`, `packages/{config,observability,nlp,shared}` | Actively built and tested in `.github/workflows/ci.yml` (`test-and-build`) and root `npm test` | **KEEP** (`LEGACY_CI_REQUIRED`) | — |
| `services/coworker/*` flag-gated modules & `services/api/shuddho_api/llm_gemma.py` | Default-off feature flags or explicit Gemma rollback path | **KEEP** | — |
| `services/coworker/migrations/versions/*.py` & `workflow.py` v1/v2/v3 | Required for Alembic history & Temporal replay compatibility | **KEEP** | — |

---

## Material Findings

### `DC-01`: Confirmed Dead Frontend Editor & Sandbox Modules (384 Lines)
- **Location:** `apps/web-editor/src/lib/editorExtensions.ts`, `apps/web-editor/src/lib/highlight.ts`, `apps/web-editor/src/coworker/SandboxWorkspace.tsx`
- **Problem:** Leftover Tiptap `IssueMark` helpers and superseded sandbox panel have zero callers across all 9 surfaces (confirmed by `code-reviewer`).
- **Severity & confidence:** Medium | High
- **Recommended action:** Delete all 3 files in a bounded Phase 03 slice after explicit approval.
- **Expected benefit:** Removes unmaintained dead code (note: `highlight.ts:84` also had an unsafe `""` deletion bug).
- **Regression risk:** Very Low.
- **Required verification:** `npm run test --workspace @shuddho/web-editor` & `npm run build --workspace @shuddho/web-editor`.
- **Target phase:** Phase 03

### `DC-02`: Unreferenced `cw0914_capability_registry.py`
- **Location:** `services/coworker/cw0914_capability_registry.py` (95 lines)
- **Problem:** Zero imports or references across Python services, tests, scripts, or CI.
- **Severity & confidence:** Low | High
- **Recommended action:** Remove in Phase 03 unless slated for external qualification wiring.
- **Expected benefit:** Removes orphaned module.
- **Regression risk:** Very Low.
- **Required verification:** `uv run --frozen --group ci-runtime-imports pytest -q -rs`, `python -m scripts.release_contract_check`.
- **Target phase:** Phase 03

### `DC-03`: Stale Root Incident/Plan Docs (`ROOT-CAUSE-REPORT.md`, `LOCAL_REFACTOR_PLAN.md`, `DEPLOYMENT-QUICK-FIX.md`)
- **Location:** Root markdown files
- **Problem:** Document superseded Gemma-only/local-only configs as current, conflicting with `README.md` and `DEPLOYMENT.md`.
- **Severity & confidence:** Low | High
- **Recommended action:** Archive under `docs/legacy/` or remove in Phase 03.
- **Expected benefit:** Eliminates conflicting operational guidance.
- **Regression risk:** None.
- **Required verification:** Link check across `README.md`, `AGENTS.md`, `docs/`.
- **Target phase:** Phase 03
