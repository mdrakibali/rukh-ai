from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Path
from ..notification_schemas import (
    BrowserPushSubscriptionDeactivate,
    BrowserPushSubscriptionUpsert,
    NotificationDigestRead,
    NotificationPreferences,
)
from ..http_dependencies import Identity, Services, _reconcile_personal_suggestion_delivery

router = APIRouter()


@router.get("/notification-preferences")
def get_notification_preferences(identity: Identity, services: Services):
    return services.notifications.notification_preferences(identity.account_id)


@router.put("/notification-preferences")
def put_notification_preferences(
    payload: NotificationPreferences,
    identity: Identity,
    services: Services,
):
    value = services.notifications.save_notification_preferences(
        identity.account_id,
        payload,
    )
    _reconcile_personal_suggestion_delivery(services, identity.account_id)
    return value


@router.get("/browser-push/config")
def browser_push_config(identity: Identity, services: Services):
    return services.notifications.browser_push_config()


@router.put("/browser-push/subscriptions")
def put_browser_push_subscription(
    payload: BrowserPushSubscriptionUpsert,
    identity: Identity,
    services: Services,
):
    return services.notifications.register_browser_push_subscription(
        identity.account_id, payload
    )


@router.post("/browser-push/subscriptions/status")
def browser_push_subscription_status(
    payload: BrowserPushSubscriptionDeactivate,
    identity: Identity,
    services: Services,
):
    return services.notifications.browser_push_subscription_status(
        identity.account_id, payload
    )


@router.post("/browser-push/subscriptions/deactivate")
def deactivate_browser_push_subscription(
    payload: BrowserPushSubscriptionDeactivate,
    identity: Identity,
    services: Services,
):
    return services.notifications.deactivate_browser_push_subscription(
        identity.account_id, payload
    )


@router.get("/browser-push/deliveries")
def list_browser_push_deliveries(identity: Identity, services: Services):
    if not services.settings.browser_push_enabled:
        return {"enabled": False, "deliveries": []}
    return {
        "enabled": True,
        "deliveries": services.notifications.browser_push_deliveries(
            identity.account_id
        ),
    }


@router.get("/notifications")
def list_notifications(identity: Identity, services: Services):
    if not services.settings.automations_enabled:
        return {"enabled": False, "notifications": []}
    return {"enabled": True, "notifications": services.notifications.notifications(identity.account_id)}


@router.post("/notifications/{notification_id}/read")
def read_notification(notification_id: UUID, identity: Identity, services: Services):
    return services.notifications.mark_read(identity.account_id, str(notification_id))


@router.get("/notification-digests")
def list_notification_digests(identity: Identity, services: Services):
    if not services.settings.automations_enabled:
        return {"enabled": False, "digests": []}
    return {"enabled": True, "digests": services.notifications.notification_digests(identity.account_id)}


@router.post("/notification-digests/{digest_id}/read")
def read_notification_digest(
    digest_id: Annotated[str, Path(pattern=r"^[a-f0-9]{64}$")],
    payload: NotificationDigestRead, identity: Identity, services: Services,
):
    return services.notifications.mark_digest_read(
        identity.account_id, digest_id, [str(value) for value in payload.notification_ids],
    )
