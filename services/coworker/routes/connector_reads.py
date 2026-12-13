from __future__ import annotations
import json
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Query, Request, Response
from starlette.concurrency import run_in_threadpool
from ..errors import CoworkerError
from ..connector_read_schemas import ConnectorReadGrantCreate, ConnectorReadSyncRequest
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/connector-read-grants")
def connector_read_grants(identity: Identity, services: Services):
    if not services.settings.connector_reads_enabled:
        return {"enabled": False, "grants": []}
    return {
        "enabled": True,
        "grants": services.connector_reads.repo.list(identity.account_id),
    }


@router.post("/connector-read-grants", status_code=201)
def create_connector_read_grant(
    payload: ConnectorReadGrantCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    grant, created = services.connector_reads.repo.create(
        identity.account_id,
        payload,
        idempotency_key,
    )
    response.headers["Location"] = f'/api/v1/connector-read-grants/{grant["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return grant


@router.delete("/connector-read-grants/{grant_id}")
async def revoke_connector_read_grant(
    grant_id: UUID,
    identity: Identity,
    services: Services,
):
    return await services.connector_reads.revoke(identity.account_id, str(grant_id))


@router.post("/connector-read-grants/{grant_id}/subscribe")
async def subscribe_connector_read_grant(
    grant_id: UUID,
    identity: Identity,
    services: Services,
):
    current = await run_in_threadpool(
        services.connector_reads.repo.latest_subscription,
        identity.account_id,
        str(grant_id),
    )
    if current and current["state"] == "active":
        return current
    return await services.connector_reads.subscribe(
        identity.account_id,
        str(grant_id),
    )


@router.get("/connector-read-grants/{grant_id}/subscription")
async def connector_read_subscription(
    grant_id: UUID,
    identity: Identity,
    services: Services,
):
    return {
        "subscription": await run_in_threadpool(
            services.connector_reads.repo.latest_subscription,
            identity.account_id,
            str(grant_id),
        )
    }


@router.post("/connector-read-grants/{grant_id}/sync")
async def sync_connector_read_grant(
    grant_id: UUID,
    payload: ConnectorReadSyncRequest,
    identity: Identity,
    services: Services,
):
    return await services.connector_reads.sync(
        identity.account_id,
        str(grant_id),
        force_full=payload.force_full,
        max_items=payload.max_items,
    )


@router.get("/connector-read-grants/{grant_id}/snapshots")
def connector_read_snapshots(
    grant_id: UUID,
    identity: Identity,
    services: Services,
):
    return {
        "snapshots": services.connector_reads.repo.snapshots(
            identity.account_id,
            str(grant_id),
        )
    }


@router.post("/connectors/google/gmail/events", status_code=204)
async def google_gmail_events(
    request: Request,
    services: Services,
    authorization: Annotated[str | None, Header()] = None,
):
    body = await request.body()
    if len(body) > 65536:
        raise CoworkerError("connector_push_invalid", "Push payload is too large.", 413)
    try:
        payload = json.loads(body)
    except (ValueError, UnicodeError):
        raise CoworkerError("connector_push_invalid", "Invalid Gmail push payload.", 400) from None
    if not isinstance(payload, dict):
        raise CoworkerError("connector_push_invalid", "Invalid Gmail push payload.", 400)
    await services.connector_reads.ingest_gmail_push(authorization, payload)
    return Response(status_code=204)


@router.post("/connectors/google/calendar/events", status_code=204)
async def google_calendar_events(
    services: Services,
    x_goog_channel_id: Annotated[str | None, Header()] = None,
    x_goog_channel_token: Annotated[str | None, Header()] = None,
    x_goog_resource_id: Annotated[str | None, Header()] = None,
    x_goog_message_number: Annotated[str | None, Header()] = None,
    x_goog_resource_state: Annotated[str | None, Header()] = None,
):
    await services.connector_reads.ingest_calendar_push(
        channel_id=x_goog_channel_id or "",
        channel_token=x_goog_channel_token or "",
        resource_id=x_goog_resource_id or "",
        message_number=x_goog_message_number or "",
        resource_state=x_goog_resource_state or "",
    )
    return Response(status_code=204)


@router.post("/connectors/microsoft/events", status_code=202)
async def microsoft_connector_events(
    request: Request,
    services: Services,
    validation_token: Annotated[str | None, Query(alias="validationToken", max_length=1024)] = None,
):
    if validation_token is not None:
        if (
            not services.settings.connector_reads_enabled
            or not services.settings.microsoft_actions_enabled
            or not validation_token
            or any(ord(char) < 32 or ord(char) == 127 for char in validation_token)
        ):
            raise CoworkerError("connector_push_invalid", "Invalid Microsoft validation token.", 400)
        return Response(
            content=validation_token,
            media_type="text/plain",
            status_code=200,
            headers={"Cache-Control": "no-store"},
        )
    body = await request.body()
    if len(body) > 65536:
        raise CoworkerError("connector_push_invalid", "Push payload is too large.", 413)
    try:
        payload = json.loads(body)
    except (ValueError, UnicodeError):
        raise CoworkerError("connector_push_invalid", "Invalid Microsoft push payload.", 400) from None
    await services.connector_reads.ingest_microsoft_push(payload)
    return Response(status_code=202)
