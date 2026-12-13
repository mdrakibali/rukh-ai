# Phase 04 — Monorepo and folder architecture

**Repository** `mdrakibali/rukh-ai`  
**Baseline** `main` at `a5adb22b91b3bfdb4d1730372f7aed871dfa8ea9`  
**Execution status** Architecture changes integrated. Regression comparison in progress.

At the start, local HEAD, `origin/main`, and the remote `refs/heads/main` matched. The index and worktree were clean, including untracked files. Verification used Node 24.24.0, npm 11.21.3, uv 0.13.15 and Python 3.13.5. The pristine Python checkout was exported from the observed baseline with Git metadata available to repository tests. Lightweight verification uses the frozen `dev` and `ci-runtime-imports` groups, and the extended run adds the existing `coworker` extra. The original in-place extended run was superseded by the pristine run before integrated changes could affect its results.

## Folder and dependency architecture

| Layer | Before | After |
| --- | --- | --- |
| `apps/` | Five deployables. Web Editor held shared Writing and Coworker source. Its production shell loaded sibling application entry points. | Same five deployables. Web Editor owns production route selection, lazy composition, home and mounting. Editor and Coworker own standalone mounting, Vite server and deployment configuration. |
| `packages/` | Seven workspaces including the reverse Coworker client facade and design tokens. | Ten workspaces. The new owners are `coworker-ui`, `writing-editor` and `http`. The existing client owns its contracts and implementation. |
| `services/` | FastAPI mounted Coworker. Coworker imported private writing LLM code and an operational script. | FastAPI retains its conditional mount. Coworker consumes shared LLM and Fly contracts. Data models, migrations and Temporal workflows retain their existing locations. |
| `shared/` | Writing schemas, constants, fixtures and cross-domain utilities. | Adds provider config and bounded DeepSeek transport under `llm/`, plus the stdlib-only Fly stdio contract. |
| `ml/` | Optional inference and offline evaluation. Corrector inference imported analysis span helpers. | Dependencies retained pending checkpoint-backed regression evidence. |
| `scripts/`, `infra/` | Operational entry points, worker execution and release tooling. | Operational worker consumes the shared Fly contract through the trusted image copy. Infrastructure and release gate ownership remains with the existing deployment configuration. |
| `tests/`, `docs/` | Regression checks and historical audit evidence. | Adds boundary checks and this report. Historical audit and cleanup reports are preserved. |

### Source-level dependency graph before

```mermaid
flowchart LR
  Web["Web Editor shell and feature source"] --> CW["Coworker app"]
  Web --> ED["Editor app"]
  CW --> Web
  ED --> Web
  Client["@rukh/coworker-client"] --> Web
  Web --> Client
  API["FastAPI writing service"] -->|feature-gated mount| Runtime["Coworker runtime"]
  Runtime -->|private LLM config and transport| API
  Runtime -->|Fly plan and receipt| Scripts["Operational scripts"]
  Scripts --> Runtime
  Analysis["Analysis"] -->|optional inference| ML["ML"]
  ML -->|span helpers| Analysis
```

### Source-level dependency graph after

```mermaid
flowchart LR
  Web["Web Editor shell"] --> UI["@rukh/coworker-ui"]
  Web --> Writing["@rukh/writing-editor"]
  CW["Coworker shell"] --> UI
  ED["Editor shell"] --> Writing
  Writing -->|workspace navigation and shared design styles| UI
  Writing --> Client["@rukh/coworker-client"]
  UI --> Client
  UI --> Design["@rukh/design-system"]
  Writing --> Design
  Web --> Design
  UI --> Auth["@rukh/auth"]
  Writing --> Auth
  Client --> HTTP["@rukh/http"]
  Writing --> HTTP
  API["FastAPI writing service"] -->|feature-gated mount| Runtime["Coworker runtime"]
  API --> LLM["shared/llm"]
  Runtime --> LLM
  Runtime --> Fly["shared Fly stdio contract"]
  Scripts["Operational scripts and worker"] --> Fly
  Scripts --> Runtime
  API --> Analysis["Analysis"]
  Analysis -->|optional inference| ML["ML"]
  ML -->|temporary span dependency| Analysis
```

The Node gateway and MV3 Chrome Extension remain separate deployables. The gateway consumes the existing `@shuddho/*` workspaces and the extension retains its HTTP integration. Existing writing contracts remain under `shared/schemas`. The legacy gateway adapter and UI-specific suggestion model have distinct contracts and offset translation responsibilities.

## Dispositions

| Finding | Disposition |
| --- | --- |
| ARCH-01 | Client ownership moved to `packages/coworker-client`. Public exports include the original class, helpers and wire records. Type-only modules group work, agent, transaction, Fly and conversation records. Writing's check, rewrite, tone and preferences paths use `@rukh/http` for the existing timeout helper. Coworker JSON calls use the same implementation. The Node gateway's response-at-headers helper and the Coworker SSE reader retain their distinct transport responsibilities. |
| ARCH-02 | Production and standalone shells consume public feature exports. The TypeScript includes, lazy imports, CSS imports, fixtures, and explicit test lists follow the new owners. Coworker route parsing and navigation are shared by its entry points. Vite still supplies deployment environment values at build time. |
| ARCH-03 | `shared/llm/config.py` owns DeepSeek/Gemma configuration. `shared/llm/deepseek_transport.py` owns the buffered request deadline, decoded body limit, redirect rejection and status-only failure handling. Writing still owns its prompt, validation, response-mode selection and diagnostics. API module aliases preserve class identity and import compatibility. Coworker streaming stays with its adapter. |
| ARCH-04 | The Gemma/conversation output-limit cycle and exports/work-exports typography cycle were removed. The persistence component retains mutual edges between `repository` and `conversation_context`, `memory_repository` and `project_scope`, and between `conversation_context` and `conversation_task_briefs`. These paths share transactional ownership and admission behavior. Larger persistence decomposition remains in Phase 05, with replay-sensitive work in Phase 08. |
| ARCH-05 | The known inference reverse edge is confined to four pure imports from `services.analysis.shuddho_analysis.span_resolution` in `ml/corrector/infer.py`. Moving these helpers is deferred because PyTorch and checkpoint-backed regression coverage are unavailable. Offline evaluation intentionally orchestrates the analysis services. The writing normalizer, deterministic fallback, span resolution and token or model algorithms retain their existing implementations. |
| ARCH-06 | New package names use `@rukh/*`. Existing workspace, application, environment, database and workflow identifiers retain compatibility. |
| ARCH-07 | Canonical writing JSON, Pydantic, and active TypeScript contracts remain in `shared/schemas`. Coworker server schemas remain in `services/coworker` and the TypeScript wire types live with the Coworker client. The legacy gateway's adapter contracts retain their existing role. |
| ARCH-08 | Pure canonical JSON, file-path, plan and receipt validation moved to `shared/fly_stdio_contract.py`. The execution loop remains in `scripts/fly_stdio_profile.py`. The isolated image includes the contract at a checked root-owned path, with an explicit candidate-filesystem exclusion assertion. Wheel imports no longer depend on `scripts/`. |
| DEP-01 | Added direct dependency declarations for the new packages, root Playwright, Vite and TypeScript, test esbuild and renderers, and writing's Tiptap PM import. Font assets follow the approved workspace stylesheet. React 18 stays a peer of the reusable JSX packages and a direct application dependency. Removed unused Editor/Web Editor StarterKit and transitive extension entries. The lock update adds the existing Rollup version's 22 optional platform binaries required by a clean install. Versions at retained lock paths did not change. |

`@rukh/design-system` owns tokens, ErrorBoundary, theme state and persistence, ThemeToggle, and the companion mark. Feature CSS moves with the layouts and retains import order, including the approved-design stylesheet's existing priority. The production home stylesheet remains within Web Editor. The two standalone App modules expose feature entries at their existing local paths, and the old private app client path has no remaining consumers.

### Module size

| Module | Before | After |
| --- | ---: | ---: |
| Coworker client | 1,570 | 1,158 in the request class and protocol helpers, plus five wire-type modules of 48–241 lines |
| Writing Assistant | 2,381 | Existing feature body relocated |
| Editor workspace | 1,053 | Existing feature body relocated, plus a small standalone entry |
| Fly stdio | One combined operational module | Separate pure contract and existing operational execution |

The request class and large feature modules are deliberate exceptions to the 250-line target. Preserving the method surface and UI behavior drove the extraction. Phase 05 still owns writing and Coworker FastAPI handlers, repositories and models. Phase 06 still owns the large Writing Assistant, Editor, Coworker workspace components, client internals and CSS. Phase 08 still owns larger replay-sensitive modules.

## Native agent execution

All roles were launched through the native Codex subagent tool and followed their existing repository role guides. The parent applied and integrated the patches. These agent runs owned distinct read-only review scopes.

| Role | Native thread ID | Result |
| --- | --- | --- |
| Architect | `01a26f08-51fc-7860-b4e1-a2d05f54213c` | Target graph and dependency ordering. |
| Codebase auditor | `01a26f08-523f-7711-b243-98586aa8c0e3` | Manifest, source edges and duplicate candidate inventory. |
| Frontend engineer | `01a26f08-5258-7853-ad49-e70d961d54f4` | Feature seams, stylesheet order and test migration inventory. |
| Backend engineer | `01a26f08-5271-7092-a60a-bea94a7d7114` | Shared LLM ownership and compatibility seams. |
| NLP/ML engineer | `01a26f08-5227-7bd0-a818-7b7224b4dbf3` | Span review and offline validation. Reported 107 focused passes and two PyTorch-dependent module skips. |
| Agent engineer | `01a26f0a-9326-7df2-80b5-02513fcae507` | Coworker cycles and trusted worker packaging. Reported 133 baseline passes and one AppArmor skip. |
| Security reviewer | `01a26f0a-9310-7b20-980f-120c09314a67` | Auth, approval, provider and worker preservation review. |
| Rukh code reviewer | `01a26f0a-9340-71b0-9876-911f6e94f7f3` | Independent extraction review. Runner JSX configuration, auth-test placement and source references were corrected. |
| Verifier | `01a26f08-5289-7591-8041-7a15884b9a17` | Suite, build, image and wheel verification plan. |
| Follow-up verifier | `01a26f10-72bd-71c1-ba49-7fbc160bcca7` | Confirmed preserved retained versions, package links and the lockfile platform entries. Identified scanner cases addressed by AST traversal. |
| Follow-up reviewer | `01a26f10-7221-72c3-8848-5b019dffb806` | Integrated Python boundary review. |

## Verification

The initial Node run reported 454 passes. The architecture draft passed all nine existing workspace builds and 457 Node test cases, including the three new architecture tests. Final integrated results are recorded after the verification runs settle.

Repository verification is independent of PostgreSQL 17/18, a live Temporal server, Docker/AppArmor enforcement, optional checkpoint-backed ML, staging, external provider calls, and GitHub governance credentials. The archived Phase 03 count is historical. The two fresh lightweight runs and the optional-extra runs provide Phase 04 comparison evidence.
