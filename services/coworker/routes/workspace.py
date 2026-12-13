from __future__ import annotations
from fastapi import APIRouter, Response
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/agent-tools")
def agent_tools(identity: Identity, services: Services):
    return {"enabled": services.settings.agent_runtime_enabled, "tools": services.agent.tools()}


@router.get("/workspace-manifest")
def get_workspace_manifest(identity: Identity, services: Services, response: Response):
    """Owner-scoped context inventory; never includes object-storage keys or memory values."""
    response.headers["Cache-Control"] = "no-store"
    return services.workspace_manifest.get(identity.account_id)
