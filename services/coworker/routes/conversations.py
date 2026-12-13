from __future__ import annotations
import json
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Query, Response
from fastapi.responses import StreamingResponse
from ..conversation_schemas import (
    ConversationReplyCreate,
    ConversationCreate,
    ConversationRename,
    MessageCreate,
    ConversationDispatchCreate,
    ConversationCancelRequest,
    ConversationSteerRequest,
)
from ..task_brief_schemas import TaskBriefProposeRequest, TaskBriefPreviewRequest
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/conversations", status_code=201)
def create_conversation(payload: ConversationCreate, identity: Identity, services: Services, response: Response,
                        idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")]):
    value, created = services.conversations.create(identity.account_id, payload, idempotency_key)
    response.status_code = 201 if created else 200
    response.headers["Location"] = f'/api/v1/conversations/{value["id"]}'
    response.headers["Idempotent-Replayed"] = str(not created).lower()
    response.headers["Cache-Control"] = "no-store"
    return value


@router.get("/conversations")
def list_conversations(identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return {"items": services.conversations.list(identity.account_id)}


@router.get("/conversations/{conversation_id}")
def get_conversation(conversation_id: UUID, identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return services.conversations.get(identity.account_id, str(conversation_id))


@router.patch("/conversations/{conversation_id}")
def rename_conversation(
    conversation_id: UUID,
    payload: ConversationRename,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.conversations.rename(identity.account_id, str(conversation_id), payload)
    response.headers["Cache-Control"] = "no-store"
    response.headers["ETag"] = f'"{value["updated_at"]}"'
    return value


@router.post("/conversations/{conversation_id}/messages", status_code=201)
def append_conversation_message(conversation_id: UUID, payload: MessageCreate, identity: Identity, services: Services, response: Response):
    value, created = services.conversations.append_message(identity.account_id, str(conversation_id), payload)
    response.status_code = 201 if created else 200
    response.headers["Idempotent-Replayed"] = str(not created).lower()
    response.headers["Cache-Control"] = "no-store"
    return value


@router.get("/conversations/{conversation_id}/messages")
def list_conversation_messages(conversation_id: UUID, identity: Identity, services: Services, response: Response,
                               after: Annotated[int, Query(ge=0)] = 0, limit: Annotated[int, Query(ge=1, le=100)] = 50):
    response.headers["Cache-Control"] = "no-store"
    return services.conversations.messages(identity.account_id, str(conversation_id), after=after, limit=limit)


@router.delete("/conversations/{conversation_id}")
def delete_conversation(conversation_id: UUID, identity: Identity, services: Services):
    return services.conversations.delete(identity.account_id, str(conversation_id))


@router.post("/conversations/{conversation_id}/messages/{message_id}/reply")
async def reply_to_conversation_message(conversation_id: UUID, message_id: UUID,
    payload: ConversationReplyCreate, identity: Identity, services: Services, response: Response):
    response.headers["Cache-Control"] = "no-store"
    return await services.conversation_replies.reply(
        identity.account_id, str(conversation_id), str(message_id), payload.expected_sequence,
        str(payload.project_id) if payload.project_id else None,
    )


@router.post("/conversations/{conversation_id}/messages/{message_id}/reply/stream")
async def stream_reply_to_conversation_message(
    conversation_id: UUID, message_id: UUID, payload: ConversationReplyCreate,
    identity: Identity, services: Services,
):
    claim_result, queue = await services.conversation_replies.prepare_stream(
        identity.account_id, str(conversation_id), str(message_id), payload.expected_sequence,
        str(payload.project_id) if payload.project_id else None,
    )

    async def generate():
        async for event, value in services.conversation_replies.stream_events(claim_result, queue):
            if event == "keepalive":
                yield ": keepalive\n\n"
                continue
            yield (
                f"event: {event}\n"
                f"data: {json.dumps(value, ensure_ascii=False, separators=(',', ':'))}\n\n"
            )

    return StreamingResponse(generate(), media_type="text/event-stream", headers={
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
        "X-Content-Type-Options": "nosniff",
    })


@router.post("/conversations/{conversation_id}/messages/{message_id}/task-brief/propose")
async def propose_conversation_task_brief(
    conversation_id: UUID, message_id: UUID, payload: TaskBriefProposeRequest,
    identity: Identity, services: Services, response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return await services.conversation_task_briefs.propose(
        identity.account_id, str(conversation_id), str(message_id),
        expected_sequence=payload.expected_sequence,
        project_id=str(payload.project_id) if payload.project_id is not None else None,
    )


@router.post("/conversations/{conversation_id}/messages/{message_id}/task-brief/preview")
def preview_conversation_task_brief(
    conversation_id: UUID, message_id: UUID, payload: TaskBriefPreviewRequest,
    identity: Identity, services: Services, response: Response,
):
    response.headers["Cache-Control"] = "no-store"
    return services.conversation_task_briefs.validate(
        identity.account_id, str(conversation_id), str(message_id),
        expected_sequence=payload.expected_sequence, brief=payload.brief,
        project_id=str(payload.project_id) if payload.project_id is not None else None,
        memory_pins=payload.memory_pins if "memory_pins" in payload.model_fields_set else None,
    )


@router.post("/conversations/{conversation_id}/messages/{message_id}/dispatch", status_code=202)
def dispatch_conversation_message(
    conversation_id: UUID, message_id: UUID, payload: ConversationDispatchCreate,
    identity: Identity, services: Services, response: Response,
):
    value, created = services.conversation_dispatch.dispatch(
        identity.account_id, str(conversation_id), str(message_id),
        expected_sequence=payload.expected_sequence, output_language=payload.output_language,
        project_id=str(payload.project_id) if payload.project_id is not None else None,
        reviewed_brief=payload.reviewed_brief, expected_digest=payload.expected_digest,
        memory_pins=payload.memory_pins,
    )
    response.headers["Location"] = f'/api/v1/agent-runs/{value["run_id"]}'
    response.headers["Idempotent-Replayed"] = str(not created).lower()
    response.headers["Cache-Control"] = "no-store"
    response.status_code = 202 if created else 200
    return value


@router.post("/conversations/{conversation_id}/messages/{message_id}/steer")
def steer_conversation_agent(
    conversation_id: UUID, message_id: UUID, payload: ConversationSteerRequest,
    identity: Identity, services: Services, response: Response,
):
    value = services.conversation_dispatch.steer(
        identity.account_id, str(conversation_id), str(message_id),
        expected_sequence=payload.expected_sequence,
        expected_steering_revision=payload.expected_steering_revision,
        instruction=payload.instruction,
    )
    response.headers["Cache-Control"] = "no-store"
    return value


@router.post("/conversations/{conversation_id}/messages/{message_id}/cancel")
def cancel_conversation_agent(
    conversation_id: UUID, message_id: UUID, payload: ConversationCancelRequest,
    identity: Identity, services: Services, response: Response,
):
    value = services.conversation_dispatch.cancel(
        identity.account_id, str(conversation_id), str(message_id),
        expected_sequence=payload.expected_sequence,
        expected_event_sequence=payload.expected_event_sequence,
    )
    response.headers["Cache-Control"] = "no-store"
    return value


@router.get("/conversations/{conversation_id}/activity")
def conversation_activity(
    conversation_id: UUID, identity: Identity, services: Services,
    response: Response, limit: Annotated[int, Query(ge=1, le=100)] = 50,
    after: Annotated[str | None, Query(max_length=64)] = None,
):
    response.headers["Cache-Control"] = "no-store"
    return services.conversation_dispatch.activity(
        identity.account_id, str(conversation_id), after=after, limit=limit,
    )
