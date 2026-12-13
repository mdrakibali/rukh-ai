from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..errors import CoworkerError
from ..code_proposal_schemas import (
    CodeProposalEnvelope,
    CodeProposalHumanDecision,
    CodeProposalRevocation,
)
from ..model_code_producer import ModelCodeProposalService
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/agent-runs/{run_id}/code-proposals", status_code=201)
def prepare_agent_code_proposal(
    run_id: UUID,
    payload: CodeProposalEnvelope,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[
        str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")
    ],
):
    """Capture an exact owner-submitted code proposal, never approve it."""
    if idempotency_key.startswith("model-v1:"):
        raise CoworkerError("idempotency_key_reserved", "This model producer key is reserved.", 422)
    value, created = services.agent.prepare_code_proposal(
        identity.account_id, str(run_id), payload, idempotency_key,
    )
    response.headers["Location"] = f'/api/v1/agent-runs/{run_id}/code-proposals/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["Cache-Control"] = "no-store"
    return value


@router.post("/agent-runs/{run_id}/code-proposals/generate", status_code=201)
async def generate_model_code_proposal(
    run_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[
        str, Header(min_length=8, max_length=110, pattern=r"^[A-Za-z0-9_.:-]+$")
    ],
):
    """Owner-requested model draft only: no approval, sandbox or execution."""
    value, created = await ModelCodeProposalService(services).generate(
        identity.account_id, str(run_id), idempotency_key,
    )
    response.headers["Location"] = f'/api/v1/agent-runs/{run_id}/code-proposals/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["Cache-Control"] = "no-store"
    return value


@router.get("/agent-runs/{run_id}/code-proposals")
def list_reviewable_agent_code_proposals(
    run_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    """Only current owner-scoped proposal summaries. Source requires explicit GET."""
    response.headers["Cache-Control"] = "no-store"
    return services.agent.list_reviewable_code_proposals(identity.account_id, str(run_id))


@router.get("/agent-runs/{run_id}/code-proposals/{proposal_id}")
def get_agent_code_proposal(
    run_id: UUID,
    proposal_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return services.agent.get_code_proposal(
        identity.account_id, str(run_id), str(proposal_id),
    )


@router.post("/agent-runs/{run_id}/code-proposals/{proposal_id}/revoke")
def revoke_agent_code_proposal(
    run_id: UUID,
    proposal_id: UUID,
    payload: CodeProposalRevocation,
    identity: Identity,
    services: Services,
    response: Response,
):
    """Exact-hash owner revocation; no authority to execute generated code."""
    response.headers["Cache-Control"] = "no-store"
    return services.agent.revoke_code_proposal(
        identity.account_id, str(run_id), str(proposal_id), payload.review_sha256,
    )


@router.post("/agent-runs/{run_id}/code-proposals/{proposal_id}/review")
def review_agent_code_proposal(
    run_id: UUID,
    proposal_id: UUID,
    payload: CodeProposalHumanDecision,
    identity: Identity,
    services: Services,
    response: Response,
):
    """Owner's exact human decision; does not authorize any sandbox worker."""
    response.headers["Cache-Control"] = "no-store"
    return services.agent.decide_code_proposal(
        identity.account_id, str(run_id), str(proposal_id), payload,
    )


@router.post(
    "/agent-runs/{run_id}/code-proposals/{proposal_id}/dispatch",
    status_code=201,
)
def dispatch_approved_code_proposal(
    run_id: UUID,
    proposal_id: UUID,
    payload: CodeProposalRevocation,
    identity: Identity,
    services: Services,
    response: Response,
):
    """Owner intent only; requires an existing exact human review plus an independent rollout gate."""
    value, created = services.sandbox.dispatch_reviewed_proposal(
        identity.account_id, str(run_id), str(proposal_id), payload.review_sha256,
    )
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["Cache-Control"] = "no-store"
    return value
