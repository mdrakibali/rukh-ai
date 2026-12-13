from __future__ import annotations
from uuid import UUID
from fastapi import APIRouter
from ..action_schemas import OAuthFinish, OAuthStart
from ..recipient_schemas import RecipientUpsert
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/connections")
def connections(identity: Identity, services: Services):
    return {
        "enabled": services.settings.actions_enabled,
        "reminders_enabled": services.settings.action_reminders_enabled,
        "document_sharing_enabled": services.settings.action_document_sharing_enabled,
        "threading_enabled": services.settings.action_email_threading_enabled,
        "social_publishing_enabled": services.settings.action_social_publishing_enabled,
        "personal_transactions_enabled": services.settings.personal_transactions_enabled,
        "restaurant_reservations_enabled": services.settings.restaurant_reservations_enabled,
        "transaction_operations": sorted(services.settings.transaction_operations),
        "reads_enabled": services.settings.connector_reads_enabled,
        "connections": services.actions.repo.connections(identity.account_id),
    }


@router.get("/action-recipients")
def action_recipients(identity: Identity, services: Services):
    return {
        "enabled": services.settings.action_recipients_enabled,
        "recipients": services.recipients.list(identity.account_id),
    }


@router.post("/action-recipients", status_code=201)
def create_action_recipient(payload: RecipientUpsert, identity: Identity, services: Services):
    return services.recipients.create(identity.account_id, payload)


@router.put("/action-recipients/{recipient_id}")
def update_action_recipient(recipient_id: UUID, payload: RecipientUpsert, identity: Identity, services: Services):
    return services.recipients.update(identity.account_id, str(recipient_id), payload)


@router.delete("/action-recipients/{recipient_id}")
def delete_action_recipient(recipient_id: UUID, identity: Identity, services: Services):
    return services.recipients.delete(identity.account_id, str(recipient_id))


@router.post("/connections/google/start")
async def connect_google(payload: OAuthStart, identity: Identity, services: Services):
    return await services.actions.connect(identity.account_id, payload, "google")


@router.post("/connections/google/finish")
async def finish_google(payload: OAuthFinish, identity: Identity, services: Services):
    return await services.actions.finish_connect(identity.account_id, payload, "google")


@router.post("/connections/microsoft/start")
async def connect_microsoft(payload: OAuthStart, identity: Identity, services: Services):
    return await services.actions.connect(identity.account_id, payload, "microsoft")


@router.post("/connections/microsoft/finish")
async def finish_microsoft(payload: OAuthFinish, identity: Identity, services: Services):
    return await services.actions.finish_connect(identity.account_id, payload, "microsoft")


@router.post("/connections/linkedin/start")
async def connect_linkedin(payload: OAuthStart, identity: Identity, services: Services):
    return await services.actions.connect(identity.account_id, payload, "linkedin")


@router.post("/connections/linkedin/finish")
async def finish_linkedin(payload: OAuthFinish, identity: Identity, services: Services):
    return await services.actions.finish_connect(identity.account_id, payload, "linkedin")


@router.delete("/connections/{connection_id}")
def disconnect(connection_id: UUID, identity: Identity, services: Services):
    return services.actions.repo.disconnect(identity.account_id, str(connection_id))
