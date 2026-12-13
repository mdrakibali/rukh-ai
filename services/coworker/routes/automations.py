from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..automation_schemas import AutomationCreate, AutomationPatch, AutomationTransition
from ..http_dependencies import Identity, Services, _reconcile_personal_suggestion_delivery

router = APIRouter()


@router.post("/automations", status_code=201)
def create_automation(
    payload: AutomationCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    automation, created = services.automations.create(identity.account_id, payload, idempotency_key)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    response.headers["Location"] = f'/api/v1/automations/{automation["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{automation["revision"]}"'
    return automation


@router.get("/automations")
def list_automations(identity: Identity, services: Services):
    if not services.settings.automations_enabled:
        return {"enabled": False, "automations": []}
    return {"enabled": True, "automations": services.automations.list(identity.account_id)}


@router.get("/automations/{automation_id}")
def get_automation(automation_id: UUID, identity: Identity, services: Services, response: Response):
    value = services.automations.get(identity.account_id, str(automation_id))
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.get("/automations/{automation_id}/revisions")
def automation_revisions(automation_id: UUID, identity: Identity, services: Services):
    return {"revisions": services.automations.revisions(identity.account_id, str(automation_id))}


@router.get("/automations/{automation_id}/history")
def automation_history(automation_id: UUID, identity: Identity, services: Services):
    return {
        "history": services.automations.history(
            identity.account_id,
            str(automation_id),
        )
    }


@router.patch("/automations/{automation_id}")
def patch_automation(automation_id: UUID, payload: AutomationPatch, identity: Identity, services: Services, response: Response):
    value = services.automations.update(identity.account_id, str(automation_id), payload)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.post("/automations/{automation_id}/pause")
def pause_automation(automation_id: UUID, payload: AutomationTransition, identity: Identity, services: Services):
    value = services.automations.pause(identity.account_id, str(automation_id), payload.expected_revision)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value


@router.post("/automations/{automation_id}/resume")
def resume_automation(automation_id: UUID, payload: AutomationTransition, identity: Identity, services: Services):
    value = services.automations.resume(identity.account_id, str(automation_id), payload.expected_revision)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value


@router.post("/automations/{automation_id}/cancel")
def cancel_automation(automation_id: UUID, payload: AutomationTransition, identity: Identity, services: Services):
    value = services.automations.cancel(identity.account_id, str(automation_id), payload.expected_revision)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value
