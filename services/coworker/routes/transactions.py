from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from starlette.concurrency import run_in_threadpool
from ..transaction_schemas import (
    TransactionCancel,
    TransactionCreate,
    TransactionReviewConfirm,
    TransactionReviewStart,
    TransactionTermsReplace,
)
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/transactions", status_code=201)
def create_transaction(
    payload: TransactionCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.transactions.create_public(
        identity.account_id,
        payload,
        idempotency_key,
    )
    response.headers["Location"] = f'/api/v1/transactions/{value["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.get("/transactions")
def list_transactions(identity: Identity, services: Services):
    if not services.settings.personal_transactions_enabled:
        return {"enabled": False, "transactions": []}
    return {
        "enabled": True,
        "execution_available": False,
        "transactions": services.transactions.list(identity.account_id),
    }


@router.get("/transactions/{transaction_id}")
def get_transaction(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.transactions.review_surface(
        identity.account_id,
        str(transaction_id),
    )
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.get("/transactions/{transaction_id}/revisions")
def transaction_revisions(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    return {
        "revisions": services.transactions.revisions(
            identity.account_id,
            str(transaction_id),
        )
    }


@router.get("/transactions/{transaction_id}/events")
def transaction_events(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    return {
        "events": services.transactions.events(
            identity.account_id,
            str(transaction_id),
        )
    }


@router.put("/transactions/{transaction_id}/terms")
def replace_transaction_terms(
    transaction_id: UUID,
    payload: TransactionTermsReplace,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.transactions.set_terms(
        identity.account_id,
        str(transaction_id),
        payload.expected_revision,
        payload,
    )
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.post("/transactions/{transaction_id}/review")
def start_transaction_review(
    transaction_id: UUID,
    payload: TransactionReviewStart,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.transactions.start_review(
        identity.account_id,
        str(transaction_id),
        payload.expected_revision,
    )
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.post("/transactions/{transaction_id}/review/confirm")
def confirm_transaction_review(
    transaction_id: UUID,
    payload: TransactionReviewConfirm,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.transactions.confirm_review(
        identity.account_id,
        str(transaction_id),
        payload.expected_revision,
        payload.terms_sha256,
    )
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.post("/transactions/{transaction_id}/cancel")
def cancel_transaction(
    transaction_id: UUID,
    payload: TransactionCancel,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.transactions.transition(
        identity.account_id,
        str(transaction_id),
        payload.expected_revision,
        "cancelled",
    )
    response.headers["ETag"] = f'"{value["revision"]}"'
    return value


@router.get("/transactions/{transaction_id}/execution")
def get_transaction_execution(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    return services.transactions.execution_surface(
        identity.account_id,
        str(transaction_id),
    )


@router.post("/transactions/{transaction_id}/execution/sync")
def sync_transaction_execution(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    return services.transactions.sync_external_action(
        identity.account_id,
        str(transaction_id),
    )


@router.post("/transactions/{transaction_id}/reconcile")
async def reconcile_transaction_execution(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    action_id = await run_in_threadpool(
        services.transactions.reconciliation_action_id,
        identity.account_id,
        str(transaction_id),
    )
    await services.actions.reconcile_owned(
        identity.account_id,
        action_id,
    )
    return await run_in_threadpool(
        services.transactions.sync_external_action,
        identity.account_id,
        str(transaction_id),
    )
