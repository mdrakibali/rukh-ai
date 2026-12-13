from __future__ import annotations
from uuid import UUID
from fastapi import APIRouter, Request
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError
from starlette.concurrency import run_in_threadpool
from ..errors import CoworkerError
from ..browser_schemas import (
    BrowserWorkerClaim,
    BrowserWorkerFailure,
    BrowserWorkerIdentity,
    BrowserWorkerNetworkCheck,
    BrowserWorkerObservation,
    BrowserWorkerTakeoverHeartbeat,
)
from ..http_dependencies import Services, require_browser_worker

router = APIRouter()


@router.post("/internal/browser-worker/takeover-heartbeat")
def browser_worker_takeover_heartbeat(
    payload: BrowserWorkerTakeoverHeartbeat,
    request: Request,
    services: Services,
):
    require_browser_worker(request, services)
    return services.browser.heartbeat_takeover_contexts(
        payload.worker_id,
        [str(value) for value in payload.session_ids],
    )


@router.post("/internal/browser-worker/claim")
def claim_browser_commands(payload: BrowserWorkerClaim, request: Request, services: Services):
    require_browser_worker(request, services)
    return {"commands": services.browser.claim_commands(payload.worker_id, payload.limit)}


@router.post("/internal/browser-worker/commands/{command_id}/network-check")
def browser_worker_network_check(
    command_id: UUID,
    payload: BrowserWorkerNetworkCheck,
    request: Request,
    services: Services,
):
    require_browser_worker(request, services)
    return services.browser.validate_worker_network_target(
        payload.worker_id,
        str(command_id),
        payload.url,
        payload.resolved_ips,
    )


@router.post("/internal/browser-worker/commands/{command_id}/control")
def browser_worker_control(
    command_id: UUID,
    payload: BrowserWorkerIdentity,
    request: Request,
    services: Services,
):
    require_browser_worker(request, services)
    return services.browser.worker_control(payload.worker_id, str(command_id))


@router.post("/internal/browser-worker/commands/{command_id}/complete")
async def complete_browser_command(command_id: UUID, request: Request, services: Services):
    # Parse *after* service-token authentication so the existing broker can
    # persist a terminal failure for a legitimately claimed Agent read even
    # when the strict HTTP schema denies its observation with 422.
    require_browser_worker(request, services)
    try:
        raw = await request.json()
    except (ValueError, UnicodeError):
        raise CoworkerError(
            "browser_observation_invalid", "The browser worker sent invalid JSON.", 422,
        ) from None
    if type(raw) is not dict:
        raise CoworkerError(
            "browser_observation_invalid", "The browser worker must send an observation object.", 422,
        )
    try:
        worker = BrowserWorkerIdentity.model_validate({"worker_id": raw.get("worker_id")})
    except ValidationError as exc:
        raise RequestValidationError(exc.errors()) from None
    try:
        payload = BrowserWorkerObservation.model_validate(raw)
    except ValidationError:
        await run_in_threadpool(
            services.browser.reject_invalid_agent_worker_completion,
            worker.worker_id, str(command_id),
        )
        raise CoworkerError(
            "browser_observation_invalid", "The browser worker sent an invalid observation.", 422,
        ) from None
    return await run_in_threadpool(
        services.browser.complete_command,
        payload.worker_id,
        str(command_id),
        {
            "final_url": payload.final_url,
            "title": payload.title,
            "redirect_chain": payload.redirect_chain,
            "resolved_ips": payload.resolved_ips,
            "prepared_fields": payload.prepared_fields,
            "submission_performed": payload.submission_performed,
            "storage_state": payload.storage_state,
            "takeover_frame_b64": payload.takeover_frame_b64,
            "takeover_frame_content_type": payload.takeover_frame_content_type,
            "interaction_performed": payload.interaction_performed,
        },
    )


@router.post("/internal/browser-worker/commands/{command_id}/fail")
def fail_browser_command(command_id: UUID, payload: BrowserWorkerFailure, request: Request, services: Services):
    require_browser_worker(request, services)
    return services.browser.fail_command(payload.worker_id, str(command_id), payload.error_code)
