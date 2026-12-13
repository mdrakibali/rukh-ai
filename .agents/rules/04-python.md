---
trigger: glob
globs: "**/*.py, **/pyproject.toml"
description: "Python 3.11+ standards, uv dependency discipline, typing, and lightweight runtime compatibility."
---

# Python Engineering Rules

- **Runtime & lockfile**: Target Python `>=3.11,<3.15` (`pyproject.toml`). Manage dependencies strictly via `uv` and `uv.lock`; keep optional groups (`ml`, `coworker`) isolated from the lightweight base package.
- **Lazy optional imports**: Never import `torch`, `sentencepiece`, or heavy `coworker` dependencies unconditionally at top level in modules that must run in the lightweight Render API profile (`SHUDDHO_DETECTOR_ENABLED=false`, `SHUDDHO_CORRECTOR_ENABLED=false`, `SHUDDHO_COWORKER_ENABLED=false`).
- **Typing & style**: Use `from __future__ import annotations`, explicit parameter and return types on public functions/methods, `dataclasses` (`frozen=True` for immutable configs/results) or Pydantic v2 `BaseModel` schemas at I/O boundaries.
- **Path & encoding safety**: Use `pathlib.Path`, explicit `encoding="utf-8"`, and avoid platform-specific shell assumptions.
- **Error & timeout hygiene**: Bound external network calls with explicit deadlines (`asyncio.timeout` / `httpx.Timeout`), follow `follow_redirects=False` on sensitive outbound calls, and avoid bare `except Exception` that hides provider failures or security violations.
- **Concurrency & state**: Do not share mutable request/owner state across async tasks or worker threads without isolation or explicit locking.
