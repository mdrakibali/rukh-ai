"""Tool-kind step executors extracted from AgentRuntime."""
from __future__ import annotations

import asyncio
import hashlib
import json

from .browser import normalize_browser_target
from .browser_schemas import BrowserSessionCreate
from .browser_sources import BROWSER_SOURCE_MEDIA_TYPE, browser_source_identity
from .errors import CoworkerError
from .sandbox_schemas import SandboxExecutionCreate, SandboxSessionCreate
from .schemas import ResearchOptions, TaskCreate
from .tool_execution import execute_tool_contract, normalize_tool_error, validate_tool_result


def execute_approved_action_step(runtime, run: dict, run_id: str, ordinal: int, spec, args) -> dict:
    action = runtime.container.actions.repo.get(run["owner_id"], str(args.action_id))
    state = action["state"]
    if state == "succeeded":
        summary = {"action_state": state, "provider_confirmed": True}
        runtime.repo.finish_invocation(run_id, ordinal, "action", action["id"], summary)
        validate_tool_result(spec, {
            "status": "completed",
            "resource_type": "action",
            "resource_id": action["id"],
            "summary": summary,
        })
        return {"status": "completed"}
    if state == "outcome_unknown":
        raise CoworkerError(
            "outcome_unknown",
            "The provider result is uncertain. Reconcile the connected service before continuing.",
            409,
        )
    if state == "failed":
        error_code = str(action.get("error_code") or "provider_unavailable")
        status_code = (
            429 if error_code == "provider_rate_limited"
            else 403 if "scope" in error_code or "permission" in error_code
            else 503
        )
        raise normalize_tool_error(
            CoworkerError(
                error_code,
                "The approved tool did not complete successfully.",
                status_code,
            ),
            consequential=True,
        )
    if state == "cancelled":
        raise CoworkerError("agent_cancelled", "The approved tool was cancelled.", 409)
    if state == "expired":
        raise CoworkerError("approval_required", "The approved action expired and must be reviewed again.", 409)
    if state not in {"awaiting_approval", "queued", "executing"}:
        raise CoworkerError("action_state", "The attached action is not in a resumable state.", 409)
    runtime.repo.action_waiting(run_id, ordinal, action["id"], state)
    status = "awaiting_approval" if state == "awaiting_approval" else "executing"
    validate_tool_result(spec, {
        "status": status,
        "resource_type": "action",
        "resource_id": action["id"],
        "summary": {"action_state": state, "provider_confirmed": False},
    })
    return {"status": status}


def execute_browser_read_step(runtime, run: dict, run_id: str, ordinal: int, spec, args) -> dict:
    if (
        run["runtime_version"] != 3
        or not runtime.container.settings.agent_browser_read_enabled
        or not spec.enabled(runtime.container.settings)
    ):
        raise CoworkerError("tool_not_supported", "Agent browser reading is not enabled.", 409)
    if args.purpose != "research":
        raise CoworkerError("browser_agent_scope", "Only read-only research is permitted.", 409)
    target_url, _origin = normalize_browser_target(args.url)
    runtime.repo.begin_invocation(run_id, ordinal)
    resource = runtime.repo.step_resource(run_id, ordinal)
    if resource is None:
        session, _created = runtime.container.browser.create(
            run["owner_id"],
            BrowserSessionCreate(purpose="research", start_url=target_url),
            f"agent:{run_id}:{ordinal}",
            agent_origin=True,
        )
        try:
            runtime.repo.link_invocation_resource(
                run_id, ordinal, "browser_session", session["id"],
            )
        except Exception:
            runtime.container.browser.cancel(run["owner_id"], session["id"])
            raise
        resource = {"resource_type": "browser_session", "resource_id": session["id"]}
    if resource.get("resource_type") != "browser_session":
        raise CoworkerError(
            "browser_agent_scope", "The run is not bound to a browser session.", 409,
        )
    session_id = str(resource["resource_id"])
    session = runtime.container.browser.get(run["owner_id"], session_id)
    if (
        session["purpose"] != "research"
        or session["start_url"] != target_url
        or session["cancel_requested"]
        or session["takeover_required"]
        or session["state"] in {"takeover", "cancelled", "expired", "failed", "completed"}
    ):
        raise CoworkerError(
            "browser_agent_scope", "The supervised browser session is unavailable for this run.", 409,
        )
    command = runtime.container.browser.prepare_agent_read(
        run["owner_id"], session_id, target_url,
    )
    if command["state"] in {"prepared", "running"}:
        validate_tool_result(spec, {
            "status": "executing",
            "resource_type": "browser_command",
            "resource_id": command["id"],
            "summary": {"browser_state": command["state"], "observation_scope": "metadata_only"},
        })
        return {"status": "executing"}
    if command["state"] != "succeeded":
        raise CoworkerError(
            command.get("error_code") or "browser_observation_unavailable",
            "The supervised read-only browser command did not succeed.", 409,
        )
    result = command.get("result") or {}
    final_url, _final_origin = normalize_browser_target(result.get("final_url", ""))
    title = result.get("title")
    if (
        not isinstance(title, str) or len(title) > 300
        or result.get("submission_performed") is not False
        or bool(result.get("interaction_performed"))
        or bool(result.get("prepared_fields"))
        or result.get("takeover_frame_version") is not None
    ):
        raise CoworkerError(
            "browser_observation_invalid", "The broker did not verify read-only page metadata.", 409,
        )
    metadata_bytes = json.dumps(
        {"url": final_url, "title": title},
        ensure_ascii=False, sort_keys=True, separators=(",", ":"),
    ).encode("utf-8")
    summary = {
        "browser_state": "succeeded",
        "observation_scope": "metadata_only",
        "observation_trust": "untrusted",
        "source_url": final_url,
        "capture_time": command["finished_at"],
        "source_sha256": hashlib.sha256(metadata_bytes).hexdigest(),
        "untrusted_page_title": title,
        "submission_performed": False,
    }
    captured = runtime.container.browser.read_agent_capture(
        run["owner_id"], session_id, command["id"],
    )
    browser_source_bytes = None
    if captured is not None and captured["text"].strip():
        excerpt = captured["text"].encode("utf-8")[:1200].decode("utf-8", "ignore")
        browser_source_bytes = captured["text"].encode("utf-8")
        artifact_id, object_key, _filename = browser_source_identity(
            run["owner_id"], command["id"],
        )
        try:
            runtime.container.storage.put(
                object_key, browser_source_bytes, BROWSER_SOURCE_MEDIA_TYPE,
            )
            stored = runtime.container.storage.get(object_key, len(browser_source_bytes))
        except Exception as exc:
            raise CoworkerError(
                "browser_source_storage_unavailable",
                "The private source capture could not be stored or verified.", 503,
            ) from exc
        if stored != browser_source_bytes:
            raise CoworkerError(
                "browser_source_storage_invalid",
                "The private source capture did not verify.", 503,
            )
        summary.update({
            "observation_scope": "captured_text_excerpt",
            "source_sha256": captured["sha256"],
            "source_byte_size": captured["byte_size"],
            "source_truncated": captured["truncated"],
            "untrusted_page_text_excerpt": excerpt,
            "artifact_id": artifact_id,
            "artifact_sha256": captured["sha256"],
        })
    runtime.repo.finish_invocation(
        run_id, ordinal, "browser_command", command["id"], summary,
        browser_source_bytes=browser_source_bytes,
    )
    validate_tool_result(spec, {
        "status": "completed",
        "resource_type": "browser_command",
        "resource_id": command["id"],
        "summary": summary,
    })
    return {"status": "completed"}


def execute_sandbox_step(runtime, run: dict, run_id: str, ordinal: int, spec, args) -> dict:
    if run["runtime_version"] != 3 or not runtime.container.settings.agent_sandbox_tool_enabled:
        raise CoworkerError("tool_not_supported", "Planner sandbox execution is not enabled for this run.", 409)
    runtime.repo.begin_invocation(run_id, ordinal)
    resource = runtime.repo.step_resource(run_id, ordinal)
    if resource is None:
        session, _created = runtime.container.sandbox.create(
            run["owner_id"],
            SandboxSessionCreate(purpose="code_task", runtime="python311"),
            f"agent:{run_id}:{ordinal}",
        )
        try:
            runtime.repo.link_invocation_resource(
                run_id, ordinal, "sandbox_session", session["id"]
            )
        except Exception:
            runtime.container.sandbox.cancel_for_cleanup(run["owner_id"], session["id"])
            raise
        resource = {"resource_type": "sandbox_session", "resource_id": session["id"]}
    if resource.get("resource_type") != "sandbox_session":
        raise CoworkerError(
            "sandbox_agent_resource",
            "This agent step is not bound to the expected sandbox session.",
            409,
        )
    session_id = str(resource["resource_id"])
    executions = runtime.container.sandbox.list_executions(run["owner_id"], session_id)
    if not executions:
        prepared = runtime.container.sandbox.prepare_execution(
            run["owner_id"],
            session_id,
            SandboxExecutionCreate(source=args.source),
        )
        validate_tool_result(spec, {
            "status": "executing",
            "resource_type": "sandbox_execution",
            "resource_id": prepared["id"],
            "summary": {"sandbox_state": "prepared"},
        })
        return {"status": "executing"}
    execution = executions[0]
    requested_source = args.source.encode("utf-8")
    if (
        len(executions) != 1
        or execution.get("source_bytes") != len(requested_source)
        or execution.get("source_sha256") != hashlib.sha256(requested_source).hexdigest()
    ):
        raise CoworkerError(
            "sandbox_source_binding_mismatch",
            "The existing sandbox execution does not match the exact code for this Agent step.",
            409,
        )
    if execution["state"] in {"prepared", "running"}:
        validate_tool_result(spec, {
            "status": "executing",
            "resource_type": "sandbox_execution",
            "resource_id": execution["id"],
            "summary": {"sandbox_state": execution["state"]},
        })
        return {"status": "executing"}
    if execution["state"] != "succeeded":
        raise CoworkerError(
            execution.get("error_code") or "sandbox_execution_failed",
            "The isolated sandbox execution did not complete successfully.",
            409,
        )
    result = execution.get("result") if isinstance(execution.get("result"), dict) else {}
    artifact = result.get("artifact") if isinstance(result.get("artifact"), dict) else {}
    summary = {
        "sandbox_state": "succeeded",
        "exit_code": result.get("exit_code"),
        "stdout_excerpt": str(result.get("stdout") or "")[:1800],
        "stderr_excerpt": str(result.get("stderr") or "")[:800],
        "stdout_sha256": result.get("stdout_sha256"),
        "stderr_sha256": result.get("stderr_sha256"),
        "sandbox_destroyed": result.get("sandbox_destroyed") is True,
        "output_trust": "untrusted",
        "artifact_id": artifact.get("id"),
        "artifact_sha256": artifact.get("sha256"),
    }
    runtime.repo.finish_invocation(
        run_id,
        ordinal,
        "sandbox_execution",
        execution["id"],
        summary,
    )
    validate_tool_result(spec, {
        "status": "completed",
        "resource_type": "sandbox_execution",
        "resource_id": execution["id"],
        "summary": summary,
    })
    return {"status": "completed"}


async def execute_task_step(runtime, run: dict, invocation: dict, run_id: str, ordinal: int, spec, args) -> dict:
    runtime.repo.begin_invocation(run_id, ordinal)

    def cancelled() -> bool:
        snapshot = runtime.repo.worker_run(run_id)
        return bool(snapshot["cancel_requested"] or snapshot["state"] == "cancelled")

    async def execute_task_tool() -> dict:
        research = None
        if spec.skill_id == "research":
            research = ResearchOptions(query=args.query, time_range=args.time_range)
        request = TaskCreate(
            skill_id=spec.skill_id,
            instruction=args.instruction,
            notes=args.notes,
            document_ids=args.document_ids,
            output_language=args.output_language,
            research=research,
        )
        task, _ = runtime.container.repository.create_task(
            run["owner_id"], request, f"agent:{run_id}:{ordinal}", enqueue=False,
            agent_run_id=run_id, agent_step_id=invocation["step_id"]
        )
        runtime.repo.link_invocation_resource(run_id, ordinal, "task", task["id"])
        worker_task = runtime.container.repository.worker_task(task["id"], False)
        phases = ["extract"] + (["research"] if worker_task["skill_id"] == "research" else []) + ["draft", "export", "complete"]
        for phase in phases:
            if cancelled():
                raise CoworkerError("agent_cancelled", "This Agent run was cancelled.", 409)
            await runtime.runner.phase(task["id"], phase)
        result = runtime.container.repository.get_task(run["owner_id"], task["id"])
        if result["state"] not in {"completed", "needs_input"}:
            raise CoworkerError("provider_unavailable", "The Agent tool did not produce a valid terminal result.", 503)
        draft_step = runtime.container.repository.step(task["id"], "draft") or {}
        summary = {
            "task_state": result["state"],
            "artifact_count": len(result["artifacts"]),
            "has_missing_information": result["state"] == "needs_input",
            "memory": draft_step.get("memory_provenance", []),
            "handoff": draft_step.get("handoff_provenance", []),
        }
        return {
            "status": "needs_input" if result["state"] == "needs_input" else "completed",
            "resource_type": "task",
            "resource_id": task["id"],
            "summary": summary,
        }

    async def observe_retry(next_attempt: int, error_code: str) -> None:
        await asyncio.to_thread(
            runtime.repo.record_tool_retry,
            run_id,
            ordinal,
            next_attempt,
            error_code,
        )

    observed = await execute_tool_contract(
        spec,
        execute_task_tool,
        cancellation_check=cancelled,
        retry_observer=observe_retry,
    )
    task_id = str(observed["resource_id"])
    summary = dict(observed["summary"])
    runtime.repo.finish_invocation(run_id, ordinal, "task", task_id, summary)
    if (observed["status"] == "needs_input"
            and runtime.container.settings.agent_outcome_replan_enabled
            and runtime.container.settings.intelligent_planner_enabled):
        current = runtime.repo.get(run["owner_id"], run_id)
        if current["planner_mode"] in {"intelligent", "replanned"}:
            return {"status": "outcome_replan_required"}
    return {"status": "completed"}
