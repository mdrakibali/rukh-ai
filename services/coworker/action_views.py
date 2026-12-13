"""Public connection and action projections."""
from .models import Connection, ExternalAction
from .persistence_primitives import iso


MESSAGES = {
    "awaiting_approval": "Review every detail before approving.",
    "queued": "Approved. Waiting to execute.",
    "executing": "Contacting your connected service. Do not repeat this action.",
    "succeeded": "The provider confirmed this action. See the receipt below.",
    "failed": "The action was not completed. Review the connection and prepare a new action.",
    "cancelled": "Cancelled before execution.",
    "expired": "The approval window expired before execution. Prepare a new preview.",
    "outcome_unknown": "The provider result is uncertain. Check the connected service before creating another action. Shuddho will not automatically repeat it.",
}


def connection_dto(row: Connection) -> dict:
    return {"id": row.id, "provider": row.provider, "capability": row.capability,
            "email": row.email, "active": row.active, "created_at": iso(row.created_at)}


def action_dto(row: ExternalAction) -> dict:
    return {"id": row.id, "connection_id": row.connection_id, "kind": row.kind, "state": row.state,
            "preview": row.preview, "preview_hash": row.preview_hash, "message": MESSAGES[row.state],
            "receipt": row.receipt, "error_code": row.error_code, "created_at": iso(row.created_at),
            "expires_at": iso(row.expires_at), "approved_at": iso(row.approved_at) if row.approved_at else None,
            "finished_at": iso(row.finished_at) if row.finished_at else None}
