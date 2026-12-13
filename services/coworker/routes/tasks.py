from __future__ import annotations
import asyncio
import json
import time
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Query, Request, Response
from fastapi.responses import StreamingResponse
from starlette.concurrency import run_in_threadpool
from ..errors import CoworkerError
from ..schemas import TaskCreate
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/tasks", status_code=202)
def create_task(payload: TaskCreate, identity: Identity, services: Services, response: Response,
                idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")]):
    task, created = services.repository.create_task(identity.account_id, payload, idempotency_key)
    response.headers["Location"] = f'/api/v1/tasks/{task["id"]}'
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return task


@router.get("/tasks")
def tasks(identity: Identity, services: Services):
    return {"tasks": services.repository.list_tasks(identity.account_id)}


@router.get("/tasks/{task_id}")
def task(task_id: UUID, identity: Identity, services: Services):
    return services.repository.get_task(identity.account_id, str(task_id))


@router.post("/tasks/{task_id}/cancel")
def cancel(task_id: UUID, identity: Identity, services: Services):
    return services.repository.cancel(identity.account_id, str(task_id))


@router.get("/tasks/{task_id}/events")
async def events(task_id: UUID, request: Request, identity: Identity, services: Services,
                 after: int = Query(default=0, ge=0), stream: bool = False,
                 last_event_id: Annotated[str | None, Header()] = None):
    if last_event_id:
        if not last_event_id.isdecimal() or len(last_event_id) > 12:
            raise CoworkerError("invalid_cursor", "Invalid task event cursor.")
        after = max(after, int(last_event_id))
    initial = await run_in_threadpool(services.repository.events, identity.account_id, str(task_id), after)
    if not stream:
        return initial

    async def generate():
        cursor = after
        current = initial
        deadline = time.monotonic() + 20
        while time.monotonic() < deadline and time.time() < identity.expires_at:
            if await request.is_disconnected():
                return
            for event in current["events"]:
                cursor = event["sequence"]
                yield f'id: {cursor}\nevent: progress\ndata: {json.dumps(event, ensure_ascii=False)}\n\n'
            if current["terminal"]:
                return
            yield ": keepalive\n\n"
            await asyncio.sleep(1)
            current = await run_in_threadpool(services.repository.events, identity.account_id, str(task_id), cursor)

    return StreamingResponse(generate(), media_type="text/event-stream", headers={
        "Cache-Control": "no-store", "X-Accel-Buffering": "no",
    })
