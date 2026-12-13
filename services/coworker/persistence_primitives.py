"""Shared primitives for Coworker persistence and scope checks."""
from __future__ import annotations

from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from .errors import CoworkerError
from .models import Account


def aware(value: datetime) -> datetime:
    return value.replace(tzinfo=timezone.utc) if value.tzinfo is None else value


def iso(value: datetime) -> str:
    return aware(value).isoformat()


def not_found() -> CoworkerError:
    return CoworkerError("not_found", "This item was not found in your workspace.", 404)


def lock_account_reference(db: Session, owner: str) -> bool:
    """Hold the account FK reference before taking subordinate row locks."""
    return db.scalar(select(Account.id).where(
        Account.id == owner,
    ).with_for_update(read=True, key_share=True)) is not None
