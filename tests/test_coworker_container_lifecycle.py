from types import SimpleNamespace

import pytest

pytest.importorskip("temporalio", reason="Install the coworker extra for container lifecycle tests")

from services.coworker import container


def test_container_startup_failure_disposes_owned_engine(monkeypatch):
    events: list[str] = []
    settings = SimpleNamespace(database_url="sqlite://", validate=lambda: events.append("validate"))
    sessions = SimpleNamespace(kw={"bind": SimpleNamespace(dispose=lambda: events.append("dispose"))})
    monkeypatch.setattr(container, "session_factory", lambda url: sessions)

    def fail_storage(_settings):
        raise RuntimeError("storage initialization failed")

    monkeypatch.setattr(container, "make_storage", fail_storage)
    with pytest.raises(RuntimeError, match="storage initialization failed"):
        container.Container.create(settings)
    assert events == ["validate", "dispose"]
