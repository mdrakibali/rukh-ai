"""Focused regression tests for Phase 08 AGT-03, AGT-04 steering fallback, and AGT-05."""
from __future__ import annotations

import asyncio
from types import SimpleNamespace

import pytest

from services.coworker.actions import ActionService
from services.coworker.agent_runtime import AgentRuntime
from services.coworker.agent_schemas import AgentV3Decision
from services.coworker.agent_step_executors import execute_sandbox_step
from services.coworker.agent_tools import tool
from services.coworker.errors import CoworkerError


def test_agt03_sandbox_step_cancels_orphaned_session_on_link_failure() -> None:
    cancelled: list[tuple[str, str]] = []

    class FakeSandbox:
        def create(self, owner_id: str, req, idempotency_key: str):
            return {"id": "sbx-orphan-1"}, True

        def cancel_for_cleanup(self, owner_id: str, session_id: str) -> None:
            cancelled.append((owner_id, session_id))

    class FakeRepo:
        def begin_invocation(self, run_id: str, ordinal: int) -> None:
            return None

        def step_resource(self, run_id: str, ordinal: int):
            return None

        def link_invocation_resource(self, run_id: str, ordinal: int, rtype: str, rid: str) -> None:
            raise CoworkerError("agent_cancelled", "Run cancelled mid-link.", 409)

    runtime = SimpleNamespace(
        repo=FakeRepo(),
        container=SimpleNamespace(
            settings=SimpleNamespace(agent_sandbox_tool_enabled=True),
            sandbox=FakeSandbox(),
        ),
    )
    run = {"owner_id": "owner-1", "runtime_version": 3}
    spec = tool("sandbox.execute_python")
    args = spec.validate({"source": "print(1)"})

    with pytest.raises(CoworkerError, match="Run cancelled mid-link."):
        execute_sandbox_step(runtime, run, "run-1", 1, spec, args)

    assert cancelled == [("owner-1", "sbx-orphan-1")]


def test_agt04_decide_v3_steering_burst_falls_back_to_bounded_wait() -> None:
    settled: list[tuple] = []

    class FakeRepo:
        def worker_run(self, run_id: str) -> dict:
            return {
                "owner_id": "owner-1",
                "runtime_version": 3,
                "cancel_requested": False,
                "state": "running",
                "goal": "Draft a report",
                "tool_allowlist": ["report.create"],
                "steering_revision": 3,
                "steering_instructions": [],
                "output_language": "en",
                "actions": [],
                "project_id": None,
                "conversation_id": None,
                "document_ids": [],
            }

        def v3_activity_result(self, run_id: str, activity_key: str):
            return None

        def assert_v3_within_deadline(self, run_id: str) -> None:
            return None

        def get(self, owner_id: str, run_id: str) -> dict:
            return {"steps": []}

        def verified_observations(self, owner_id: str, run_id: str) -> list:
            return []

        def v3_remaining_budget(self, run_id: str) -> dict:
            return {"remaining_tokens": 1000, "remaining_cost_microusd": 1000}

        def v3_can_complete(self, run_id: str) -> bool:
            return True

        def reserve_planner(self, run_id: str, reservation_key: str) -> dict:
            return {"call": 1}

        def commit_v3_decision(self, *args, **kwargs):
            raise CoworkerError("agent_steering_changed", "Steering updated.", 409)

        def settle_planner_capacity(self, *args, **kwargs) -> None:
            settled.append((args, kwargs))

    class FakePlanner:
        async def decide(self, *args, **kwargs):
            decision = AgentV3Decision(decision="complete")
            return decision, 10, 5, {
                "model": "deepseek-flash",
                "prompt_sha256": "p" * 64,
                "tool_schema_sha256": "t" * 64,
                "input_tokens": 5,
                "output_tokens": 5,
            }

    class FakeContext:
        def planner_context(self, *args, **kwargs):
            return "", []

    container = SimpleNamespace(
        agent=FakeRepo(),
        settings=SimpleNamespace(
            intelligent_planner_enabled=True,
            agent_v3_planner_cost_microusd_per_1k_tokens=0,
            work_services_enabled=True,
            research_services_enabled=False,
            artifact_services_enabled=False,
            actions_enabled=False,
            agent_browser_read_enabled=False,
            agent_sandbox_tool_enabled=False,
            code_execution_enabled=False,
            browser_enabled=False,
            agent_runtime_v3_enabled=True,
            agent_action_selection_enabled=False,
            agent_v3_planner_token_budget=1000,
            max_agent_v3_planner_calls=4,
        ),
        context=FakeContext(),
        memory=None,
    )
    runtime = AgentRuntime(container, runner=SimpleNamespace(), planner=FakePlanner())

    result = asyncio.run(runtime.decide_v3("run-1", activity_key="act-1", _steering_retry=2))
    assert result == {"decision": "wait", "wait_seconds": 1}
    assert len(settled) == 1


def test_agt05_action_reconcile_settles_to_outcome_unknown_on_unexpected_exception() -> None:
    finished: list[tuple] = []

    class FakeActionRepo:
        settings = SimpleNamespace(actions_enabled=True, connector_trust_boundary_enabled=False)

        def finish(self, action_id: str, state: str, **kwargs) -> None:
            finished.append((action_id, state, kwargs))

    class BrokenAdapter:
        async def reconcile(self, action, token):
            raise RuntimeError("unexpected transport crash")

    service = ActionService(FakeActionRepo(), {})
    action = {
        "id": "act-99",
        "kind": "email_send",
        "preview": {"provider": "google"},
    }
    asyncio.run(service.reconcile(action, adapter=BrokenAdapter(), token="secret-token"))

    assert finished == [("act-99", "outcome_unknown", {"error_code": "outcome_unknown"})]
