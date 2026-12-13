from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Path, Response
from ..project_schemas import ProjectCreate, ProjectEdit, ProjectRevision, ProjectLink
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/projects")
def list_projects(identity: Identity, services: Services):
    return {"items": services.projects.list(identity.account_id)}


@router.post("/projects", status_code=201)
def create_project(payload: ProjectCreate, identity: Identity, services: Services, response: Response,
                   idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")]):
    value, created = services.projects.create(identity.account_id, payload, idempotency_key)
    response.status_code = 201 if created else 200
    response.headers["Location"] = f'/api/v1/projects/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.get("/projects/{project_id}")
def get_project(project_id: UUID, identity: Identity, services: Services):
    return services.projects.get(identity.account_id, str(project_id))


@router.patch("/projects/{project_id}")
def edit_project(project_id: UUID, payload: ProjectEdit, identity: Identity, services: Services):
    return services.projects.edit(identity.account_id, str(project_id), payload)


@router.delete("/projects/{project_id}")
def delete_project(project_id: UUID, payload: ProjectRevision, identity: Identity, services: Services):
    return services.projects.delete(identity.account_id, str(project_id), payload.expected_revision)


@router.post("/projects/{project_id}/resources")
def link_project_resource(project_id: UUID, payload: ProjectLink, identity: Identity, services: Services):
    return services.projects.link(identity.account_id, str(project_id), payload)


@router.delete("/projects/{project_id}/resources/{resource_type}/{resource_id}")
def unlink_project_resource(project_id: UUID, resource_type: Annotated[str, Path(pattern="^(conversation|document)$")], resource_id: UUID,
                            payload: ProjectRevision, identity: Identity, services: Services):
    return services.projects.unlink(identity.account_id, str(project_id), resource_type, str(resource_id), payload.expected_revision)
