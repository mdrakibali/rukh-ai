from __future__ import annotations
import asyncio
import json
import time
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Query, Request
from fastapi.responses import StreamingResponse
from starlette.concurrency import run_in_threadpool
from ..errors import CoworkerError
from ..agent_schemas import ActionProposalPromotion, ActionProposalReview
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/agent-runs/{run_id}/context")
def agent_run_context(run_id: UUID, identity: Identity, services: Services):
    return services.context.for_run(identity.account_id, str(run_id))


@router.get("/agent-runs/{run_id}/events")
async def agent_run_events(run_id: UUID, request: Request, identity: Identity, services: Services,
                           after: int = Query(default=0, ge=0), stream: bool = False,
                           last_event_id: Annotated[str | None, Header()] = None):
    if last_event_id:
        if not last_event_id.isdecimal() or len(last_event_id) > 12:
            raise CoworkerError("invalid_cursor", "Invalid agent event cursor.")
        after = max(after, int(last_event_id))
    initial = await run_in_threadpool(services.agent.events, identity.account_id, str(run_id), after)
    if not stream:
        return initial

    async def generate():
        cursor = after
        current = initial
        deadline = time.monotonic() + 20
        while time.monotonic() < deadline and time.time() < identity.expires_at:
            if await request.is_disconnected():
                return
            for event in current["events"]:
                cursor = event["sequence"]
                yield f'id: {cursor}\nevent: progress\ndata: {json.dumps(event, ensure_ascii=False)}\n\n'
            if current["terminal"]:
                return
            yield ": keepalive\n\n"
            await asyncio.sleep(1)
            current = await run_in_threadpool(services.agent.events, identity.account_id, str(run_id), cursor)

    return StreamingResponse(generate(), media_type="text/event-stream", headers={
        "Cache-Control": "no-store", "X-Accel-Buffering": "no",
    })


@router.post("/agent-runs/{run_id}/cancel")
def cancel_agent_run(run_id: UUID, identity: Identity, services: Services):
    owner = identity.account_id
    run_key = str(run_id)
    current = services.agent.get(owner, run_key)
    sandbox_sessions: list[str] = []
    for step in current["steps"]:
        if step["tool"] != "sandbox.execute_python":
            continue
        resource = services.agent.step_resource(run_key, step["ordinal"])
        if resource and resource.get("resource_type") == "sandbox_session":
            sandbox_sessions.append(str(resource["resource_id"]))
    cancelled = services.agent.cancel(owner, run_key)
    for session_id in sandbox_sessions:
        try:
            services.sandbox.cancel_for_cleanup(owner, session_id)
        except CoworkerError:
            # Agent cancellation remains authoritative even if a stale sandbox
            # session already reached a terminal state.
            pass
    return cancelled


@router.post(
    "/agent-runs/{run_id}/action-proposals/{proposal_id}/promote",
    status_code=201,
)
def promote_action_proposal(
    run_id: UUID,
    proposal_id: UUID,
    payload: ActionProposalPromotion,
    identity: Identity,
    services: Services,
):
    return services.actions.repo.promote_proposal(
        identity.account_id,
        str(run_id),
        str(proposal_id),
        payload.proposal_hash,
        str(payload.connection_id),
    )


@router.post("/agent-runs/{run_id}/action-proposals/{proposal_id}/dismiss")
def dismiss_action_proposal(
    run_id: UUID,
    proposal_id: UUID,
    payload: ActionProposalReview,
    identity: Identity,
    services: Services,
):
    return services.agent.dismiss_action_proposal(
        identity.account_id,
        str(run_id),
        str(proposal_id),
        payload.proposal_hash,
    )
