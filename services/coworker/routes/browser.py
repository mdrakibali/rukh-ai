from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..browser_schemas import (
    BrowserFormPrepareCreate,
    BrowserNavigateCreate,
    BrowserSessionCreate,
    BrowserTakeoverCreate,
    BrowserTakeoverInputCreate,
    BrowserTakeoverInteractionCreate,
)
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/browser-sessions", status_code=201)
def create_browser_session(
    payload: BrowserSessionCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.browser.create(
        identity.account_id,
        payload,
        idempotency_key,
    )
    response.headers["Location"] = f'/api/v1/browser-sessions/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.get("/browser-sessions")
def list_browser_sessions(identity: Identity, services: Services):
    if not services.settings.browser_enabled:
        return {"enabled": False, "sessions": []}
    return {"enabled": True, "sessions": services.browser.list(identity.account_id)}


@router.get("/browser-sessions/{session_id}")
def get_browser_session(session_id: UUID, identity: Identity, services: Services):
    return services.browser.get(identity.account_id, str(session_id))


@router.get("/browser-sessions/{session_id}/commands")
def list_browser_commands(session_id: UUID, identity: Identity, services: Services):
    return {
        "commands": services.browser.list_commands(
            identity.account_id,
            str(session_id),
        )
    }


@router.post("/browser-sessions/{session_id}/navigate", status_code=202)
def prepare_browser_navigation(
    session_id: UUID,
    payload: BrowserNavigateCreate,
    identity: Identity,
    services: Services,
):
    return services.browser.prepare_navigation(
        identity.account_id,
        str(session_id),
        payload,
    )


@router.post("/browser-sessions/{session_id}/prepare-form", status_code=202)
def prepare_browser_form(
    session_id: UUID,
    payload: BrowserFormPrepareCreate,
    identity: Identity,
    services: Services,
):
    return services.browser.prepare_form(
        identity.account_id,
        str(session_id),
        payload,
    )


@router.post("/browser-sessions/{session_id}/takeover")
def request_browser_takeover(
    session_id: UUID,
    payload: BrowserTakeoverCreate,
    identity: Identity,
    services: Services,
):
    return services.browser.request_takeover(
        identity.account_id,
        str(session_id),
        payload.reason,
    )


@router.post("/browser-sessions/{session_id}/takeover-frame", status_code=202)
def prepare_browser_takeover_frame(
    session_id: UUID,
    identity: Identity,
    services: Services,
):
    return services.browser.prepare_takeover_frame(
        identity.account_id,
        str(session_id),
    )


@router.get("/browser-sessions/{session_id}/takeover-frame")
def get_browser_takeover_frame(
    session_id: UUID,
    identity: Identity,
    services: Services,
):
    data, content_type, version = services.browser.get_takeover_frame(
        identity.account_id,
        str(session_id),
    )
    return Response(
        content=data,
        media_type=content_type,
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "X-Shuddho-Browser-Frame-Version": str(version),
            "Content-Disposition": "inline",
        },
    )


@router.post("/browser-sessions/{session_id}/takeover-interaction", status_code=202)
def prepare_browser_takeover_interaction(
    session_id: UUID,
    payload: BrowserTakeoverInteractionCreate,
    identity: Identity,
    services: Services,
):
    return services.browser.prepare_takeover_interaction(
        identity.account_id,
        str(session_id),
        payload,
    )


@router.post("/browser-sessions/{session_id}/takeover-input", status_code=202)
def prepare_browser_takeover_input(
    session_id: UUID,
    payload: BrowserTakeoverInputCreate,
    identity: Identity,
    services: Services,
):
    return services.browser.prepare_takeover_input(
        identity.account_id,
        str(session_id),
        payload,
    )


@router.post("/browser-sessions/{session_id}/resume")
def resume_browser_session(session_id: UUID, identity: Identity, services: Services):
    return services.browser.resume(identity.account_id, str(session_id))


@router.delete("/browser-sessions/{session_id}")
def cancel_browser_session(session_id: UUID, identity: Identity, services: Services):
    return services.browser.cancel(identity.account_id, str(session_id))
