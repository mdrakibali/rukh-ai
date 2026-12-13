"""PATCH uses the same request-body protections as other workspace mutations."""

import asyncio
from types import SimpleNamespace

from fastapi import FastAPI
import httpx
import pytest

pytest.importorskip("temporalio", reason="Install the coworker extra for workspace HTTP tests")

from services.coworker.api import mount


ROUTE = "/api/v1/conversations/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"


def request(content: bytes | httpx.AsyncByteStream, path: str = ROUTE) -> httpx.Response:
    app = FastAPI()
    mount(app, SimpleNamespace())

    async def send() -> httpx.Response:
        async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
            return await client.patch(path, content=content, headers={"content-type": "application/json"})

    return asyncio.run(asyncio.wait_for(send(), timeout=2))


@pytest.mark.parametrize("path", [ROUTE, "/api/v1/conversations/content"])
def test_oversized_patch_is_rejected_before_authentication(path):
    response = request(b'{"title":"' + b"a" * (256 * 1024) + b'"}', path)
    assert response.status_code == 413
    assert response.json()["error"]["code"] == "request_too_large"


def test_normal_patch_preserves_authentication_and_headers():
    response = request(b'{"title":"Renamed","expected_revision":1}')
    assert response.status_code == 401
    assert response.json()["error"]["code"] == "sign_in_required"
    assert response.headers["cache-control"] == "no-store"
    assert response.headers["x-content-type-options"] == "nosniff"


@pytest.mark.parametrize("path", [ROUTE, "/api/v1/conversations/content"])
def test_patch_with_delayed_body_times_out(monkeypatch, path):
    from services.coworker import http_middleware

    class SlowBody(httpx.AsyncByteStream):
        async def __aiter__(self):
            yield b'{"title":'
            await asyncio.sleep(1)
            yield b'"Renamed"}'

    monkeypatch.setattr(http_middleware, "REQUEST_BODY_TIMEOUT_SECONDS", 0.01)
    response = request(SlowBody(), path)
    assert response.status_code == 408
    assert response.json()["error"]["code"] == "request_timeout"


def test_partial_patch_disconnect_preserves_the_bad_request_response():
    app = FastAPI()
    mount(app, SimpleNamespace())
    incoming = iter((
        {"type": "http.request", "body": b'{"title":', "more_body": True},
        {"type": "http.disconnect"},
    ))
    responses = []

    async def receive():
        return next(incoming, {"type": "http.disconnect"})

    async def send(message):
        responses.append(message)

    scope = {
        "type": "http",
        "asgi": {"version": "3.0"},
        "http_version": "1.1",
        "method": "PATCH",
        "scheme": "http",
        "path": ROUTE,
        "query_string": b"",
        "headers": [(b"content-type", b"application/json")],
    }
    asyncio.run(asyncio.wait_for(app(scope, receive, send), timeout=2))
    assert responses[0]["status"] == 400
