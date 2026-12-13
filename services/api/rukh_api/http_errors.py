from __future__ import annotations
from typing import Any
from fastapi.exceptions import RequestValidationError
from pydantic import ValidationError


def _validation_error_details(exc: RequestValidationError | ValidationError) -> list[dict[str, Any]]:
    # Pydantic errors can contain rejected text and non-JSON exception objects.
    return [{"type": item["type"], "loc": item["loc"], "msg": item["msg"]}
            for item in exc.errors()]
