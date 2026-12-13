---
trigger: always_on
description: "Non-negotiable monorepo architectural boundaries, service ownership, and product invariants."
---

# Rukh AI Architecture Boundaries

## Core Stack & Ownership

- **Writing API & deterministic Bangla stack**: `services/api/shuddho_api/` orchestrates `services/normalizer/`, `services/rules/`, `services/spell/`, `services/suggestion_manager/`, `services/analysis/`, and `services/feedback/`.
- **Coworker runtime**: `services/coworker/` owns authenticated `/api/v1/*` routes, PostgreSQL models (`cw_*` in `shuddho_coworker` schema), Alembic migrations, Supabase JWT verification, S3 private object storage, Temporal workflows/activities, and approval/action ledgers.
- **Shared contracts**: `shared/` (Python schemas/constants/fixtures) and `packages/shared/`, `packages/nlp/`, `packages/design-system/`, `packages/auth/`, `packages/coworker-client/`, `packages/http/`, `packages/coworker-ui/`, and `packages/writing-editor/`.
- **Optional ML**: `ml/` (PyTorch/SentencePiece detector and corrector) is offline/opt-in; production runs lightweight without `.[ml]`.

## Mandatory Architectural Invariants

1. Preserve free local Bangla and multilingual writing checks and deterministic fallbacks when ML checkpoints or hosted LLMs are unavailable.
2. Preserve backend-only provider credentials (`DEEPSEEK_API_KEY`, `GOOGLE_API_KEY`, OAuth secrets, signing keys). Never expose secrets in `VITE_*`, client bundles, logs, or commits.
3. Preserve DeepSeek as the default writing provider (`SHUDDHO_LLM_PROVIDER=deepseek`) and explicit Gemma rollback (`SHUDDHO_LLM_PROVIDER=gemma`). Never silently switch LLM providers.
4. Keep PostgreSQL (`cw_*`), Temporal workflows/outboxes, private S3 storage, and the `ExternalAction` ledger as the single source of truth; never introduce a parallel run ledger, second orchestrator, or unrequested infrastructure migration.
5. Keep browser, sandbox code execution, credential brokerage, and deterministic authorization outside untrusted model/generated code.
6. Require explicit human UI/API approval bound to immutable preview/terms/source hashes for consequential external actions.
7. Never auto-promote generated code or skills into production authority.
