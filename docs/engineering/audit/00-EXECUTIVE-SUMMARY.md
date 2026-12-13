# Phase 02 — Executive Summary: Full Repository Audit

**Date:** 2026-12-13  
**Repository:** `https://github.com/mdrakibali/rukh-ai` (`main` at `cea2c21`, tracking `origin/main`)  
**Mode:** Strictly Read-Only Audit & Architecture Assessment (zero application source, tests, dependencies, schemas, or Git state modified).

> **Roadmap separation:** This audit governs internal codebase architecture, modularity, security hygiene, and maintainability (`docs/engineering/`). It is independent of `docs/coworker-roadmap/` product/staging qualification gates.

---

## 1. Baseline & Multi-Agent Execution Summary

- **Git baseline:** `main` (`cea2c21`) tracking `origin/main` (`git@github.com:mdrakibali/rukh-ai.git`); two local uncommitted edits existed at Phase 02 start (`.agents/skills/shuddho-engineering/SKILL.md` and `agents/openai.yaml`).
- **Host environment:** `Python 3.13.5`, `Node v24.24.0`, `npm 11.21.3`, `/usr/bin/chromium`. Missing locally: `.venv/`, `uv`, `pytest`, `node_modules/`, `docker`, `psql`.
- **Native Antigravity subagents executed (all strictly read-only):**
  1. `architect` (`e93b2ce5`) — Monorepo dependency graph, cycles, target structure
  2. `codebase-auditor` (`9f8eef8d`) — 6-app inventory, 214 large files (>250L), dependencies, 9-surface dead code
  3. `frontend-engineer` (`ba52bc38`) — React 18 / Vite 6 apps, Tiptap/textarea, `@rukh/*` packages, CSS/a11y
  4. `backend-engineer` (`2a8135e1`) — FastAPI routers, `services/coworker/*`, SQLite `FeedbackStore`, legacy `apps/api`
  5. `nlp-ml-engineer` (`c0be5d36`) — Bangla normalizer, spell/rules, `ml/`, DeepSeek & Gemma adapters
  6. `agent-engineer` (`1438af4f`) — Runtime v3, Temporal workflows/worker, `browser.py`, `sandbox.py`, `actions.py`
  7. `security-reviewer` (`a8438ab4`) — Auth, isolation, SSRF, approval hashes, CI/workflow security, Phase 01 config
  8. `verifier` (`6c15c789`) — Offline baseline checks (`py_compile`, `release_contract_check`, standalone Node tests)
  9. `code-reviewer` (`d75519a3`) — Independent challenge pass over material findings (`CONFIRMED` / `PARTIALLY_CONFIRMED`)

---

## 2. Phase 01 Configuration Observations (Reported Only, Not Mutated)

| Finding ID | Location | Observation | Recommended Phase 03 Fix |
| --- | --- | --- | --- |
| `CFG-01` / `SEC-04` | `.agents/rules/05-fastapi.md:3` | `globs` includes `**/apps/api/**/*.ts`, firing Python/FastAPI rules on legacy Node TS files. | Remove `**/apps/api/**/*.ts` from `05-fastapi.md`. |
| `CFG-02` / `SEC-05` | `.agents/agents/code-reviewer.md:2` | `name: code-reviewer` collides with the installed CodeRabbit plugin `code-reviewer` agent. | Rename workspace agent to `rukh-code-reviewer` and update `AGENTS.md`. |
| `CFG-03` / `SEC-02` | `.agents/agents/{architect,codebase-auditor,code-reviewer,security-reviewer}.md:6` | Read-only agents omit `write_file`/`edit_file` and set `commandExecutionPolicy: sandbox`, but still grant `run_command` for grep/wc inspection. | Restrict via harness read-only command allowlist or dedicated read-only search tools if available. |

---

## 3. Top Cross-Cutting Findings

1. **Reversed & Circular Monorepo Dependencies (`ARCH-01`..`ARCH-05`, `FE-01`, `AGT-02`):**
   - `packages/coworker-client/src/index.ts` re-exports from `apps/web-editor/src/coworker/client.ts`.
   - `apps/web-editor`, `apps/coworker`, and `apps/editor` form mutual cross-app `src/` import cycles.
   - `services/coworker` imports private `_post_review` from `services/api/shuddho_api/llm_deepseek.py` and `scripts.fly_stdio_profile` from `scripts/`.
   - `ml/corrector/infer.py` imports `services/analysis/shuddho_analysis/span_resolution.py`.
2. **214 Handwritten Files Exceeding 250 Lines (`AUD-03`):**
   - 11 files >2,000 lines (led by `scripts/cohort_release_ledger.py` at 7,740 and `services/coworker/agent_repository.py` at 3,114), 18 files 1,001–2,000 lines, 68 files 501–1,000 lines, 117 files 251–500 lines.
3. **High-Impact Correctness & Reliability Bugs Identified:**
   - `SEC-01`: `.github/workflows/claude.yml` allows any external `@claude` commenter to trigger `contents: write` + `ANTHROPIC_API_KEY` without an `author_association` gate.
   - `TST-05`: `.github/workflows/ci.yml:1163` gates `governance-audit` on `rumman52/Shuddho`, breaking `ci-merge-gate` on `push` to `main` in `mdrakibali/rukh-ai`.
   - `AGT-01`: `services/coworker/browser.py` mutates DB state inside `sessions.begin()` before raising `CoworkerError` (rolling back expiry/scrubbing).
   - `BE-01` / `BE-02`: Unbounded unlocked `llm_provider_cache` in `app.py`; 5 `PATCH` routes in `coworker/api.py` bypass the 256 KB / 15s middleware.
   - `FE-03` / `NLP-02` / `NLP-05`: Empty-string `""` deletions hidden in `App.tsx` inline popover & rejected by local `validate_suggestion`; Gemma `normalize_review_payload` silently drops malformed suggestions.
4. **Confirmed Dead-Code Candidates (`DC-01`..`DC-03`):**
   - `editorExtensions.ts`, `highlight.ts`, `SandboxWorkspace.tsx`, `cw0914_capability_registry.py`, and stale Gemma-era root docs (`ROOT-CAUSE-REPORT.md`, `LOCAL_REFACTOR_PLAN.md`, `DEPLOYMENT-QUICK-FIX.md`).

---

## 4. Document Index

- [01-APPLICATION-INVENTORY.md](01-APPLICATION-INVENTORY.md)
- [02-ARCHITECTURE-DEPENDENCY-AUDIT.md](02-ARCHITECTURE-DEPENDENCY-AUDIT.md)
- [03-LARGE-FILE-REPORT.md](03-LARGE-FILE-REPORT.md)
- [04-DEAD-CODE-AUDIT.md](04-DEAD-CODE-AUDIT.md)
- [05-DEPENDENCY-AUDIT.md](05-DEPENDENCY-AUDIT.md)
- [06-FRONTEND-AUDIT.md](06-FRONTEND-AUDIT.md)
- [07-PYTHON-BACKEND-AUDIT.md](07-PYTHON-BACKEND-AUDIT.md)
- [08-NLP-ML-LLM-AUDIT.md](08-NLP-ML-LLM-AUDIT.md)
- [09-AGENT-TEMPORAL-AUDIT.md](09-AGENT-TEMPORAL-AUDIT.md)
- [10-SECURITY-AUDIT.md](10-SECURITY-AUDIT.md)
- [11-TEST-BASELINE.md](11-TEST-BASELINE.md)
- [12-TARGET-FOLDER-STRUCTURE.md](12-TARGET-FOLDER-STRUCTURE.md)
- [13-CLEANUP-REFACTOR-BACKLOG.md](13-CLEANUP-REFACTOR-BACKLOG.md)
