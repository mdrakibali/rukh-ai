from __future__ import annotations
from typing import Annotated
from uuid import UUID
from fastapi import APIRouter, Header, Response
from ..restaurant_reservation_schemas import RestaurantReservationPrepare, RestaurantReservationRequest
from ..travel_quote_schemas import TravelBookingBindingRequest, TravelQuoteRequest
from ..shopping_cart_schemas import ShoppingCartReviewRequest, ShoppingCheckoutBindingRequest
from ..http_dependencies import Identity, Services

router = APIRouter()


@router.post("/shopping-carts/{transaction_id}/checkout-binding", status_code=201)
def create_shopping_checkout_binding(
    transaction_id: UUID,
    payload: ShoppingCheckoutBindingRequest,
    identity: Identity,
    services: Services,
    response: Response,
):
    value, created = services.shopping_carts.create_checkout_binding(
        identity.account_id,
        str(transaction_id),
        payload,
    )
    response.headers["Location"] = f"/api/v1/shopping-carts/{transaction_id}/checkout-binding"
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.get("/shopping-carts/{transaction_id}/checkout-binding")
def get_shopping_checkout_binding(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    return services.shopping_carts.checkout_binding(
        identity.account_id,
        str(transaction_id),
    )


@router.post("/shopping-carts", status_code=201)
def create_shopping_cart_review(
    payload: ShoppingCartReviewRequest,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.shopping_carts.create(
        identity.account_id,
        payload,
        idempotency_key,
    )
    transaction_id = value["transaction"]["id"]
    response.headers["Location"] = f"/api/v1/shopping-carts/{transaction_id}"
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.get("/shopping-carts/{transaction_id}")
def get_shopping_cart_review(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.shopping_carts.get(identity.account_id, str(transaction_id))
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.post("/travel-quotes/{transaction_id}/booking-binding", status_code=201)
def create_travel_booking_binding(
    transaction_id: UUID,
    payload: TravelBookingBindingRequest,
    identity: Identity,
    services: Services,
    response: Response,
):
    value, created = services.travel_quotes.create_booking_binding(
        identity.account_id,
        str(transaction_id),
        payload,
    )
    response.headers["Location"] = f"/api/v1/travel-quotes/{transaction_id}/booking-binding"
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    return value


@router.get("/travel-quotes/{transaction_id}/booking-binding")
def get_travel_booking_binding(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
):
    return services.travel_quotes.booking_binding(
        identity.account_id,
        str(transaction_id),
    )


@router.post("/travel-quotes", status_code=201)
def create_travel_quote(
    payload: TravelQuoteRequest,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = services.travel_quotes.create(
        identity.account_id,
        payload,
        idempotency_key,
    )
    transaction_id = value["transaction"]["id"]
    response.headers["Location"] = f"/api/v1/travel-quotes/{transaction_id}"
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.get("/travel-quotes/{transaction_id}")
def get_travel_quote(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.travel_quotes.get(identity.account_id, str(transaction_id))
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.post("/restaurant-reservations", status_code=201)
async def create_restaurant_reservation(
    payload: RestaurantReservationRequest,
    identity: Identity,
    services: Services,
    response: Response,
    idempotency_key: Annotated[str, Header(min_length=8, max_length=128, pattern=r"^[A-Za-z0-9_.:-]+$")],
):
    value, created = await services.restaurant_reservations.create(
        identity.account_id,
        payload,
        idempotency_key,
    )
    transaction_id = value["transaction"]["id"]
    response.headers["Location"] = f"/api/v1/restaurant-reservations/{transaction_id}"
    response.headers["Idempotent-Replayed"] = "false" if created else "true"
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.get("/restaurant-reservations/{transaction_id}")
def get_restaurant_reservation(
    transaction_id: UUID,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.restaurant_reservations.get(
        identity.account_id,
        str(transaction_id),
    )
    response.headers["ETag"] = f'"{value["transaction"]["revision"]}"'
    return value


@router.post("/restaurant-reservations/{transaction_id}/prepare-action", status_code=201)
def prepare_restaurant_reservation_action(
    transaction_id: UUID,
    payload: RestaurantReservationPrepare,
    identity: Identity,
    services: Services,
    response: Response,
):
    value = services.restaurant_reservations.prepare_action(
        identity.account_id,
        str(transaction_id),
        payload,
    )
    response.headers["Location"] = f'/api/v1/actions/{value["action"]["id"]}'
    return value
