from __future__ import annotations
import asyncio
import hashlib
import hmac
from typing import Annotated
from urllib.parse import quote
from uuid import UUID
from fastapi import APIRouter, Header, Request, Response
from starlette.concurrency import run_in_threadpool
from ..errors import CoworkerError
from ..schemas import PreferencesRequest, UploadRequest
from ..skills import available_skills
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/artifacts")
def list_artifacts(identity: Identity, services: Services):
    return {
        "attachments_enabled": services.settings.action_attachments_enabled,
        "document_sharing_enabled": services.settings.action_document_sharing_enabled,
        "artifacts": services.repository.list_artifacts(identity.account_id),
    }


@router.get("/me")
def me(identity: Identity, services: Services):
    return services.repository.ensure_account(identity)


@router.put("/preferences")
def preferences(payload: PreferencesRequest, identity: Identity, services: Services):
    return services.repository.save_preferences(identity.account_id, payload.model_dump())


@router.get("/skills")
def skills(identity: Identity, services: Services):
    artifacts = services.settings.artifact_services_enabled
    return {"skills": available_skills(services.settings.work_services_enabled, artifacts, services.settings.research_services_enabled),
            "upload_formats": ["txt", "docx", "pdf"] + (["csv", "xlsx", "pptx"] if artifacts else [])}


@router.get("/documents")
def documents(identity: Identity, services: Services):
    return {"documents": services.repository.list_documents(identity.account_id)}


@router.post("/documents", status_code=201)
def create_document(payload: UploadRequest, identity: Identity, services: Services,
                    idempotency_key: Annotated[str | None, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")] = None):
    return services.repository.create_upload(identity.account_id, payload, idempotency_key)


@router.get("/documents/{document_id}")
def document_metadata(document_id: UUID, identity: Identity, services: Services):
    item = services.repository.get_upload(identity.account_id, str(document_id))
    return {key: value for key, value in item.items() if key != "object_key"}


@router.delete("/documents/{document_id}", status_code=202)
def delete_document(document_id: UUID, identity: Identity, services: Services):
    return services.repository.delete_document(identity.account_id, str(document_id))


@router.put("/documents/{document_id}/content")
async def upload_content(document_id: UUID, request: Request, identity: Identity, services: Services):
    item = await run_in_threadpool(services.repository.get_upload, identity.account_id, str(document_id))
    body = bytearray()
    try:
        async with asyncio.timeout(30):
            async for chunk in request.stream():
                if len(body) + len(chunk) > min(item["byte_size"], services.settings.max_upload_bytes):
                    raise CoworkerError("upload_size_mismatch", "The upload exceeds its declared file size.", 413)
                body.extend(chunk)
    except TimeoutError:
        raise CoworkerError("upload_timeout", "The file upload timed out. Please try again.", 408) from None
    if len(body) != item["byte_size"] or hashlib.sha256(body).hexdigest() != item["sha256"]:
        raise CoworkerError("upload_mismatch", "The file upload was incomplete or changed. Select the file again.", 409)
    if item["state"] == "uploaded":
        # A response-lost retry must contain the same bytes. Recheck lifetime
        # after reading them, and avoid rewriting an already verified object.
        current = await run_in_threadpool(services.repository.get_upload, identity.account_id, str(document_id))
        return {key: value for key, value in current.items() if key != "object_key"}
    if item["kind"] == "pdf" and not body.startswith(b"%PDF-") or item["kind"] in {"docx", "pptx", "xlsx"} and not body.startswith(b"PK\x03\x04"):
        raise CoworkerError("file_type_mismatch", "The file content does not match its extension.", 415)
    await run_in_threadpool(services.storage.put, item["object_key"], bytes(body), "application/octet-stream")
    return await run_in_threadpool(services.repository.finish_upload, identity.account_id, str(document_id))


@router.get("/documents/{document_id}/content")
async def download_document_content(document_id: UUID, identity: Identity, services: Services):
    item = await run_in_threadpool(services.repository.get_upload, identity.account_id, str(document_id))
    if item["state"] != "uploaded":
        raise CoworkerError("upload_incomplete", "This document upload has not completed.", 409)
    try:
        body = await run_in_threadpool(
            services.storage.get,
            item["object_key"],
            min(item["byte_size"], services.settings.max_upload_bytes),
        )
    except CoworkerError:
        raise
    except Exception as exc:
        raise CoworkerError("document_invalid", "The stored document is unavailable or could not be verified.", 503) from exc
    digest = hashlib.sha256(body).hexdigest()
    if len(body) != item["byte_size"] or not hmac.compare_digest(digest, item["sha256"]):
        raise CoworkerError("document_invalid", "The stored document failed its integrity check. Upload it again.", 503)
    kind = item["kind"].lower()
    media_type = "text/plain; charset=utf-8" if kind == "txt" else "text/csv; charset=utf-8" if kind == "csv" else "application/octet-stream"
    headers = {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": "attachment; filename*=UTF-8''" + quote(item["filename"], safe=""),
        "ETag": '"' + item["sha256"] + '"',
    }
    return Response(content=body, media_type=media_type, headers=headers)
