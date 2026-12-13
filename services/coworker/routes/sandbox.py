from __future__ import annotations
from typing import Annotated
from urllib.parse import urlparse
from uuid import UUID
from fastapi import APIRouter, Header, Query, Request, Response
from ..errors import CoworkerError
from ..sandbox_schemas import (
    SandboxExecutionCreate,
    SandboxSessionCreate,
    SandboxWorkerClaim,
    SandboxWorkerCompletion,
    SandboxWorkerFailure,
    SandboxWorkerIdentity,
)
from ..http_dependencies import Identity, Services, require_sandbox_worker

router = APIRouter()
preview_router = APIRouter(tags=["sandbox-preview"])


@router.post("/sandbox-sessions", status_code=201)
def create_sandbox_session(
    payload: SandboxSessionCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.sandbox.create(identity.account_id, payload, idempotency_key)
    response.headers["Location"] = f'/api/v1/sandbox-sessions/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.get("/sandbox-sessions")
def list_sandbox_sessions(identity: Identity, services: Services):
    if not services.settings.code_execution_enabled:
        return {"enabled": False, "sessions": []}
    return {"enabled": True, "sessions": services.sandbox.list(identity.account_id)}


@router.get("/sandbox-sessions/{session_id}")
def get_sandbox_session(session_id: UUID, identity: Identity, services: Services):
    return services.sandbox.get(identity.account_id, str(session_id))


@router.get("/sandbox-sessions/{session_id}/executions")
def list_sandbox_executions(session_id: UUID, identity: Identity, services: Services):
    return {
        "executions": services.sandbox.list_executions(
            identity.account_id,
            str(session_id),
        )
    }


@router.post("/sandbox-sessions/{session_id}/executions", status_code=202)
def prepare_sandbox_execution(
    session_id: UUID,
    payload: SandboxExecutionCreate,
    identity: Identity,
    services: Services,
):
    return services.sandbox.prepare_execution(
        identity.account_id,
        str(session_id),
        payload,
    )


@router.delete("/sandbox-sessions/{session_id}")
def cancel_sandbox_session(session_id: UUID, identity: Identity, services: Services):
    return services.sandbox.cancel(identity.account_id, str(session_id))


@router.get("/sandbox-artifacts/{artifact_id}/preview-url")
def sandbox_artifact_preview_url(
    artifact_id: UUID,
    identity: Identity,
    services: Services,
):
    return services.sandbox.preview_url(identity.account_id, str(artifact_id))


@preview_router.get("/sandbox-preview/{artifact_id}")
def sandbox_artifact_preview(
    artifact_id: UUID,
    request: Request,
    services: Services,
    token: str = Query(min_length=66, max_length=80),
):
    settings = services.settings
    expected_host = urlparse(settings.sandbox_preview_origin).netloc.lower()
    supplied_host = request.headers.get("host", "").lower()
    if not expected_host or supplied_host != expected_host:
        raise CoworkerError(
            "sandbox_preview_origin",
            "Interactive previews are available only on the isolated preview origin.",
            404,
        )
    if (
        request.headers.get("cookie")
        or request.headers.get("authorization")
        or request.headers.get("origin")
    ):
        raise CoworkerError(
            "sandbox_preview_credentials",
            "Workspace credentials and cross-origin API requests are not accepted by the isolated preview origin.",
            400,
        )
    body = services.sandbox.preview_content(str(artifact_id), token)
    return Response(
        body,
        media_type="text/html; charset=utf-8",
        headers={
            "Content-Disposition": 'inline; filename="interactive-preview.html"',
            "Cache-Control": "no-store, max-age=0",
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy": (
                "default-src 'none'; "
                "script-src 'none'; "
                "style-src 'unsafe-inline'; "
                "img-src data:; "
                "font-src data:; "
                "connect-src 'none'; "
                "media-src 'none'; "
                "object-src 'none'; "
                "frame-src 'none'; "
                "worker-src 'none'; "
                "child-src 'none'; "
                "form-action 'none'; "
                "base-uri 'none'; "
                "frame-ancestors 'none'"
            ),
            "Cross-Origin-Opener-Policy": "same-origin",
            "Cross-Origin-Embedder-Policy": "require-corp",
            "Cross-Origin-Resource-Policy": "same-origin",
            "Origin-Agent-Cluster": "?1",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "no-referrer",
            "Permissions-Policy": (
                "accelerometer=(), camera=(), geolocation=(), gyroscope=(), "
                "microphone=(), payment=(), usb=(), clipboard-read=(), clipboard-write=()"
            ),
        },
    )


@router.post("/internal/sandbox-worker/claim")
def claim_sandbox_executions(
    payload: SandboxWorkerClaim,
    request: Request,
    services: Services,
):
    require_sandbox_worker(request, services)
    return {
        "executions": services.sandbox.claim_executions(
            payload.worker_id,
            payload.limit,
            payload.supported_kinds,
            payload.repository_executor_contract,
            payload.repository_executor_contracts,
        )
    }


@router.post("/internal/sandbox-worker/executions/{execution_id}/control")
def sandbox_worker_control(
    execution_id: UUID,
    payload: SandboxWorkerIdentity,
    request: Request,
    services: Services,
):
    require_sandbox_worker(request, services)
    return services.sandbox.worker_control(payload.worker_id, str(execution_id), attempt=payload.attempt)


@router.post("/internal/sandbox-worker/executions/{execution_id}/complete")
def complete_sandbox_execution(
    execution_id: UUID,
    payload: SandboxWorkerCompletion,
    request: Request,
    services: Services,
):
    require_sandbox_worker(request, services)
    return services.sandbox.complete_execution(
        payload.worker_id,
        str(execution_id),
        payload.model_dump(),
    )


@router.post("/internal/sandbox-worker/executions/{execution_id}/fail")
def fail_sandbox_execution(
    execution_id: UUID,
    payload: SandboxWorkerFailure,
    request: Request,
    services: Services,
):
    require_sandbox_worker(request, services)
    return services.sandbox.fail_execution(
        payload.worker_id,
        str(execution_id),
        payload.error_code,
        payload.sandbox_destroyed,
        attempt=payload.attempt,
    )
