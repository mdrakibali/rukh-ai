from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..errors import CoworkerError
from ..agent_schemas import AgentRunCreate
from ..agent_router import qualify_agent_goal
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/agent-route")
def qualify_agent_route(payload: AgentRunCreate, identity: Identity, services: Services):
    # This endpoint is intentionally side-effect free. It exists so clients can
    # decide between direct chat, bounded Agent work, Actions, Automations and
    # Transactions without first creating a durable Agent run.
    return qualify_agent_goal(
        payload.goal,
        services.settings,
        has_attached_actions=bool(payload.action_ids),
    ).model_dump(mode="json")


@router.post("/agent-runs", status_code=202)
def create_agent_run(payload: AgentRunCreate, identity: Identity, services: Services, response: Response,
                     idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")]):
    if idempotency_key.startswith("conversation:"):
        raise CoworkerError(
            "reserved_request_key", "This request key is reserved for reviewed conversation dispatch.", 409,
        )
    if not services.settings.agent_runtime_enabled:
        raise CoworkerError(
            "agent_runtime_unavailable",
            "Agent runs are not enabled in this workspace yet.",
            409,
        )
    replay = services.agent.public_idempotent_replay(
        identity.account_id,
        payload,
        idempotency_key,
    )
    if replay is not None:
        response.headers["Location"] = f'/api/v1/agent-runs/{replay["id"]}'
        response.headers["Idempotent-Replayed"] = "true"
        response.headers["X-Shuddho-Agent-Route"] = "idempotent_replay"
        return replay

    route = qualify_agent_goal(
        payload.goal,
        services.settings,
        has_attached_actions=bool(payload.action_ids),
    )
    if route.execution != "agent_run":
        status = 422 if route.execution in {"clarify", "unsupported"} else 409
        raise CoworkerError(
            f"agent_route_{route.execution}",
            route.message,
            status,
        )
    run, created = services.agent.create(identity.account_id, payload, idempotency_key)
    response.headers["Location"] = f'/api/v1/agent-runs/{run["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["X-Shuddho-Agent-Route"] = route.reason_code
    return run


@router.get("/agent-runs")
def list_agent_runs(identity: Identity, services: Services):
    return {"runs": services.agent.list(identity.account_id)}


@router.get("/agent-runs/{run_id}")
def get_agent_run(run_id: UUID, identity: Identity, services: Services):
    return services.agent.get(identity.account_id, str(run_id))
