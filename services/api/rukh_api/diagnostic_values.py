from __future__ import annotations
from typing import Any


def _safe_timings(timings: dict | None) -> dict[str, Any]:
    clean: dict[str, Any] = {}
    if not isinstance(timings, dict):
        return clean

    for key, value in timings.items():
        if value is None:
            continue
        if isinstance(value, bool):
            clean[str(key)] = value
            continue
        try:
            clean[str(key)] = float(value)
        except (TypeError, ValueError):
            continue

    return clean


def _dedupe_strings(values: list[str]) -> list[str]:
    compact: list[str] = []
    seen: set[str] = set()
    for value in values:
        normalized = " ".join(value.split())
        if not normalized or normalized in seen:
            continue
        seen.add(normalized)
        compact.append(normalized)
    return compact
