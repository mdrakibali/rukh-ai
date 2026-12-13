# Phase 06 — Frontend refactoring

## Git baseline and Phase 05 reconciliation

The clean starting checkout was `main` at `61e98b5e01fc9c24fcf6e9a24a32a13564e9df17`. The index, unstaged diff, and untracked inventory were empty. The canonical SSH remote and local tracking ref were `git@github.com:mdrakibali/rukh-ai.git` and `origin/main`. A read of GitHub's live main through HTTPS confirmed the same SHA. The user-supplied `1a40955` was the immediate parent and contained the backend changes. Its successor already included the Phase 05 consolidated report and progress status. The saved completion JUnit XML and eight extended-run logs support the published Phase 05 counts. See the [Phase 05 report](PHASE-05-PYTHON-BACKEND-REFACTORING.md).

Local and remote main advanced during this phase through `0ae0b0f`, `40827bd`, and `7b895416ae86b9b80835a18bc840eca49a55e8de` outside the agent's Git actions. The intermediate `40827bd` commit has the same Git tree as the starting SHA. This report describes the tested Phase 06 files in the working directory. The agent performed no commit, push, reset, stash, branch switch, or deployment. An early archive-based pytest command inherited the repository Git directory into synthetic Git fixtures and wrote a temporary `core.worktree` value into the shared config. The agent removed that setting with explicit tool approval, verified the repository root again, and repeated the baseline in a local copy with independent Git metadata. Results from the aborted and contaminated baseline runs are excluded from the comparison.

## Architecture and public surfaces

| Owner | Before | After |
| --- | --- | --- |
| Application entrypoints | Five application workspaces composed feature packages through Phase 04 boundaries. | The same five workspaces and production routes. App shells keep their existing composition and deployment ownership. |
| Writing Assistant | One component held the editor surface, settings, request sequence, health, preferences, diagnostics, and suggestions. | `WritingAssistant.tsx` composes `src/features/assistant/`. The studio hook owns the live draft. Analysis, rewrite, settings, diagnostics, review, suggestions, competition demo, preferences, and health have feature-local owners. |
| Editor workspace | `EditorWorkspace.tsx` owned library queries and views, authentication, draft state, content loading, and operation attempts. | `src/features/workspace/` owns the account epoch, document library, navigation, and copy attempts. The workspace coordinates one draft and its revision, artifact origin, saved copy, and pending verification. |
| Coworker | Workspace modules held state, bindings, and large presentation trees. | `src/features/` groups Fly, conversations, workspace tasks, projects, Agent, goals, automations, action review, transaction and negotiation presentation, and browser takeover. The workspace entrypoints retain the dispatch state and render their focused feature modules. |
| Clients | `coworker-client/src/client.ts` combined endpoint methods, authorization, streaming, file operations, and validators. Writing `lib/api.ts` combined config, transport, gateway mapping and feature APIs. | Coworker keeps its class facade over `endpoints/`, one authenticated transport, and separate domain types and validation. Writing keeps `lib/api.ts` as the facade over `lib/api/` configuration, transport, checks, result mapping, health, preferences and writing tools. `@rukh/http` owns cancellable fetch deadlines. |
| Styles | Writing and standalone Coworker shipped large flattened style entrypoints. | Existing CSS exports load ordered feature sheets from `styles/assistant/`, `styles/workspace/`, and `styles/standalone/`. Approved palette layers and stylesheet precedence remain in the same order. |

The production shell still resolves `/` to Coworker when enabled and to Home otherwise, `/coworker` and descendants to Coworker, `/fly` to the sandbox view, `/writing` to Editor, `/workspaces` and descendants to Home, and Google, Microsoft and LinkedIn OAuth callbacks to Coworker. Unknown paths fall back to Home. Vercel's `/backend/*` rewrite precedes the SPA fallback. The standalone Coworker and Editor build independently. The Chrome Extension retains an MV3 service worker, document-idle content script, and popup. The legacy Node gateway remains available.

Coworker retains its `view` values for conversations, projects, library, settings, Agent, goals, automations, browser, drafts, actions, Fly, transactions and negotiations, including existing aliases. Conversation identifiers are validated before use. Editor restores authenticated artifact links and verifies conversation and project hints against the owner's artifact before updating navigation.

The Writing package retains its default Editor workspace, persistence export, and two CSS exports. Coworker UI retains its default shell, navigation and workspace navigation exports, and four CSS exports. Coworker client retains eight runtime exports, five domain type surfaces, and all 181 public methods. An AST and bundled runtime comparison checked method parameter signatures, defaults, async modifiers, arities and prototype descriptors. Design system, auth and common fetch exports remain available. The HTTP package adds a response-consumer entrypoint for streaming.

## Feature ownership and regressions

### Writing

- `useAnalysisQueue`, `latestAnalysis`, and `analysisRequest` share one production request coordinator. It owns debounce scheduling, pending and active execution, and monotonic sequence checks, and uses the shared HTTP deadline. Draft, mode, user, API config and dictionary are captured for each request. Local, manual Deep AI Review, automatic review, and demo mode retain their distinct entrypoints and diagnostics.
- `useWritingStudio` coordinates the live text, analysis display, document changes, and selection. `useSuggestionActions` applies transactions against the current text. The transaction keeps explicit empty replacements actionable and guards bounds, original text, graphemes, and stale unanchored matches. The gateway adapter rejects fractional offsets and projects declared or known Python merge coordinates to UTF-16, including repeated occurrences after supplementary characters.
- `WritingCanvas` owns the textarea, mirrored text, scroll synchronization, and inline controls. Decorative mirror text is hidden from accessibility APIs. F2 moves focus to the correction, Escape closes it and restores the textarea selection, and Tab and Enter reach the same deletion action. A browser check caught and verified the fix for passive selection events reopening the dialog after Escape.
- `useRewrite` aborts superseded requests, draft edits, identity changes, and unmount. It validates response coordinates against the requested selection and the original text before applying the result. `rewriteText` and `analyzeTone` accept optional AbortSignals with the same endpoint and timeout. Tone has no production UI caller.
- Backend health, preferences, personal dictionary, toolbar, settings, rewrite options, diagnostics, review groups, and competition demo keep their existing UI contracts. Completed review results are cleared when an explicit document or owner change makes them stale.

### Editor

- `useEditorAccount` retains owner-scoped Supabase tokens and resolves newer auth events ahead of late session restoration. Owner identity guards distinguish an A–B–A transition. Client-bound library reads and downloads are cancelled or fenced before updating notices, draft state, and storage.
- `useEditorLibrary`, `DocumentDashboard`, `EditorLibrarySidebar` and `useMobileLibrary` own listing and presentation. Loading, errors, search, navigation and current unavailable history/trash states remain accurate.
- `useEditorCopyAttempts` holds the save and handoff attempt refs and checkpoints the existing per-owner fingerprint and idempotency keys through `persistence.mjs` and `handoff.ts`. Draft generation and current-owner checks still apply at each durable boundary. Artifact opening verifies source identity and origin, and source and artifact reads continue through owner-authenticated client routes. A browser download checks cancellation before creating an object URL.
- `EditorWorkspace` retains the document lifecycle, draft restoration, pending-copy verification, activity context, save/handoff status, and navigation coordination. Keeping those shared transactions together preserves the current revision and pending-operation recovery semantics.

### Coworker and Fly

- Conversation history refresh order, reply lifecycle, mobile focus, message composition, memory inputs, and task brief review have separate owners. A–B–A transitions discard stale stream updates. The transport delivers SSE snapshots before EOF and keeps cancellation and deadlines active through body consumption. After a partial reply and connection error, checking that reply is available while new message submission remains gated.
- Fly separates code display, GitHub callbacks and repository links, local source drafts, verified source persistence, sandbox execution, and keyed task conversation submission. Syntax highlighting renders through React text children. The HTML preview keeps an empty iframe sandbox and a no-referrer policy and parses the fixed CSP before user markup. Mocked Chromium verified that the preview can render Bengali and embedded data images while a remote image produces no request.
- Projects, approved actions, task review, Agent actions and connector grants, goals, automation notifications, transactions and negotiations delegate feature-specific views while retaining shared admission and pending state with the owning workspace.
- Browser selection rejects late session reads. Takeover controls scope the displayed frame to the selected client, session, and frame version. The server still validates the interaction version. Independent review found that the existing frame client does not verify the version header from the image response. That remains a separate integration concern.
- Auth headers, endpoint paths, request payloads, upload keys, approval hashes, expected revisions and terms, pending action display, and separate reconciliation remain in place. The Agent engineer independently matched the bodies of all 87 checked client methods after accounting for the transport receiver. Frontend flags govern presentation. Backend owner checks and explicit human approval continue governing authority.

### Extension and design system

The locked Chrome Extension build previously emitted scripts outside the manifest and popup paths. Its build now uses the existing Vite tooling to emit independently loadable scripts at `dist/src/{background,content,popup}.js`. The host allowlist and configurable API origin remain. A local Chromium smoke activated the MV3 service worker and opened the popup with mocked traffic.

The stylesheet split preserves import and cascade order. Writing's old purple focus and selection declarations now use the existing green semantic accent and focus tokens, including their dark variants. Existing shared theme, mark and error-boundary primitives remain in use. Screen-specific controls retain the approved CSS and markup. `react-test-renderer` is declared where the new Writing integration tests run and resolves to the same locked React 18 release already used by the test runners.

## File size and cohesion

Counts include handwritten TypeScript, TSX, MJS and CSS under the four frontend apps and six audited packages. Tests and declarations are excluded. Application counts include the retained Node gateway separately.

| Measure | Before | After |
| --- | ---: | ---: |
| Audited files | 106 | 219 |
| Lines | 26,569 | 28,166 |
| TSX files | 49 | 78 |
| Files over 250 lines | 29 | 25 |
| Files over 1,000 lines | 7 | 0 |

| Module | Before | After |
| --- | ---: | ---: |
| WritingAssistant | 2,381 | 163 |
| EditorWorkspace | 1,053 | 650 |
| Writing API facade | 954 | 13 |
| Coworker client facade | 1,158 | 65 |
| FlyWorkspace | 1,124 | 315 |
| ConversationWorkspace | 1,094 | 636 |
| CoworkerWorkspace | 436 | 402 |
| ActionWorkspace | 496 | 463 |
| AutomationWorkspace | 624 | 584 |
| AgentWorkspace | 391 | 326 |
| GoalWorkspace | 396 | 361 |
| ProjectWorkspace | 465 | 320 |
| BrowserWorkspace | 299 | 260 |
| FlyCodePanel | 456 | 376 |
| FlyRepositoryPanel | 415 | 377 |
| TransactionWorkspace | 433 | 379 |
| NegotiationWorkspace | 356 | 300 |
| Writing workspace CSS entry | 1,469 | 9 |
| Writing Assistant CSS entry | 775 | 5 |
| Coworker standalone CSS entry | 1,235 | 7 |

The longer composition modules still couple state to protected operation boundaries. The larger remaining feature modules keep approval, admission or session state together where further extraction would spread lifecycle guards across multiple components. The 266-line Writing API configuration owns one base URL and override policy. The 252-line Writing Review keeps review states and mobile focus together. Existing Extension overlay, local-analysis and approved-style files retain their existing owners. Further decomposition can be guided by an independently testable seam.

## Finding disposition

| Finding | Result |
| --- | --- |
| FE-01 | Phase 04 resolved package inversion. Current workspace boundaries and standalone builds cover the retained ownership. |
| FE-02 | Writing Assistant responsibilities extracted behind the same props and editor entrypoint. |
| FE-03 | Inline deletion, explicit transaction options, stale and malformed span checks, and UTF-16 projection verified. The old live batch already accepted explicit deletions. The local Python suggestion validator still rejects an empty primary replacement. Hosted AI merge can emit explicit deletions after validation. The local validator is a Phase 07 dependency. |
| FE-04 | Writing and Coworker clients decomposed. Coworker streaming now uses the shared deadline while consuming frames incrementally. |
| FE-05 | Editor library, account, navigation and attempts extracted. All 13 named Coworker hotspots received feature-local extractions. |
| FE-06 | Rewrite identity, selected-range binding and cancellation verified. Tone's optional signal is tested at the API boundary. |
| FE-07 | Organized the three largest workspace sheets and replaced legacy focus and selection colors with semantic tokens. Comparable visual results appear below. |
| FE-08 | Hid mirrored editor text from accessibility APIs and verified keyboard focus, Escape, and deletion in Chromium. |

## Native execution

The IDs below are the native tool task paths returned by the execution harness.

| Native task | Scope and result |
| --- | --- |
| `/root/architect` | Read-only ownership and dependency-order review for analysis, Editor, save and handoff. |
| `/root/codebase_auditor` | Before inventory, route and export contracts, FE-01 through FE-08 validation. |
| `/root/writing_frontend` | Writing extraction, analysis and rewrite lifecycle, deletion, keyboard and Unicode regression tests. 25 focused tests passed at handoff. |
| `/root/coworker_frontend` | All 13 Coworker hotspots, Fly React rendering and stale Browser session prevention. 202 focused tests passed at handoff. |
| `/root/client_frontend` | Coworker client and shared HTTP streaming deadline. 40 focused tests passed at handoff and 181 method signatures and descriptors matched. |
| `/root/nlp_ml_engineer` | Read-only span and deletion audit, exact occurrence and malformed-offset findings, five backend validation tests passed. |
| `/root/agent_engineer` | Read-only agent, goal, connector, approval, browser and sandbox contract comparison. |
| `/root/security_reviewer` | Read-only Fly policy, owner cancellation, Markdown, browser frame and approval review. |
| `/root/rukh_code_reviewer` | Independent review of document transitions, source validation, interrupted reply recovery and CSS order. |
| `/root/verifier` | Pre-change and final local browser runs, screenshots, fixture comparisons and measurements. |

## Regression and visual evidence

The locked environment used Node 24.24.0, npm 11.21.3, uv 0.13.15, Python 3.13.5 and pytest 8.4.2 on Debian 13.8. Playwright 1.62.1 ran with the available local Chromium 156 fallback. The expected Playwright browser is Chromium 151.0.7922.34. The frontend used local Vite servers, mocked API and auth fixtures, and synthetic document data. Provider and staging environment variables were cleared for the Python comparison. No live provider or release action was exercised.

| Check | Before | After |
| --- | --- | --- |
| Frozen npm install | 151 packages installed | 151 packages installed, 167 audited, zero audit findings reported |
| Root Node tests | 457 passed | 482 passed, zero failed or skipped. Gateway, NLP, and shared assertion scripts also passed. |
| Root production builds | Nine workspaces | Nine workspaces, including all three Vite TypeScript checks and the Extension |
| Frozen lightweight Python | 6,074 passed, 190 skipped, 7 failed | 6,075 passed, 190 skipped, 6 failed. Every final failure is in the clean baseline. |
| Frozen Coworker Python | Pending exact comparison | Pending exact comparison |
| Vite development and preview smoke | 6 passed, 16 direct-route/reload pairs | 6 passed |
| Delayed-auth navigation | 2 passed | 2 passed |
| Chromium Writing handoff | 7 passed | 7 passed |
| Chromium keyboard and accessibility | Baseline source had no keyboard popover path | F2, Escape, Tab, deletion, focus return and accessibility snapshot passed |
| Local Fly preview policy | Source inspection | Mocked Chromium policy and benign rendering passed |
| Chromium browser-worker fixture | 31 passed, 2 failed | 32 passed, 1 failed |
| Standalone synthetic Chat fixture | Timed out waiting for `Chat with Rukh` | Same timeout |
| Unpacked Chrome Extension | Referenced script files missing from package | MV3 worker activated, classic content script injected its overlay, and the popup exchanged settings |

The remaining browser-worker failure is `real Chromium sends loopback redirects through the pinned proxy and blocks them` at `scripts/browser_worker_chromium.test.mjs:117`. The starting run also failed `real Chromium revalidates a hostname after a public-to-private DNS answer change` at line 190. It passed on replay. The standalone Chat fixture times out at `apps/coworker/test/chat-browser.mjs:45`. These tests remain visible in the evidence and retain their assertions.

The seven lightweight baseline failures are listed below. The post-change run passed the private-object same-length case. The other six had the same identities in both runs.

| Pytest node ID | Evidence |
| --- | --- |
| `tests/test_pilot_admission_verify.py::test_private_member_token_capture_rejects_in_place_mutation[same_size]` | The synthetic same-size rewrite sometimes leaves the mutation check unchanged. |
| `tests/test_pilot_workflow_eval.py::test_snapshot_bytes_match_the_claimed_historical_git_revision` | The local Git object `602f76f73ad845fe3ac4b4cb133fd8a07dbd20a8` is missing. |
| `tests/test_ruke_pilot_eval.py::test_day9_evidence_read_rejects_in_place_change[same_size]` | The synthetic in-place change sometimes fails to raise the expected evidence error. |
| `tests/test_staging_day2_archive_attestation.py::test_postgres_dump_hash_rejects_mutation_during_stream[overwrite_same_length]` | The fixture sometimes fails to observe the overwrite during the synthetic stream. |
| `tests/test_staging_object_backup.py::test_private_object_blob_rejects_mutation_during_read[same_length]` | The baseline rejected the blob with a checksum error while the fixture expected a changed-or-size error. |
| `tests/test_staging_release_evidence.py::test_rollout_manifest_rejects_in_place_mutation_during_single_descriptor_read[equal_length_rewrite]` | The synthetic equal-length write sometimes fails to raise the expected mutation error. |
| `tests/test_staging_release_evidence.py::test_rollout_manifest_rejects_in_place_mutation_during_single_descriptor_read[after_eof]` | The synthetic write after EOF sometimes fails to raise the expected mutation error. |

Each lightweight run recorded 85 dedicated PostgreSQL skips, 72 collection skips for unavailable extras or infrastructure, and the same remaining skip reasons. These include PostgreSQL binaries, optional Coworker packages, Temporal, real isolated worker images, AppArmor, PDF fidelity fixtures, and dedicated staging prerequisites. The exact file-level `-rs` reasons and JUnit evidence are retained in `/tmp/rukh-p06-light-clean-baseline.{log,xml}` and `/tmp/rukh-p06-light-after-verified.{log,xml}`. The frozen lock check, release contract check, and the focused Python frontend contract checks passed.

Captured 40 before/after public-route screenshots of the Writing library, editor, Coworker and Fly, at 375×812, 390×844, 768×1024, 1366×768 and 1440×900, in light and dark themes. Thirty-two pairs are pixel identical. Four desktop Editor pairs show the intended removal of a stale demo preview. The remaining four differences are 5–12 border antialias pixels. All 40 pairs kept the expected theme and viewport geometry without horizontal overflow or page errors. Six additional authenticated Coworker conversation pairs were pixel identical across three viewport sizes and both themes. The screenshot directories, comparison JSON and test logs are retained under `/tmp/rukh-phase06-*`.

### Bundle and rendering measurements

Totals below are bytes across emitted JavaScript or CSS assets, with independent gzip compression per asset, using the same synthetic environment and Vite configuration.

| App | JS raw before → after | JS gzip before → after | CSS raw before → after | CSS gzip before → after |
| --- | ---: | ---: | ---: | ---: |
| Web Editor | 948,430 → 974,242 | 260,127 → 268,853 | 259,087 → 259,126 | 42,425 → 42,412 |
| Coworker | 809,041 → 821,811 | 220,420 → 225,299 | 181,764 → 181,764 | 30,266 → 30,266 |
| Editor | 548,874 → 563,495 | 152,783 → 157,698 | 97,210 → 97,249 | 15,779 → 15,764 |

The interleaved performance check alternated 10 baseline and final pairs in one Chromium instance with cold contexts and a fixed 1,823-UTF-16-unit Bengali document. Cold library readiness medians were 293.60 → 344.90 ms, with a paired median change of +65.35 ms and a range of −89.80 to +210.00 ms. Input to word-count mutation medians were 2.60 → 3.30 ms, with a paired median change of +0.45 ms and a range of −1.90 to +2.70 ms. These local timings show a slower median alongside substantial variation. Production Core Web Vitals and React Profiler measurements are outside this evidence.

## Remaining qualification and Phase 07 readiness

PostgreSQL 17/18, Temporal replay, production browser and sandbox isolation, deployed Supabase authentication, hosted provider flows and staging authorization remain separate infrastructure qualification gates. Phase 07 can use the normalized frontend editing and transport interfaces after authorization. Its local-validator investigation must preserve exact span, privacy and LLM diagnostic contracts. Phase 08 remains outside this phase. The Phase 06 implementation and browser checks do not activate any feature or confer production qualification.
