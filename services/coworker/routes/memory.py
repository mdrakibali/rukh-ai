from __future__ import annotations
from uuid import UUID
from fastapi import APIRouter
from ..task_brief_schemas import MAX_TASK_MEMORY_PINS
from ..memory_schemas import MemoryFactCreate, MemoryFactUpdate
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.get("/memory")
def list_memory(identity: Identity, services: Services):
    return {
        "enabled": services.settings.agent_memory_enabled,
        "facts": services.memory.list(identity.account_id),
        "max_selected_facts": min(MAX_TASK_MEMORY_PINS, services.settings.max_memory_context_facts),
    }


@router.get("/memory-proposals")
def list_memory_proposals(identity: Identity, services: Services):
    return {
        "enabled": services.settings.context_retrieval_enabled and services.settings.agent_memory_enabled,
        "proposals": services.memory.proposals(identity.account_id),
    }


@router.post("/memory-proposals/{proposal_id}/accept")
def accept_memory_proposal(proposal_id: UUID, identity: Identity, services: Services):
    return services.memory.accept_proposal(identity.account_id, str(proposal_id))


@router.post("/memory-proposals/{proposal_id}/reject")
def reject_memory_proposal(proposal_id: UUID, identity: Identity, services: Services):
    return services.memory.reject_proposal(identity.account_id, str(proposal_id))


@router.post("/memory", status_code=201)
def create_memory(payload: MemoryFactCreate, identity: Identity, services: Services):
    return services.memory.create(identity.account_id, payload)


@router.put("/memory/{fact_id}")
def update_memory(fact_id: UUID, payload: MemoryFactUpdate, identity: Identity, services: Services):
    return services.memory.update(identity.account_id, str(fact_id), payload)


@router.delete("/memory/{fact_id}")
def delete_memory(fact_id: UUID, identity: Identity, services: Services):
    return services.memory.delete(identity.account_id, str(fact_id))
