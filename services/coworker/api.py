"""FastAPI composition and compatibility exports for Coworker."""

from fastapi import APIRouter, FastAPI

from .container import Container
from .http_dependencies import (
    account as account,
    get_container as get_container,
    Identity as Identity,
    Services as Services,
    require_browser_worker as require_browser_worker,
    require_sandbox_worker as require_sandbox_worker,
)
from .http_middleware import configure_http
from .routes import commerce
from .routes import transactions
from .routes import negotiations
from .routes import goals
from .routes import automations
from .routes import notifications
from .routes import memory
from .routes import projects
from .routes import fly
from .routes import github
from .routes import runtime
from .routes import browser
from .routes import sandbox
from .routes import browser_worker
from .routes import workspace
from .routes import conversations
from .routes import agent_runs
from .routes import code_proposals
from .routes import agent_run_control
from .routes import connector_reads
from .routes import connections
from .routes import actions
from .routes import library
from .routes import tasks
from .routes import artifacts

router = APIRouter(prefix="/api/v1", tags=["coworker"])
for domain in (
    commerce,
    transactions,
    negotiations,
    goals,
    automations,
    notifications,
    memory,
    projects,
    fly,
    github,
    runtime,
    browser,
    sandbox,
    browser_worker,
    workspace,
    conversations,
    agent_runs,
    code_proposals,
    agent_run_control,
    connector_reads,
    connections,
    actions,
    library,
    tasks,
    artifacts,
):
    router.include_router(domain.router)

preview_router = sandbox.preview_router


def mount(app: FastAPI, container: Container) -> None:
    app.state.coworker = container
    app.include_router(router)
    app.include_router(preview_router)
    configure_http(app, container)
