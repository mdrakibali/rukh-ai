from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..negotiation_schemas import (
    NegotiationCaseCreate,
    NegotiationCasePatch,
    NegotiationCaseTransition,
    NegotiationOfferCreate,
    NegotiationProposalRequest,
    NegotiationProposalReview,
)
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/negotiations", status_code=201)
def create_negotiation_case(
    payload: NegotiationCaseCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.negotiations.create(
        identity.account_id,
        payload,
        idempotency_key,
    )
    response.headers["Location"] = f'/api/v1/negotiations/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.get("/negotiations")
def list_negotiation_cases(identity: Identity, services: Services):
    if not services.settings.personal_transactions_enabled:
        return {"enabled": False, "cases": []}
    return {
        "enabled": True,
        "proposals_enabled": (
            services.settings.intelligent_planner_enabled
            and bool(services.settings.deepseek_api_key)
        ),
        "proposal_promotion_enabled": (
            services.settings.negotiation_proposal_promotion_enabled
        ),
        "cases": services.negotiations.list(identity.account_id),
    }


@router.get("/negotiations/{case_id}")
def get_negotiation_case(
    case_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.negotiations.get(identity.account_id, str(case_id))
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.get("/negotiations/{case_id}/revisions")
def negotiation_case_revisions(
    case_id: UUID,
    identity: Identity,
    services: Services,
):
    return {
        "revisions": services.negotiations.revisions(
            identity.account_id,
            str(case_id),
        )
    }


@router.patch("/negotiations/{case_id}")
def patch_negotiation_case(
    case_id: UUID,
    payload: NegotiationCasePatch,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.negotiations.update(
        identity.account_id,
        str(case_id),
        payload,
    )
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.post("/negotiations/{case_id}/transition")
def transition_negotiation_case(
    case_id: UUID,
    payload: NegotiationCaseTransition,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.negotiations.transition(
        identity.account_id,
        str(case_id),
        payload,
    )
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.post("/negotiations/{case_id}/offers", status_code=201)
def append_negotiation_offer(
    case_id: UUID,
    payload: NegotiationOfferCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.negotiations.append_offer(
        identity.account_id,
        str(case_id),
        payload,
        idempotency_key,
    )
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.post("/negotiations/{case_id}/proposals", status_code=201)
async def generate_negotiation_proposal(
    case_id: UUID,
    payload: NegotiationProposalRequest,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = await services.negotiation_proposals.generate(
        identity.account_id,
        str(case_id),
        payload,
        idempotency_key,
    )
    response.headers["Location"] = (
        f'/api/v1/negotiations/{case_id}/proposals/{value["id"]}'
    )
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.post("/negotiations/{case_id}/proposals/{proposal_id}/dismiss")
def dismiss_negotiation_proposal(
    case_id: UUID,
    proposal_id: UUID,
    payload: NegotiationProposalReview,
    identity: Identity,
    services: Services,
):
    return services.negotiation_proposals.dismiss(
        identity.account_id,
        str(case_id),
        str(proposal_id),
        payload,
    )


@router.post("/negotiations/{case_id}/proposals/{proposal_id}/promote")
def promote_negotiation_proposal(
    case_id: UUID,
    proposal_id: UUID,
    payload: NegotiationProposalReview,
    identity: Identity,
    services: Services,
):
    return services.negotiation_proposals.promote(
        identity.account_id,
        str(case_id),
        str(proposal_id),
        payload,
    )


@router.post("/negotiations/{case_id}/proposals/{proposal_id}/record-confirmed-send")
def record_confirmed_negotiation_send(
    case_id: UUID,
    proposal_id: UUID,
    payload: NegotiationProposalReview,
    identity: Identity,
    services: Services,
    response: Response,
):
    value, created = services.negotiations.record_promoted_send(
        identity.account_id,
        str(case_id),
        str(proposal_id),
        payload,
    )
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value
