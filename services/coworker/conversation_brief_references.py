"""Read owner-scoped references for reviewed briefs in the caller's session."""
from __future__ import annotations

import hashlib

from sqlalchemy import select
from sqlalchemy.orm import Session

from .errors import CoworkerError
from .models import ConversationMessage, Project, ProjectResource
from .persistence_primitives import not_found
from .task_brief_schemas import MAX_RELEVANT_MESSAGE_IDS, TaskBrief


def message_refs(
    db: Session, owner: str, conversation_id: str, sequence: int, brief: TaskBrief,
) -> list[dict] | None:
    if brief.relevant_message_ids is None:
        return None
    ids = [str(identifier) for identifier in brief.relevant_message_ids]
    if len(ids) > MAX_RELEVANT_MESSAGE_IDS or len(set(ids)) != len(ids):
        raise CoworkerError("task_brief_message_invalid", "Review the selected conversation messages.", 409)
    if not ids:
        return []
    rows = db.scalars(select(ConversationMessage).where(
        ConversationMessage.owner_id == owner,
        ConversationMessage.conversation_id == conversation_id,
        ConversationMessage.sequence <= sequence,
        ConversationMessage.sequence >= 1,
        ConversationMessage.id.in_(ids),
    )).all()
    by_id = {row.id: row for row in rows}
    if set(by_id) != set(ids):
        raise CoworkerError("task_brief_message_invalid", "Review the selected conversation messages.", 409)
    return [
        {"message_id": identifier, "sequence": by_id[identifier].sequence,
         "text_sha256": hashlib.sha256(by_id[identifier].text.encode("utf-8")).hexdigest()}
        for identifier in ids
    ]

def project_reference(
    db: Session, settings, owner: str, conversation_id: str, project_id: str | None,
) -> dict:
    if project_id is None:
        return {}
    if not settings.projects_enabled:
        raise CoworkerError("projects_unavailable", "Project context unavailable.", 409)
    project = db.scalar(select(Project).where(
        Project.id == project_id, Project.owner_id == owner, Project.deleted.is_(False)))
    link = db.scalar(select(ProjectResource.project_id).where(
        ProjectResource.project_id == project_id, ProjectResource.owner_id == owner,
        ProjectResource.resource_type == "conversation", ProjectResource.resource_id == conversation_id))
    if project is None or link is None:
        raise not_found()
    return {"project_id": project.id, "name": project.name,
            "revision": project.revision, "instructions": project.description or ""}
