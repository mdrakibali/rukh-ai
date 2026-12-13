from __future__ import annotations
from typing import Annotated
from fastapi import APIRouter, Depends, Response
from ..auth import Principal, require_principal
from ..runtime_identity import build_runtime_identity, qualify_worker_inventory, runtime_manifest_payload
from ..errors import CoworkerError
from ..http_dependencies import Services

router = APIRouter()


@router.get("/runtime-manifest")
def runtime_manifest(
    response: Response,
    principal: Annotated[Principal, Depends(require_principal)],
    services: Services,
):
    settings = services.settings
    if (
        settings.cohort_enforced
        and principal.account_id not in settings.cohort_account_ids
    ):
        raise CoworkerError(
            "cohort_not_enabled",
            "Coworker access is not enabled for this account yet.",
            403,
        )
    response.headers["Cache-Control"] = "no-store"
    return runtime_manifest_payload(settings, services.repository.reviewed_skill_runtime_manifest())


@router.get("/runtime-manifest/v3")
def runtime_manifest_v3(
    response: Response,
    principal: Annotated[Principal, Depends(require_principal)],
    services: Services,
):
    settings = services.settings
    if (settings.environment != "staging" or not settings.cohort_enforced
            or principal.account_id not in settings.cohort_account_ids):
        raise CoworkerError("cohort_not_enabled", "Staging runtime identity is not available for this account.", 403)
    response.headers["Cache-Control"] = "no-store"
    try:
        identity = build_runtime_identity(settings, services.repository)
        workers = services.repository.worker_inventory(task_queue=settings.task_queue)
        fleet = qualify_worker_inventory(identity, workers)
    except ValueError:
        raise CoworkerError("runtime_identity_unavailable", "Staging runtime identity is unavailable.", 503) from None
    return {**identity, **fleet}


@router.get("/transaction-authority-manifest")
def transaction_authority_manifest(
    response: Response,
    principal: Annotated[Principal, Depends(require_principal)],
    services: Services,
):
    settings = services.settings
    if (
        settings.cohort_enforced
        and principal.account_id not in settings.cohort_account_ids
    ):
        raise CoworkerError(
            "cohort_not_enabled",
            "Coworker access is not enabled for this account yet.",
            403,
        )
    response.headers["Cache-Control"] = "no-store"
    return {
        "schema_version": 2,
        "source_revision": settings.source_revision,
        "personal_transactions_enabled": settings.personal_transactions_enabled,
        "restaurant_reservations_enabled": settings.restaurant_reservations_enabled,
        "shopping_checkout_enabled": settings.shopping_checkout_enabled,
        "travel_booking_enabled": settings.travel_booking_enabled,
        "operations": sorted(settings.transaction_operations),
    }
