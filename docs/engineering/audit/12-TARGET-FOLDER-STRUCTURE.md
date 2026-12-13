# 12 — Proposed Target Architecture & Folder Structure

This proposal resolves circular/reversed dependencies (`ARCH-01`..`ARCH-08`) while preserving all runtime contracts, Vercel/Render entrypoints, Alembic `cw_*` history, Temporal workflow replay compatibility, and CI-tested legacy surfaces (`apps/web`, `apps/api`). **No files are moved in Phase 02.**

---

## 1. Proposed Target Architecture Diagram

```mermaid
flowchart TD
  subgraph Apps["apps/* (Consumers Only — Zero Cross-App Imports)"]
    WE["apps/web-editor (Primary Vercel Shell)"]
    CW["apps/coworker (Standalone Shell)"]
    ED["apps/editor (Standalone Shell)"]
    WEB["apps/web (Legacy CI-Required)"]
    NAPI["apps/api (Legacy CI-Required)"]
    EXT["apps/chrome-extension (Optional MV3)"]
  end

  subgraph SharedJS["packages/* (Acyclic Shared Libraries)"]
    CC["@rukh/coworker-client (OWNS client.ts + domain modules)"]
    CUI["@rukh/coworker-ui (Shared Coworker views & navigation)"]
    DS["@rukh/design-system (tokens.css, Theme, ErrorBoundary, primitives)"]
    AUTH["@rukh/auth (Supabase browser auth)"]
    SH_PKG["@shuddho/{shared,nlp,config,observability}"]
  end

  WE --> CC & CUI & DS & AUTH
  CW --> CC & CUI & DS & AUTH
  ED --> CC & DS & AUTH
  EXT --> SHD_TS["shared/schemas/contracts.ts"]
  WEB --> SH_PKG
  NAPI --> SH_PKG

  subgraph Python["Python Backend & ML (Acyclic Layers)"]
    FAPI["services/api/shuddho_api (Thin routers + writing orchestration)"]
    CWK["services/coworker/{api,domain,repositories,workflows,connectors,workers}"]
    ANA["services/analysis + normalizer/rules/spell/feedback"]
    SHD["shared/{schemas,constants,utils/spans,llm,stdio_profile}"]
    ML["ml/ (Offline/Opt-in PyTorch)"]
    SCR["scripts/ (Isolated workers & ops CLIs)"]

    FAPI -->|"conditional mount"| CWK
    FAPI --> ANA
    FAPI --> SHD
    CWK --> SHD
    ANA --> SHD
    ANA -.->|"optional lazy"| ML
    ML --> SHD
    SCR --> SHD
    SCR --> CWK
  end
```

---

## 2. Target Folder Structure

```text
rukh-ai/
├── apps/
│   ├── web-editor/                  # Primary production Vite shell (depends ONLY on packages/* & @shared)
│   ├── coworker/                    # Standalone Coworker Vite app (depends ONLY on packages/* & @shared)
│   ├── editor/                      # Standalone Editor Vite app (depends ONLY on packages/* & @shared)
│   ├── web/                         # Legacy Next.js 15 / React 19 (frozen, CI-tested)
│   ├── api/                         # Legacy Node TS gateway (frozen, CI-tested)
│   └── chrome-extension/            # Optional MV3 extension
├── packages/
│   ├── auth/                        # @rukh/auth
│   ├── coworker-client/             # @rukh/coworker-client (owns transport.ts, types/, domain clients)
│   ├── coworker-ui/                 # @rukh/coworker-ui [NEW Phase 04] (shared Coworker workspaces & navigation)
│   ├── design-system/               # @rukh/design-system (tokens.css, primitives, ErrorBoundary, ThemeToggle, theme)
│   ├── shared/                      # @shuddho/shared (legacy compatibility)
│   ├── config/                      # @shuddho/config
│   ├── observability/               # @shuddho/observability
│   └── nlp/                         # @shuddho/nlp
├── services/
│   ├── api/shuddho_api/             # Thin FastAPI routers/, check_orchestrator, llm_jobs, health, adapters
│   ├── analysis/shuddho_analysis/   # AnalysisPipeline facade + detector/candidate/ranking/rewrite
│   ├── normalizer/                  # BanglaNormalizer (NFC + index_map)
│   ├── rules/                       # Deterministic Bangla rules
│   ├── spell/                       # Lexicon & spell engine
│   ├── suggestion_manager/          # Suggestion lifecycle
│   ├── feedback/                    # SQLite FeedbackStore + PreferencesStore
│   └── coworker/                    # Layered subpackages (Phase 05/08) with re-exports in coworker.*:
│       ├── api/                     # Thin domain APIRouters
│       ├── domain/                  # Planning, drafting, negotiation, scope, exports
│       ├── models/                  # Split SQLAlchemy models + __init__.py (Base)
│       ├── repositories/            # Split cw_* repositories
│       ├── workflows/               # Temporal workflows & activities (replay-safe)
│       ├── connectors/              # Google, Microsoft, GitHub, OpenTable, travel/shopping
│       ├── workers/                 # Browser & sandbox control planes
│       └── migrations/              # Additive Alembic revisions (0001–0073+)
├── shared/
│   ├── constants/                   # Bangla constants
│   ├── schemas/                     # Canonical python_models.py, contracts.ts, suggestion.schema.json
│   ├── utils/                       # Text, suggestions, extracted spans.py
│   ├── llm/                         # [NEW Phase 04] Shared DeepSeek/Gemma config & HTTP transport
│   └── fixtures/                    # Golden Bangla & multilingual evaluation fixtures
├── ml/                              # Offline/opt-in PyTorch detector, corrector, ranking, evaluation
├── scripts/                         # Isolated workers (browser_worker.mjs, sandbox_worker.py) & ops CLIs
└── infra/                           # AppArmor profiles, Render/Compose configs
```
