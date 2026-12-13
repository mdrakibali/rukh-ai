# 10 — Security, Privacy, Isolation & Authorization Audit

**Mode:** Strictly static inspection (zero live network/staging probes performed).

## Verified Security Controls
- **JWT & Owner Isolation (`auth.py`, `api.py`):** Asymmetric `RS256`/`ES256` JWKS verification (`kid` bounds, `iss`/`aud`/`exp`/`iat`/`sub`, `role="authenticated"`, `is_anonymous != true`, `follow_redirects=False`, 64 KB cap); every `/api/v1` user route enforces `Identity` (`require_principal`), worker routes use `hmac.compare_digest` on worker tokens.
- **OAuth & Approval Boundaries (`actions.py`, `approval_boundary.py`, `permission_gateway.py`, `credential_broker.py`):** PKCE verifier sealed in `TokenVault`, `with_for_update()` on `consume_oauth`, `Connection` locked before `ExternalAction` claim, immutable `stable_digest(preview)` and `destinations_sha256` checks, `outcome_unknown` reconciliation.
- **Browser SSRF & Sandbox Isolation (`browser.py`, `browser_pinned_proxy.mjs`, `sandbox.py`, `sandbox_worker.py`, `infra/sandbox-worker.apparmor`):** HTTPS-only, `ipaddress.is_global`, `net.BlockList` CONNECT proxy, `bwrap` namespace isolation (`--unshare-user/pid/ipc/net/uts`), AppArmor profile, isolated `sandbox_preview_origin` rejecting cookies/auth/origin with `script-src 'none'`.
- **Secrets & Feature Flags:** Zero secrets in `VITE_*` or client code; `SHUDDHO_LOG_RAW_TEXT=false` default; all new Coworker/browser/sandbox/transaction flags default to `false`.

---

## Material Security & Config Findings

### `SEC-01`: Unauthenticated & Over-Privileged `@claude` GitHub Actions Trigger
- **Location:** `.github/workflows/claude.yml:2-28` (`on: issue_comment / pull_request_review_comment / issues`, `if: contains(..., '@claude')`, `permissions`, `anthropics/claude-code-action@beta`)
- **Problem:** Any external GitHub user can trigger `@claude` on public issues/PRs without an `author_association` or actor gate. The job grants `contents: write`, `pull-requests: write`, `issues: write`, `id-token: write`, `actions: read`, exposes `ANTHROPIC_API_KEY` + `GITHUB_TOKEN`, and uses an unpinned `@beta` tag. (Confirmed by `code-reviewer`.)
- **Severity & confidence:** **High** | **High**
- **Affected deps:** `.github/workflows/claude.yml`, GitHub secrets & repo write permissions
- **Recommended action:** Gate `if:` on `author_association` in `['OWNER', 'MEMBER', 'COLLABORATOR']`, reduce `permissions` to least privilege, and pin `anthropics/claude-code-action` to a full 40-char commit SHA.
- **Expected benefit:** Blocks unauthorized external trigger of AI agent with write permissions and API keys.
- **Regression risk:** Low (external commenters require maintainer invocation).
- **Required verification:** Workflow YAML validation + non-collaborator `@claude` dry-run check.
- **Target phase:** Phase 03 (Immediate hardening)

### `SEC-02` / `CFG-03`: Read-Only Agents Grant General-Purpose `run_command`
- **Location:** `.agents/agents/{architect,codebase-auditor,code-reviewer,security-reviewer}.md:6`
- **Problem:** These 4 read-only roles omit `write_file`/`edit_file` and set `commandExecutionPolicy: sandbox`, but still grant `run_command` in YAML `tools:` (relying on prompt restraint for read-only shell usage). (Confirmed by `code-reviewer`.)
- **Severity & confidence:** Medium | High
- **Affected deps:** `.agents/agents/*.md`
- **Recommended action:** Remove `run_command` if dedicated read-only search/list tools become available in the host runtime, or enforce a read-only command allowlist at the harness layer.
- **Expected benefit:** Mechanical least-privilege enforcement.
- **Regression risk:** Low–Medium (read-only agents need `grep`/`wc` capability if dedicated search tools aren't exposed).
- **Required verification:** Inspect `.agents/agents/*.md` and test `agy agents` / subagent invocation.
- **Target phase:** Phase 03

### `SEC-03`: Overly Broad Production CORS Regex for Chrome Extensions & Localhost with `allow_credentials=True`
- **Location:** `services/api/shuddho_api/app.py:98-104` (`ALLOWED_ORIGIN_REGEX`), `313-321` (`CORSMiddleware`)
- **Problem:** Unconditionally allows any `chrome-extension://[a-p]{32}` ID and any `http(s)://localhost|127.0.0.1:<port>` in production, paired with `allow_credentials=True` (only `SHUDDHO_VERCEL_PREVIEW_REGEX` is gated). *(Confirmed by `code-reviewer` with nuance: not a `*` wildcard, but broader than least-privilege in production.)*
- **Severity & confidence:** Medium | High
- **Affected deps:** `services/api/shuddho_api/app.py`, `apps/chrome-extension`, local dev setups
- **Recommended action:** Gate localhost regex behind an explicit dev flag (default `false` in production) and pin `chrome-extension://` to explicit published IDs when shipped.
- **Expected benefit:** Tighter production CORS surface.
- **Regression risk:** Low–Medium (local dev must use `SHUDDHO_ALLOWED_ORIGINS` or dev flag).
- **Required verification:** `tests/test_api_app.py` + CORS unit tests for prod vs dev.
- **Target phase:** Phase 03 / Phase 09

### `SEC-04` / `CFG-01`: TypeScript Glob in Python/FastAPI Rule
- **Location:** `.agents/rules/05-fastapi.md:3`
- **Problem:** Includes `**/apps/api/**/*.ts` in a Python FastAPI rule.
- **Severity & confidence:** Low | High
- **Recommended action:** Remove `**/apps/api/**/*.ts` from `05-fastapi.md`.
- **Target phase:** Phase 03

### `SEC-05` / `CFG-02`: `code-reviewer` Agent Name Collision
- **Location:** `.agents/agents/code-reviewer.md:2`
- **Problem:** Shadows CodeRabbit plugin's `code-reviewer` agent.
- **Severity & confidence:** Low | High
- **Recommended action:** Rename workspace agent to `rukh-code-reviewer` and update `AGENTS.md`.
- **Target phase:** Phase 03

---

## Unverified Live / Hosted Security Gates (`NOT VERIFIED`)
1. Live Supabase JWKS endpoint and staging/production JWT enforcement.
2. Live Render/Vercel env config (`SHUDDHO_ALLOWED_ORIGINS`, `SHUDDHO_LOG_RAW_TEXT=false`, `SHUDDHO_SANDBOX_PREVIEW_ORIGIN` separation).
3. Kernel AppArmor (`shuddho-sandbox-worker`) and `bwrap`/seccomp enforcement on live sandbox hosts.
4. Live Google/Microsoft/LinkedIn OAuth callbacks and connector push webhooks.
