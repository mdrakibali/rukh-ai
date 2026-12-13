---
trigger: model_decision
description: "Apply when modifying Coworker agent runtime, Temporal workflows/activities, automations, browser/sandbox workers, Fly coding, or external transactions."
---

# Agent Runtime, Temporal & Transaction Rules

- **Temporal replay & determinism**: Preserve existing workflow names and history replay compatibility (`AgentWorkflow`, `AgentWorkflowV2`, `AgentWorkflowV3`, `AutomationOccurrenceWorkflow`, `ApprovedActionWorkflow`, etc. in `services/coworker/workflow.py`). Introduce incompatible history shapes only under a new workflow version (`task_workflow_versions.py`). Keep workflow histories free of raw user text, provider reasoning, and secrets; perform network/DB/model I/O exclusively in activities.
- **One coordinator, one scheduler, one action ledger**: Reuse PostgreSQL (`cw_*`), Temporal Schedules + outbox reconciler (`automation_scheduler.py`), and `ExternalAction` (`action_repository.py`, `transaction_repository.py`). Never add a competing orchestrator, database cron timer, or second mutation ledger.
- **Typed decisions & budgets**: `AgentRuntime` v3 (`observe -> decide -> execute -> verify`) validates typed decisions (`next_step`, `needs_input`, `awaiting_approval`, `wait`, `blocked`, `complete`), reserves model/account/run token and cost budgets across parent/child calls, and completes only on verified outputs/receipts.
- **Tool, browser & sandbox isolation**: Keep tools code-owned, typed, and narrow. Browser workers (`scripts/browser_worker.mjs`, `services/coworker/browser.py`) and sandbox workers (`scripts/sandbox_worker.py`, `services/coworker/sandbox.py`, `Dockerfile.sandbox-worker`) must stay isolated without production secrets, host mounts, or private-network SSRF access. Never auto-promote generated code or skills into production authority.
- **Exact human approvals & idempotent transactions**: Consequential external mutations require deterministic UI/API approval bound to immutable preview, terms, counterparty/destination, and source revision hashes. Identical binding replay is idempotent; changed bindings conflict/invalidate. Accepted-then-lost provider responses transition to `outcome_unknown` for reconciliation — **never blindly resend**.
- **Feature gates**: Keep new Coworker, browser, sandbox, skill, and transaction flags default-off (`false` / empty `SHUDDHO_PERSONAL_TRANSACTION_OPERATIONS`) and registered in `scripts/release_contract.py`.
