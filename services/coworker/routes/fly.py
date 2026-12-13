from __future__ import annotations
from uuid import UUID
from fastapi import APIRouter, Request, Response
from starlette.concurrency import run_in_threadpool
from ..fly_code_schemas import FlyWorkspaceSync
from ..fly_code_schemas import (
    FlyPatchApplyRequest,
    FlyPatchGenerateRequest,
    FlyPatchReviewRequest,
    FlyRepositoryTestRequest,
)
from ..fly_repository_tests import SUPPORTED_FLY_TEST_PROFILES
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/fly/code/status")
def fly_code_status(identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return {
        "generation_enabled": services.settings.fly_code_generation_enabled,
        "repository_execution_enabled": services.settings.fly_repository_execution_enabled,
        "automated_repair_enabled": services.settings.fly_automated_repair_enabled,
        "github_write_enabled": False,
        "max_workspace_files": services.settings.fly_max_workspace_files,
        "max_workspace_bytes": services.settings.fly_max_workspace_bytes,
        "max_patch_files": services.settings.fly_max_patch_files,
        "supported_test_profiles": list(SUPPORTED_FLY_TEST_PROFILES),
        "qualified_test_profiles": [],
        "max_repair_attempts": services.settings.fly_max_repair_attempts,
    }


@router.get("/projects/{project_id}/fly/workspace")
async def get_fly_workspace(project_id: UUID, identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_workspace.get,
        identity.account_id,
        str(project_id),
    )


@router.put("/projects/{project_id}/fly/workspace")
async def sync_fly_workspace(
    project_id: UUID,
    payload: FlyWorkspaceSync,
    identity: Identity,
    services: Services,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_workspace.sync,
        identity.account_id,
        str(project_id),
        payload,
    )


@router.get("/projects/{project_id}/fly/patch-proposals")
async def list_fly_patch_proposals(project_id: UUID, identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_code.list_proposals,
        identity.account_id,
        str(project_id),
    )


@router.post("/projects/{project_id}/fly/patch-proposals/generate")
async def generate_fly_patch_proposal(
    project_id: UUID,
    payload: FlyPatchGenerateRequest,
    identity: Identity,
    services: Services,
    request: Request,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await services.fly_code.generate(
        identity.account_id,
        str(project_id),
        payload,
        request.headers.get("Idempotency-Key", ""),
    )


@router.get("/projects/{project_id}/fly/patch-proposals/{proposal_id}")
async def get_fly_patch_proposal(
    project_id: UUID,
    proposal_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_code.get_proposal,
        identity.account_id,
        str(project_id),
        str(proposal_id),
    )


@router.post("/projects/{project_id}/fly/patch-proposals/{proposal_id}/review")
async def review_fly_patch_proposal(
    project_id: UUID,
    proposal_id: UUID,
    payload: FlyPatchReviewRequest,
    identity: Identity,
    services: Services,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_code.review,
        identity.account_id,
        str(project_id),
        str(proposal_id),
        payload,
    )


@router.post("/projects/{project_id}/fly/patch-proposals/{proposal_id}/apply")
async def apply_fly_patch_proposal(
    project_id: UUID,
    proposal_id: UUID,
    payload: FlyPatchApplyRequest,
    identity: Identity,
    services: Services,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_code.apply,
        identity.account_id,
        str(project_id),
        str(proposal_id),
        payload.review_sha256,
    )


@router.get("/projects/{project_id}/fly/tests")
async def list_fly_repository_tests(project_id: UUID, identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return {"items": await run_in_threadpool(services.fly_code.list_tests, identity.account_id, str(project_id))}


@router.post("/projects/{project_id}/fly/tests")
async def run_fly_repository_tests(
    project_id: UUID,
    payload: FlyRepositoryTestRequest,
    identity: Identity,
    services: Services,
    request: Request,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(
        services.fly_code.run_tests, identity.account_id, str(project_id),
        payload, request.headers.get("Idempotency-Key", ""),
    )


@router.get("/projects/{project_id}/fly/tests/{execution_id}")
async def get_fly_repository_test(
    project_id: UUID, execution_id: UUID, identity: Identity, services: Services, response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(services.fly_code.get_test, identity.account_id, str(project_id), str(execution_id))


@router.delete("/projects/{project_id}/fly/tests/{execution_id}")
async def cancel_fly_repository_test(
    project_id: UUID, execution_id: UUID, identity: Identity, services: Services, response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await run_in_threadpool(services.fly_code.cancel_test, identity.account_id, str(project_id), str(execution_id))


@router.post("/projects/{project_id}/fly/tests/{execution_id}/repair")
async def generate_fly_repository_repair(
    project_id: UUID, execution_id: UUID, identity: Identity, services: Services,
    request: Request, response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await services.fly_code.generate_repair(
        identity.account_id, str(project_id), str(execution_id), request.headers.get("Idempotency-Key", ""),
    )
