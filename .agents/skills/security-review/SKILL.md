---
name: security-review
description: Perform an adversarial read-only security, privacy, isolation, and authorization review of Shuddho code, configurations, or diffs. Use when reviewing auth, secrets, CORS, browser/sandbox workers, transactions, or release gates; do not use to edit code or manufacture live security certifications.
---

# Security Review

## When to use / When not to use

- **Use** before merging changes touching `auth.py`, `api.py`, `app.py`, OAuth/connectors, `browser.py`/`browser_worker*`, `sandbox.py`/`sandbox_worker*`, `actions.py`, `transaction_*`, `VITE_*` build configs, CORS, or `.github/workflows/`.
- **Do not use** to modify application files directly (report findings to the caller or implementation agent) or claim live staging penetration tests passed from static review.

## Required context and rules

- Read `.agents/rules/13-security.md`, `.agents/rules/11-agent-temporal.md`, `.agents/rules/12-database-auth.md`, and `.agents/rules/10-llm-integration.md`.

## Workflow

Inspect the target diff or modules across these mandatory security gates:

1. **Credentials & client boundaries**: Confirm zero API keys, OAuth secrets, signing keys, or DB URLs appear in `apps/**`, `packages/**`, `VITE_*`, logs, Temporal histories, or fixtures.
2. **Authentication & ownership**: Verify `require_principal` JWT validation (`RS256`/`ES256`, issuer/audience/exp/non-anon), `owner_id` scoping on every read/write/FK, and re-verification after revocation/deletion.
3. **Untrusted input & prompt injection**: Check that file/email/web contents stay labeled as data and cannot alter tool permissions, destinations, or approval terms.
4. **Approvals & transactions**: Verify immutable preview/terms/source hash bindings, exact action allowlists, idempotent duplicate handling, and `outcome_unknown` reconciliation (no blind resend).
5. **Egress, SSRF & worker isolation**: Inspect `follow_redirects=False`, pinned DNS/private-IP blocking (`browser_pinned_proxy.mjs`), AppArmor/no-network sandbox constraints, preview-origin isolation, and exact CORS origins.
6. **Dependency & supply-chain posture**: Check `apps/web-editor/test/dependency-security.test.mjs`, lockfile integrity, and workflow permissions.

## Verification

- Cite exact file paths, line numbers, exploit/failure scenarios, and existing test coverage (or missing regression tests) for every finding.

## Failure and blocker handling

- If external staging credentials, AppArmor kernel support, or live OAuth tenants are inaccessible, review source/CI policy contracts and flag live boundary verification as `NOT VERIFIED`.

## Output / handoff format

Group findings by severity (`Critical` / `High` / `Medium` / `Low` / `Informational`) with `Location | Risk | Exploit/Failure Path | Required Fix | Regression Test Needed`.
