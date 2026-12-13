"""Fingerprints captured from 51c0d93 before the route and persistence extraction."""

import hashlib
import json

from fastapi import FastAPI
import pytest


def digest(value: object) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def route_inventory(app: FastAPI) -> list:
    return [[route.path, sorted(route.methods), route.name] for route in app.routes if hasattr(route, "methods")]


def test_writing_routes_and_openapi_are_compatible():
    from services.api.shuddho_api.app import app

    # Writing fixtures can also exercise the optional mounted profile.
    if any(route.path.startswith("/api/v1/") for route in app.routes):
        pytest.fail("Run the writing contract in the default Coworker-disabled profile.")
    assert digest(route_inventory(app)) == "b84554f4e14c1f74242e0de7be8d9c59075e80b3c2cca05e27a698405cfee3da"
    assert digest(app.openapi()) == "a592b78418ef100c0a393d7799f70a10995533f8e1ca2af6954b5144075751f9"


def test_coworker_routes_and_openapi_are_compatible():
    pytest.importorskip("temporalio", reason="Install the coworker extra for workspace HTTP tests")
    from services.coworker.api import preview_router, router

    app = FastAPI()
    app.include_router(router)
    app.include_router(preview_router)
    assert digest(route_inventory(app)) == "eb36dffaa6d8b8bf99857121bef0fc9d1332552ee253e92da5d57505656e7394"
    assert digest(app.openapi()) == "e6009f273de8799a19a71fef9f34ff5cd22368fca337c1eb228ad3f3cadd0bcc"


def test_coworker_mapper_and_ddl_inventory_are_compatible():
    from sqlalchemy.dialects import postgresql, sqlite
    from sqlalchemy.orm import configure_mappers
    from sqlalchemy.schema import CreateIndex, CreateTable

    from services.coworker.models import Base

    configure_mappers()
    mappers = {mapper.class_.__name__: sorted(mapper.attrs.keys()) for mapper in Base.registry.mappers}
    ddl = {
        dialect.name: {
            name: [
                str(CreateTable(table).compile(dialect=dialect)),
                sorted(str(CreateIndex(index).compile(dialect=dialect)) for index in table.indexes),
            ]
            for name, table in Base.metadata.tables.items()
        }
        for dialect in (postgresql.dialect(), sqlite.dialect())
    }
    assert digest(mappers) == "c9fc59ea96b81ffa4b6a899f19630007b197f3995c1253f883c3ab38b9df60af"
    assert digest(ddl) == "747e094b55460925827f1895580ca9c74805d045f7fc3b0daac6b5ff73efe99c"
