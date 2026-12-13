from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header
from ..action_schemas import ActionApproval, ActionPrepare
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/actions", status_code=201)
def prepare_action(payload: ActionPrepare, identity: Identity, services: Services,
                   idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")]):
    return services.actions.repo.prepare(identity.account_id, payload, idempotency_key)


@router.get("/actions")
def list_actions(identity: Identity, services: Services):
    return {"actions": services.actions.repo.list(identity.account_id)}


@router.get("/actions/{action_id}")
def get_action(action_id: UUID, identity: Identity, services: Services):
    return services.actions.repo.get(identity.account_id, str(action_id))


@router.post("/actions/{action_id}/approve", status_code=202)
def approve_action(action_id: UUID, payload: ActionApproval, identity: Identity, services: Services):
    return services.actions.repo.approve(identity.account_id, str(action_id), payload.preview_hash)


@router.post("/actions/{action_id}/cancel")
def cancel_action(action_id: UUID, identity: Identity, services: Services):
    return services.actions.repo.cancel(identity.account_id, str(action_id))


@router.post("/actions/{action_id}/reconcile")
async def reconcile_action(action_id: UUID, identity: Identity, services: Services):
    return await services.actions.reconcile_owned(identity.account_id, str(action_id))
