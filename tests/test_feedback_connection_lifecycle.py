from __future__ import annotations

import sqlite3
from collections.abc import Iterator
from pathlib import Path
from unittest.mock import Mock

import pytest

from services.feedback.shuddho_feedback.store import FeedbackStore
from shared.schemas.python_models import FeedbackAction, FeedbackRequest, UserPreferences


@pytest.fixture
def opened_connections(monkeypatch: pytest.MonkeyPatch) -> Iterator[list[sqlite3.Connection]]:
    connect = sqlite3.connect
    connections: list[sqlite3.Connection] = []

    def track_connection(database: Path, **kwargs: float) -> sqlite3.Connection:
        connection = connect(database, **kwargs)
        connections.append(connection)
        return connection

    monkeypatch.setattr(sqlite3, "connect", track_connection)
    yield connections
    for connection in connections:
        connection.close()


def test_store_closes_connections_after_success(
    tmp_path: Path, opened_connections: list[sqlite3.Connection],
) -> None:
    store = FeedbackStore(tmp_path / "feedback.db")
    store.save_editor_preferences("writer", {"theme": "dark"})
    assert store.load_editor_preferences("writer") == {"theme": "dark", "user_id": "writer"}
    store.save(FeedbackRequest(suggestion_id="s1", action=FeedbackAction.ACCEPTED, text="text"))
    assert store.load_signal_index([]).by_feedback_key == {}
    preferences = UserPreferences(user_id="writer", personal_dictionary=["বাংলা"])
    assert store.save_user_preferences("writer", preferences) == preferences

    assert opened_connections
    for connection in opened_connections:
        with pytest.raises(sqlite3.ProgrammingError, match="closed database"):
            connection.execute("SELECT 1")


def test_failed_feedback_write_rolls_back_and_closes(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch, opened_connections: list[sqlite3.Connection],
) -> None:
    store = FeedbackStore(tmp_path / "feedback.db")
    request = FeedbackRequest(suggestion_id="s1", action=FeedbackAction.ACCEPTED, text="text")
    with monkeypatch.context() as patch:
        patch.setattr(store, "_persist_preference", Mock(side_effect=RuntimeError("preference write failed")))
        with pytest.raises(RuntimeError, match="preference write failed"):
            store.save(request)

    with pytest.raises(sqlite3.ProgrammingError, match="closed database"):
        opened_connections[-1].execute("SELECT 1")

    # A rolled-back insert leaves the first row ID available for the retry.
    assert store.save(request).id == 1
