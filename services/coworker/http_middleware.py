from __future__ import annotations
from fastapi import FastAPI
import asyncio
import logging
import re
from contextlib import asynccontextmanager
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.requests import ClientDisconnect
from .container import Container
from .errors import CoworkerError

REQUEST_BODY_TIMEOUT_SECONDS = 15.0
_DOCUMENT_UPLOAD_PATH = re.compile(r"/api/v1/documents/[^/]+/content")


def configure_http(app: FastAPI, container: Container) -> None:
    previous_validation_handler = app.exception_handlers.get(RequestValidationError)

    @app.exception_handler(RequestValidationError)
    async def validation_error(request, error):
        if not request.url.path.startswith("/api/v1/") and previous_validation_handler:
            return await previous_validation_handler(request, error)
        # Pydantic errors can include the original document or non-JSON values.
        message = ("Check the full email addresses, required content, start/end times and IANA time zone. A time skipped or repeated by daylight saving needs a different time or an explicit UTC offset."
                   if request.url.path.startswith("/api/v1/actions") else "Check the required fields, language code, and file limits.")
        return JSONResponse({"error": {"code": "invalid_request", "message": message},
                             "fields": [list(item["loc"]) for item in error.errors()]}, status_code=422)

    @app.exception_handler(CoworkerError)
    async def coworker_error(_request, error):
        return JSONResponse({"error": {"code": error.code, "message": error.message}}, status_code=error.status_code,
                            headers={"Cache-Control": "no-store"})

    @app.middleware("http")
    async def private_responses(request, call_next):
        workspace_request = request.url.path.startswith("/api/v1/")
        document_upload = request.method == "PUT" and _DOCUMENT_UPLOAD_PATH.fullmatch(request.url.path)
        if workspace_request and request.method in {"POST", "PUT", "PATCH"} and not document_upload:
            body = bytearray()
            try:
                async with asyncio.timeout(REQUEST_BODY_TIMEOUT_SECONDS):
                    async for chunk in request.stream():
                        if len(body) + len(chunk) > 256 * 1024:
                            return JSONResponse({"error": {"code": "request_too_large", "message": "This request is too large."}}, status_code=413)
                        body.extend(chunk)
                request._body = bytes(body)
            except ClientDisconnect:
                return JSONResponse({"detail": "There was an error parsing the body"}, status_code=400)
            except TimeoutError:
                return JSONResponse({"error": {"code": "request_timeout", "message": "The request timed out."}}, status_code=408)
        if not workspace_request and request.headers.get("authorization", "").lower().startswith("bearer "):
            return JSONResponse({"error": {"code": "account_route_required", "message": "Account sessions are accepted only by the workspace API."}}, status_code=400)
        try:
            response = await call_next(request)
        except Exception as error:
            if not workspace_request:
                raise
            logging.getLogger("shuddho.coworker").error("Workspace request unavailable error_type=%s", type(error).__name__)
            return JSONResponse({"error": {"code": "workspace_unavailable", "message": "Your workspace is temporarily unavailable. Please try again."}},
                                status_code=503, headers={"Cache-Control": "no-store"})
        if workspace_request:
            response.headers["Cache-Control"] = "no-store"
            response.headers["X-Content-Type-Options"] = "nosniff"
        return response

    previous_lifespan = app.router.lifespan_context

    @asynccontextmanager
    async def lifespan(application):
        try:
            async with previous_lifespan(application) as state:
                yield state
        finally:
            container.repository.sessions.kw["bind"].dispose()

    app.router.lifespan_context = lifespan
