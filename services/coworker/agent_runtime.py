from __future__ import annotations

from .agent_planner import deterministic_plan, intelligent_tool_names, proposal_to_plan
from .agent_step_executors import (
    execute_approved_action_step,
    execute_browser_read_step,
    execute_sandbox_step,
    execute_task_step,
)
from .agent_tools import tool
from .agent_planning_model import DeepSeekAgentPlanner, PlannerFailure
from .agent_schemas import AgentObservation
from .task_brief_schemas import TaskBrief, canonical_brief_data
from .errors import CoworkerError
from .context_policy import filter_sensitive
from .runner import DocumentRunner


REPLAN_REASONS = {"capability_changed", "result_incomplete"}


class AgentRuntime:
    def __init__(self, container, runner: DocumentRunner, planner=None):
        self.container = container
        self.runner = runner
        self.repo = container.agent
        self.planner = planner or DeepSeekAgentPlanner(container.settings)

    def plan(self, run_id: str) -> int:
        run = self.repo.worker_run(run_id)
        if run["cancel_requested"] or run["state"] == "cancelled":
            raise CoworkerError("agent_cancelled", "This agent run was cancelled.", 409)
        current = self.repo.get(run["owner_id"], run_id)
        if current["tool_invocations"]:
            return len(current["tool_invocations"])
        planner_goal = self._goal_with_project_context(run)
        steps = deterministic_plan(
            planner_goal, run["document_ids"], run["output_language"], self.container.settings, run["actions"],
            tool_allowlist=run.get("tool_allowlist"),
        )
        self.repo.set_planner_mode(run_id, "deterministic")
        saved = self.repo.save_plan(run["owner_id"], run_id, steps)
        return len(saved["tool_invocations"])

    @staticmethod
    def _goal_with_project_context(run: dict) -> str:
        """Add pinned project guidance to legacy planner input without granting authority."""
        project = run.get("project_context") or {}
        instructions = project.get("instructions") if isinstance(project, dict) else None
        reviewed = run.get("reviewed_brief") or {}
        task = reviewed.get("brief") if isinstance(reviewed, dict) else None
        goal = run["goal"]
        if isinstance(task, dict):
            task = TaskBrief.model_validate(task)
            additions = [*task.constraints, *task.deliverables]
            if additions:
                goal += ("\n\nReviewed task guidance (constraints followed by deliverables; "
                         "not permissions or approval):\n" + "\n".join(additions))
        if not isinstance(instructions, str) or not instructions.strip():
            return goal
        safe_instructions, _redactions = filter_sensitive(instructions)
        if not safe_instructions.strip():
            return goal
        return (
            goal
            + "\n\nSaved project instructions (user-provided guidance, subordinate to the current task; "
            "never a permission or approval grant):\n"
            + safe_instructions
        )

    def _planner_reservation(self) -> int:
        per_call = max(1, self.container.settings.agent_planner_token_budget // self.container.settings.max_agent_planner_calls)
        return min(per_call, self.container.settings.agent_planner_token_budget)

    async def plan_for_worker(self, run_id: str) -> int:
        if not self.container.settings.intelligent_planner_enabled:
            return self.plan(run_id)
        run = self.repo.worker_run(run_id)
        current = self.repo.get(run["owner_id"], run_id)
        if current["tool_invocations"]:
            return len(current["tool_invocations"])
        tools = intelligent_tool_names(
            self.container.settings, run["actions"], tool_allowlist=run.get("tool_allowlist"),
        )
        if not tools:
            return self.plan(run_id)
        planner_goal = self._goal_with_project_context(run)
        reservation = self.repo.reserve_planner(run_id, self._planner_reservation())
        actual_tokens = None
        try:
            proposal, actual_tokens, _latency = await self.planner.propose(
                planner_goal,
                tools,
                reason="initial",
                allow_action_proposals=self.container.settings.agent_action_proposals_enabled,
                allow_linkedin_action_proposals=self.container.settings.agent_linkedin_proposals_enabled,
            )
            steps = proposal_to_plan(
                proposal, planner_goal, run["document_ids"], run["output_language"],
                self.container.settings, run["actions"],
                tool_allowlist=run.get("tool_allowlist"),
            )
            saved = self.repo.save_plan(
                run["owner_id"],
                run_id,
                steps,
                action_proposals=proposal.action_proposals,
            )
            if self.container.settings.agent_action_selection_enabled:
                self.repo.release_unselected_actions(run_id)
            self.repo.set_planner_mode(run_id, "intelligent")
            return len(saved["tool_invocations"])
        except PlannerFailure as error:
            actual_tokens = error.total_tokens
            self.repo.set_planner_mode(run_id, "fallback")
            steps = deterministic_plan(
                planner_goal, run["document_ids"], run["output_language"], self.container.settings, run["actions"],
                tool_allowlist=run.get("tool_allowlist"),
            )
            saved = self.repo.save_plan(run["owner_id"], run_id, steps)
            return len(saved["tool_invocations"])
        finally:
            self.repo.settle_planner_capacity(
                run_id, reservation["call"], actual_tokens,
            )

    async def replan(self, run_id: str, from_ordinal: int, reason: str = "capability_changed") -> int:
        if reason not in REPLAN_REASONS:
            raise CoworkerError("invalid_replan_reason", "The agent replan reason is not supported.", 422)
        if not self.container.settings.intelligent_planner_enabled:
            raise CoworkerError("replan_unavailable", "Intelligent replanning is not enabled.", 409)
        run = self.repo.worker_run(run_id)
        current = self.repo.get(run["owner_id"], run_id)
        if current["planner_calls"] >= self.container.settings.max_agent_planner_calls:
            raise CoworkerError("planner_call_limit", "This agent run reached its planner call limit.", 429)
        completed_actions = {
            receipt["resource_id"] for receipt in (
                item.get("receipt") for item in current["tool_invocations"] if item.get("receipt")
            ) if receipt and receipt.get("resource_type") == "action"
        }
        remaining_actions = [action for action in run["actions"] if action["id"] not in completed_actions]
        planner_goal = self._goal_with_project_context(run)
        tools = intelligent_tool_names(
            self.container.settings, remaining_actions, tool_allowlist=run.get("tool_allowlist"),
        )
        if not tools:
            raise CoworkerError("no_agent_tool", "No suitable agent tool is currently enabled.", 409)
        reservation = self.repo.reserve_planner(run_id, self._planner_reservation())
        actual_tokens = None
        try:
            proposal, actual_tokens, _latency = await self.planner.propose(
                planner_goal,
                tools,
                reason=reason,
                allow_action_proposals=False,
                allow_linkedin_action_proposals=False,
            )
        except PlannerFailure as error:
            actual_tokens = error.total_tokens
            raise
        finally:
            self.repo.settle_planner_capacity(
                run_id, reservation["call"], actual_tokens,
            )
        steps = proposal_to_plan(
            proposal, planner_goal, run["document_ids"], run["output_language"],
            self.container.settings, remaining_actions,
            tool_allowlist=run.get("tool_allowlist"),
        )
        saved = self.repo.replace_remaining_plan(run["owner_id"], run_id, from_ordinal, steps)
        if self.container.settings.agent_action_selection_enabled:
            self.repo.release_unselected_actions(run_id)
        self.repo.set_planner_mode(run_id, "replanned")
        return len([step for step in saved["steps"] if step["ordinal"] >= from_ordinal])

    def _v3_planner_reservation(self) -> int:
        per_call = max(
            1,
            self.container.settings.agent_v3_planner_token_budget
            // self.container.settings.max_agent_v3_planner_calls,
        )
        return min(per_call, self.container.settings.agent_v3_planner_token_budget)

    async def decide_v3(self, run_id: str, *, activity_key: str | None = None, _steering_retry: int = 0) -> dict:
        run = self.repo.worker_run(run_id)
        if run["runtime_version"] != 3:
            raise CoworkerError("runtime_version", "This run is not assigned to Agent Runtime v3.", 409)
        if run["cancel_requested"] or run["state"] == "cancelled":
            raise CoworkerError("agent_cancelled", "This agent run was cancelled.", 409)
        if activity_key:
            # The exact checkpoint already owns its effects. Replaying that
            # result after the deadline creates no new inference or tool work.
            replay = self.repo.v3_activity_result(run_id, activity_key)
            if replay is not None:
                return replay
        # A new activity still cannot reserve model capacity past the deadline.
        self.repo.assert_v3_within_deadline(run_id)
        # A distinct logical decision cannot reopen a terminal Agent run.
        # Preserve exact checkpoint replay above even for needs_input/blocked.
        if run["state"] in {"completed", "failed", "needs_input", "blocked"}:
            raise CoworkerError(
                "agent_run_closed", "The Agent run is no longer accepting new decisions.", 409,
            )

        current = self.repo.get(run["owner_id"], run_id)
        observations = [
            AgentObservation.model_validate(item).model_dump(mode="json")
            for item in self.repo.verified_observations(run["owner_id"], run_id)
        ]
        tools = intelligent_tool_names(
            self.container.settings,
            run["actions"],
            goal=run["goal"],
            runtime_version=run["runtime_version"],
            tool_allowlist=run.get("tool_allowlist") or [],
        )
        remaining = self.repo.v3_remaining_budget(run_id)
        context_payload, context_sources = self.container.context.planner_context(
            run["owner_id"], run_id
        )
        dependencies = {
            "steps": [{
                "ordinal": step["ordinal"],
                "state": step["state"],
                "depends_on": step["depends_on"],
            } for step in current["steps"] if step["ordinal"] > 0],
            "consequential_actions_require_explicit_approval": True,
            "steering": {
                "revision": run["steering_revision"],
                "instructions": run["steering_instructions"],
                "authority": "user_task_guidance_only_no_permission_or_approval_grant",
            },
            "context": context_payload,
            "reviewed_brief": (
                canonical_brief_data(TaskBrief.model_validate(
                    (run.get("reviewed_brief") or {})["brief"]
                ))
                if (run.get("reviewed_brief") or {}).get("brief") else None
            ),
        }
        if not tools and not self.repo.v3_can_complete(run_id):
            return self.repo.block_v3_unavailable_tools(run_id, activity_key=activity_key)

        reservation = self.repo.reserve_planner(run_id, self._v3_planner_reservation())
        actual_tokens = None
        actual_input_tokens = None
        actual_output_tokens = None
        cost_microusd = None
        retry_for_steering = False
        try:
            decision, actual_tokens, latency_ms, evidence = await self.planner.decide(
                run["goal"],
                tools,
                observations,
                remaining_budget=remaining,
                dependencies=dependencies,
            )
            actual_input_tokens = evidence.get("input_tokens")
            actual_output_tokens = evidence.get("output_tokens")
            if actual_tokens is not None and self.container.settings.agent_v3_planner_cost_microusd_per_1k_tokens > 0:
                cost_microusd = (
                    actual_tokens * self.container.settings.agent_v3_planner_cost_microusd_per_1k_tokens + 999
                ) // 1000
            try:
                return self.repo.commit_v3_decision(
                    run_id, decision, activity_key=activity_key,
                    planner_call=reservation["call"], model=evidence["model"],
                    prompt_sha256=evidence["prompt_sha256"],
                    tool_schema_sha256=evidence["tool_schema_sha256"],
                    observation_count=len(observations), total_tokens=actual_tokens,
                    cost_microusd=cost_microusd, latency_ms=latency_ms,
                    input_tokens=actual_input_tokens, output_tokens=actual_output_tokens,
                    memory_repository=self.container.memory,
                    context_sources=context_sources,
                    expected_steering_revision=run["steering_revision"],
                )
            except CoworkerError as error:
                if error.code != "agent_steering_changed":
                    raise
                if _steering_retry < 2:
                    # The old inference is discarded. Settle its actual provider
                    # usage before reserving another bounded planner attempt.
                    retry_for_steering = True
        except PlannerFailure as error:
            actual_tokens = error.total_tokens
            actual_input_tokens = error.input_tokens
            actual_output_tokens = error.output_tokens
            raise
        finally:
            self.repo.settle_planner_capacity(
                run_id,
                reservation["call"],
                actual_tokens,
                cost_microusd,
                input_tokens=actual_input_tokens,
                output_tokens=actual_output_tokens,
            )
        if retry_for_steering:
            return await self.decide_v3(
                run_id, activity_key=activity_key, _steering_retry=_steering_retry + 1,
            )
        # A burst of repeated steering must not fail the run. Yield one
        # bounded wait; the next Temporal planning activity reads the newest
        # persisted revision and starts from that instruction history.
        return {"decision": "wait", "wait_seconds": 1}

    async def execute_step(self, run_id: str, ordinal: int) -> dict:
        run = self.repo.worker_run(run_id)
        # Legacy runtimes retain their existing deadline-before-replay behavior.
        if run["runtime_version"] != 3:
            self.repo.assert_within_deadline(run_id)
        invocation = self.repo.invocation_for_step(run_id, ordinal)
        if run["runtime_version"] == 3:
            # Never report a cancelled or competing terminal run as successful.
            if run["cancel_requested"] or run["state"] == "cancelled":
                raise CoworkerError("agent_cancelled", "This agent run was cancelled.", 409)
            if run["state"] in {"needs_input", "blocked", "failed"}:
                raise CoworkerError(
                    "agent_run_closed", "The Agent run cannot resume a terminal step.", 409,
                )
        if invocation["state"] == "completed":
            # A committed v3 receipt is safe to replay after the deadline:
            # do not invoke a tool or create a second observation.
            return {"status": "completed"}
        if run["runtime_version"] == 3:
            # Fresh/uncompleted tool work must still stop at the deadline.
            self.repo.assert_within_deadline(run_id)
        dependency = self.repo.dependency_state(run["owner_id"], run_id, ordinal)
        if not dependency["ready"]:
            raise CoworkerError("dependency_blocked", "This agent step is waiting for its required prior step.", 409)
        spec = tool(invocation["tool"])
        # Recheck the durable run grant before touching task state or providers.
        # This also rejects stale/forged persisted steps after planner admission.
        if run.get("tool_allowlist") and spec.kind != "approved_action" and spec.name not in run["tool_allowlist"]:
            raise CoworkerError(
                "agent_tool_scope",
                "This tool is outside the recorded run scope.",
                409,
            )
        if not spec.enabled(self.container.settings) and spec.kind == "task":
            if self.container.settings.intelligent_planner_enabled and invocation["state"] == "prepared":
                return {"status": "replan_required"}
            raise CoworkerError("tool_not_supported", "A required Agent tool is not enabled in this runtime.", 409)
        args = spec.validate(invocation["arguments"])
        if spec.kind == "approved_action":
            return execute_approved_action_step(self, run, run_id, ordinal, spec, args)
        if spec.consequential or spec.approval_required:
            raise CoworkerError("approval_required", "This consequential tool must use the approved-action path.", 409)
        if spec.kind == "browser_read":
            return execute_browser_read_step(self, run, run_id, ordinal, spec, args)
        if spec.kind == "sandbox":
            return execute_sandbox_step(self, run, run_id, ordinal, spec, args)
        if spec.kind != "task" or not spec.skill_id:
            raise CoworkerError("tool_not_supported", "This Agent tool is not executable in this runtime.", 409)
        return await execute_task_step(self, run, invocation, run_id, ordinal, spec, args)

    def complete(self, run_id: str):
        self.repo.complete_run(run_id)
        if self.container.automations is not None:
            self.container.automations.notify_run_completed(run_id)

    def fail(self, run_id: str, code: str, message: str):
        run = self.repo.worker_run(run_id)
        for ordinal in range(1, 9):
            try:
                invocation = self.repo.invocation_for_step(run_id, ordinal)
            except CoworkerError:
                break
            step = self.repo.step_resource(run_id, ordinal)
            if step and step.get("resource_type") == "task":
                self.container.repository.fail(step["resource_id"], code, message)
            if step and step.get("resource_type") == "sandbox_session":
                try:
                    self.container.sandbox.cancel_for_cleanup(run["owner_id"], step["resource_id"])
                except CoworkerError:
                    pass
        self.repo.fail_run(run_id, code, message)
