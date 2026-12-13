# Phase 04 — Monorepo and folder architecture

**Repository** `mdrakibali/rukh-ai`
**Baseline** `main` at `a5adb22b91b3bfdb4d1730372f7aed871dfa8ea9`
**Execution status** Complete within the repository-verified Phase 04 scope. Infrastructure qualification and the documented ML boundary deferral remain open.

At the start, local HEAD, `origin/main`, and the remote `refs/heads/main` matched. The index and worktree were clean, including untracked files. During execution, external Git updates advanced local and remote main through `2a6640a` to `51c0d93dd40ac199d0382d80d67564796dad132f`. These commits include the architecture edits and initial documentation. The assistant made no Git commit, push, reset, stash or branch change. The latest report edits remain in the worktree. Verification used Node 24.24.0, npm 11.21.3, uv 0.13.15 and Python 3.13.5. The pristine Python checkout was exported from the observed baseline with Git metadata available to repository tests. Lightweight verification uses the frozen `dev` and `ci-runtime-imports` groups, and the extended run adds the existing `coworker` extra. The original in-place extended run was superseded by the pristine run before integrated changes could affect its results.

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
  Writing -->|workspace navigation| UI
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

Static source analysis covered 119 JavaScript, TypeScript and CSS production files with 204 resolved internal edges before, and 128 files with 223 internal edges after. The original cycles were at the application and workspace boundary. The file-level scan found no strongly connected component in either frontend source set.

The Python import scan covered 430 modules and 1,015 static internal edges before, and 435 modules and 1,020 edges after. It found four multi-module components before and two after. In addition to the retained Coworker persistence component, the operational pair `scripts.staging_day7_two_day_gate` and `scripts.staging_pa10_scheduled_profile` remains. Dynamic imports and production flag-dependent execution are outside the static cycle count.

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

### File inventory and module size

The tracked file count grew from 1,804 to 1,825. Git recognizes 108 relocations, 21 additions and 66 modifications relative to the original baseline, with no standalone file deletions after rename detection.

| Module | Before | After |
| --- | ---: | ---: |
| Coworker client | 1,570 | 1,158 in the request class and protocol helpers, plus five wire-type modules of 48–241 lines |
| Writing Assistant | 2,381 | Existing feature body relocated |
| Editor workspace | 1,053 | Existing feature body relocated, plus a small standalone entry |
| Fly stdio | One combined operational module | 167-line pure contract and 276-line worker profile, including standalone import wiring |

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
| Follow-up reviewer | `01a26f10-7221-72c3-8848-5b019dffb806` | Detected missing Fly metadata and checkout import wiring. Both paths were repaired and exercised. Reviewed writing-module compatibility aliases. |

## Verification

| Check | Fresh baseline | Integrated result |
| --- | --- | --- |
| Node regression | 454 passed | 457 passed, including three architecture checks |
| Node clean install and builds | Existing locked installation | `npm ci --offline` and all nine existing workspace builds passed. Web Editor, Editor and Coworker build scripts ran `tsc --noEmit` before Vite. The Node gateway and MV3 extension also built. |
| Full lightweight Python | 6,063 passed, 187 skipped, 7 failed | 6,069 passed, 187 skipped, 6 failed. Five architecture checks were added. All six failures match baseline node IDs. |
| Full Python with Coworker extra | 7,901 passed, 201 skipped, 5 failed across six shards | 7,904 passed, 201 skipped, 7 failed across eight shards. Five failure IDs match the first extended baseline. The two additional IDs were reproduced on pristine source with the same locked extra. |
| Python package and release | Frozen lock used | `uv lock --offline --check`, wheel build and isolated imports, and `python3 -m scripts.release_contract_check` passed. The wheel contains the shared LLM and Fly contracts. Coworker and writing-adapter imports resolved from the installed target without the scripts package. With the deployment lexicon staged beside the installed package, in-process `/health` and local-only Bangla `/api/check` passed. |
| Local Chromium | Responsive chat fixture timed out on the `Chat with Rukh` button | Six Vite development and preview cases passed, with direct navigation and reload on eight route entries per mode, including `/fly`. Writing document handoff passed 7/7 and delayed-auth navigation passed 2/2. The separate responsive chat fixture reproduced the baseline timeout. |
| Targeted Python architecture and worker checks | — | 189 passed and one AppArmor parser skip. The broader affected suite passed 373 tests, with one AppArmor and five Temporal replay skips. |
| Browser proxy fixtures with system Chromium | 31 passed, 2 failed | 32 passed, one failed. The loopback redirect fixture hit the same checked-host assertion on the pristine source. The baseline-only DNS revalidation failure did not recur. This run does not satisfy the browser-worker qualification gate. |
| CI configuration and documentation | — | Parsed six workflow YAML files and checked relative links in the four Phase 04 documents. The repository diff passed the whitespace check. |

The initial integrated test run caught a Fly receipt regression during extraction. The worker referenced the old metadata symbol and could not resolve the shared contract from checkout script mode. Phase 04 restored both paths before the final run. The two startup layouts reached the existing missing-configuration rejection with no API calls. Existing Python module aliases preserve imported objects and the writing adapter's `_post_review` patch point. The canonical config and transport modules own provider defaults and bounds.

### Fresh failure identities

| Test node ID | Reason |
| --- | --- |
| `tests/test_pilot_admission_verify.py::test_private_member_token_capture_rejects_in_place_mutation[same_size]` | The same-size mutation did not raise the expected pilot-verification error. |
| `tests/test_pilot_workflow_eval.py::test_snapshot_bytes_match_the_claimed_historical_git_revision` | Git object `602f76f73ad845fe3ac4b4cb133fd8a07dbd20a8` is unavailable in the checkout. |
| `tests/test_ruke_pilot_eval.py::test_day9_evidence_read_rejects_in_place_change[same_size]` | The same-size rewrite did not raise the expected evidence error. |
| `tests/test_staging_day2_archive_attestation.py::test_postgres_dump_hash_rejects_mutation_during_stream[overwrite_same_length]` | The same-length overwrite did not raise the expected archive-attestation error. |
| `tests/test_staging_object_backup.py::test_private_object_blob_rejects_mutation_during_read[same_length]` | The read rejected the object on digest mismatch. The assertion expects a changed-or-size error. |
| `tests/test_staging_release_evidence.py::test_rollout_manifest_rejects_in_place_mutation_during_single_descriptor_read[after_eof]` | The expected read-mutation error was absent. |
| `tests/test_staging_release_evidence.py::test_rollout_manifest_rejects_in_place_mutation_during_single_descriptor_read[equal_length_rewrite]` | The expected error was absent in the baseline. The final lightweight run passed this case. The extended final run reproduced it. |

The Phase 03 report records 6,054 passes, 187 skips and 16 failures before final cleanup. Its three `test_v01_*no_auth_redirect*` and governance-redirect failure groups did not recur in the fresh Phase 04 lightweight baseline. The current counts use fresh node IDs, including the object-backup failure absent from the historical list. Same-length mutation assertions vary across repeat runs. The extended runs matched on the pilot token capture, historical Git snapshot, Day 9 evidence, dump overwrite and rollout-after-EOF failures. The two extended-final-only IDs were the object-backup same-length and rollout equal-length cases in the table. Both reproduced on the pristine checkout in the same Coworker-extra environment. Three targeted pristine reruns returned two failures, one failure, and one failure respectively. All remaining failure identities are supported by pre-change evidence. The source and assertions for release and governance tests were preserved.

### Qualification limits

PostgreSQL integration and version qualification, a live Temporal test server and replay gate, Docker image execution, kernel-enforced AppArmor, and checkpoint-backed ML require unavailable local infrastructure or dependencies. Local Chromium and host supervisor runs exercise fixtures. The Vite smoke run used the supported `unknown` local-build revision and recorded no release identity. The GitHub App governance setup and staged/live provider checks remain external gates. No database schema, workflow identity, feature activation or deployment change is part of Phase 04.


## Phase 05 readiness

The repository boundaries and regression evidence support a scoped Phase 05 kickoff after authorization. The manual and infrastructure gates above remain prerequisites for qualification claims. The large FastAPI handlers, repository and ORM decomposition, frontend component decomposition, and replay-sensitive workflow changes remain in their assigned phases. Phase 05 and Phase 06 have no implementation changes in this phase.
