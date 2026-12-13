from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..agent_schemas import AgentRunCreate
from ..goal_schemas import GoalCreate, GoalPatch, GoalRunCreate, GoalTransition
from ..suggestion_schemas import PersonalSuggestionPreferences
from ..http_dependencies import Identity, Services, _reconcile_personal_suggestion_delivery

router = APIRouter()


@router.post("/goals", status_code=201)
def create_goal(
    payload: GoalCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    goal, created = services.goals.create(identity.account_id, payload, idempotency_key)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    response.headers["Location"] = f'/api/v1/goals/{goal["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{goal["revision"]}"'
    return goal


@router.get("/goals")
def list_goals(identity: Identity, services: Services):
    if not services.settings.personal_goals_enabled:
        return {"enabled": False, "goals": []}
    return {"enabled": True, "goals": services.goals.list(identity.account_id)}


@router.get("/personal-suggestion-preferences")
def get_personal_suggestion_preferences(identity: Identity, services: Services):
    return services.suggestions.preferences(identity.account_id)


@router.put("/personal-suggestion-preferences")
def put_personal_suggestion_preferences(
    payload: PersonalSuggestionPreferences,
    identity: Identity,
    services: Services,
):
    return services.suggestions.save_preferences(identity.account_id, payload)


@router.get("/personal-suggestions")
def list_personal_suggestions(identity: Identity, services: Services):
    return services.suggestions.list_response(identity.account_id)


@router.post("/personal-suggestions/rank")
async def rank_personal_suggestions(identity: Identity, services: Services):
    return await services.suggestion_relevance.rank(identity.account_id)


@router.post("/personal-suggestions/{suggestion_id}/dismiss")
def dismiss_personal_suggestion(
    suggestion_id: str,
    identity: Identity,
    services: Services,
):
    return services.suggestions.dismiss(identity.account_id, suggestion_id)


@router.get("/goals/{goal_id}")
def get_goal(goal_id: UUID, identity: Identity, services: Services, response: Response):
    goal = services.goals.get(identity.account_id, str(goal_id))
    response.headers["ETag"] = f'"{goal["revision"]}"'
    return goal


@router.get("/goals/{goal_id}/revisions")
def goal_revisions(goal_id: UUID, identity: Identity, services: Services):
    return {"revisions": services.goals.revisions(identity.account_id, str(goal_id))}


@router.patch("/goals/{goal_id}")
def patch_goal(goal_id: UUID, payload: GoalPatch, identity: Identity, services: Services, response: Response):
    goal = services.goals.update(identity.account_id, str(goal_id), payload)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    response.headers["ETag"] = f'"{goal["revision"]}"'
    return goal


@router.post("/goals/{goal_id}/pause")
def pause_goal(goal_id: UUID, payload: GoalTransition, identity: Identity, services: Services):
    value = services.goals.pause(identity.account_id, str(goal_id), payload.expected_revision)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value


@router.post("/goals/{goal_id}/resume")
def resume_goal(goal_id: UUID, payload: GoalTransition, identity: Identity, services: Services):
    value = services.goals.resume(identity.account_id, str(goal_id), payload.expected_revision)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value


@router.post("/goals/{goal_id}/cancel")
def cancel_goal(goal_id: UUID, payload: GoalTransition, identity: Identity, services: Services):
    value = services.goals.cancel(identity.account_id, str(goal_id), payload.expected_revision)
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value


@router.post("/goals/{goal_id}/run", status_code=202)
def run_goal(
    goal_id: UUID,
    payload: GoalRunCreate,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    goal = services.goals.get(identity.account_id, str(goal_id))
    run, created = services.agent.create(
        identity.account_id,
        AgentRunCreate(goal=goal["objective"], document_ids=[], action_ids=[], memory_namespaces=[], output_language=payload.output_language),
        idempotency_key,
        persistent_goal_id=str(goal_id),
        persistent_goal_revision=payload.expected_revision,
    )
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    response.headers["Location"] = f'/api/v1/agent-runs/{run["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return run
