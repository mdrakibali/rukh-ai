from __future__ import annotations
import hashlib
from uuid import UUID
from fastapi import APIRouter, Response
from ..errors import CoworkerError
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/artifacts/{artifact_id}")
def artifact_metadata(artifact_id: UUID, identity: Identity, services: Services):
    return services.repository.artifact_metadata(identity.account_id, str(artifact_id))


@router.get("/artifacts/{artifact_id}/download")
def download(artifact_id: UUID, identity: Identity, services: Services):
    artifact = services.repository.artifact(identity.account_id, str(artifact_id))
    # Captured browser text can contain private/sensitive content. Unlike
    # ordinary exports, never issue a bearer S3 presigned URL that might
    # remain usable after the source is revoked or the account is erased.
    url = None if artifact.get("artifact_class") == "browser_source" else services.storage.download_url(
        artifact["object_key"], artifact["filename"], artifact["content_type"],
    )
    return {"filename": artifact["filename"], "url": url, "content_path": f"/api/v1/artifacts/{artifact_id}/content" if url is None else None}


@router.delete("/browser-source-artifacts/{artifact_id}")
def erase_browser_source_artifact(artifact_id: UUID, identity: Identity, services: Services):
    # Only this class of server-captured source can be erased here. Other
    # artifacts retain their own retention and approval contracts.
    return services.retention.erase_browser_source(identity.account_id, str(artifact_id))


@router.get("/artifacts/{artifact_id}/content")
def content(artifact_id: UUID, identity: Identity, services: Services):
    artifact = services.repository.artifact(identity.account_id, str(artifact_id))
    body = services.storage.get(artifact["object_key"], min(artifact["byte_size"], 16 * 1024 * 1024))
    if hashlib.sha256(body).hexdigest() != artifact["sha256"]:
        raise CoworkerError("artifact_invalid", "This download could not be verified. Please retry.", 503)
    return Response(body, media_type=artifact["content_type"], headers={
        "Content-Disposition": f'attachment; filename="{artifact["filename"]}"',
        "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
    })
