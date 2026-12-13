from __future__ import annotations
import hmac
import logging
from typing import Annotated
from fastapi import Depends, Request
from starlette.concurrency import run_in_threadpool
from .auth import Principal, require_principal
from .container import Container
from .errors import CoworkerError


def get_container(request: Request) -> Container:
    return request.app.state.coworker


async def account(request: Request, principal: Annotated[Principal, Depends(require_principal)]):
    container = get_container(request)
    if container.settings.cohort_enforced and principal.account_id not in container.settings.cohort_account_ids:
        raise CoworkerError(
            "cohort_not_enabled",
            "Coworker access is not enabled for this account yet.",
            403,
        )
    await run_in_threadpool(container.repository.ensure_account, principal)
    return principal


Identity = Annotated[Principal, Depends(account)]
Services = Annotated[Container, Depends(get_container)]


def _reconcile_personal_suggestion_delivery(services: Container, owner: str) -> None:
    try:
        services.suggestions.reconcile_delivery(owner)
    except Exception as error:
        logging.getLogger("shuddho.coworker").error(
            "Personal suggestion delivery reconciliation failed error_type=%s",
            type(error).__name__,
        )


def require_browser_worker(request: Request, services: Container) -> None:
    supplied = request.headers.get("X-Shuddho-Browser-Worker-Token", "")
    expected = services.settings.browser_worker_token
    if not expected or not hmac.compare_digest(supplied, expected):
        raise CoworkerError("browser_worker_unauthorized", "Browser worker authentication failed.", 403)


def require_sandbox_worker(request: Request, services: Container) -> None:
    supplied = request.headers.get("X-Shuddho-Sandbox-Worker-Token", "")
    expected = services.settings.sandbox_worker_token
    if not expected or not hmac.compare_digest(supplied, expected):
        raise CoworkerError("sandbox_worker_unauthorized", "Sandbox worker authentication failed.", 403)
