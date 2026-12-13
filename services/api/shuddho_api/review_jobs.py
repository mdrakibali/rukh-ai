"""In-process admission, execution and polling for writing review jobs."""
from __future__ import annotations

import logging
import os
import threading
import time
import uuid
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from typing import Any

from .diagnostic_values import _dedupe_strings
from .http_models import AiCheckResponse
from .llm_candidates import build_llm_candidates
from .llm_provider import resolve_llm_config
from .review_payload import _active_job_key, _canonical_llm_job_payload, _normalize_job_status
from .review_result import _sentences_for_ai
from .suggestion_merge import build_canonical_preview, merge_suggestions, validate_ai_suggestions


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


LLM_TERMINAL_STATUSES = {"completed", "completed_empty", "completed_rejected", "circuit_open", "dependency_missing", "missing_key", "unsupported_provider", "rate_limited", "timeout", "truncated", "invalid_json", "invalid_schema", "provider_error", "auth_or_forbidden", "credits_or_payment_required", "model_not_found", "network_error", "content_filter", "failed", "expired", "cancelled"}


class ReviewJobs:
    def __init__(self, review: Callable[..., AiCheckResponse], logger: logging.Logger, *, workers: int) -> None:
        self.jobs: dict[str, dict] = {}
        self.active_keys: dict[str, str] = {}
        self.lock = threading.RLock()
        self.executor = ThreadPoolExecutor(max_workers=workers, thread_name_prefix="shuddho-llm")
        self.review = review
        self.logger = logger

    def get(self, job_id: str) -> dict:
        self._cleanup()
        with self.lock:
            job = self.jobs.get(job_id)
            if job:
                normalized = dict(job)
                normalized["status"] = _normalize_job_status(str(normalized.get("status") or normalized.get("llm_status") or "running"))
                normalized["llm_status"] = _normalize_job_status(str(normalized.get("llm_status") or normalized["status"]))
                return normalized
        config = resolve_llm_config(os.environ)
        return _canonical_llm_job_payload(
            job_id=job_id,
            status="expired",
            provider=config.provider,
            model=config.model,
            suggestions=[],
            local_suggestion_count=0,
            warnings=["llm_job_not_found_or_expired"],
            configured=config.configured,
        )

    def update(self, job_id: str, patch: dict[str, Any]) -> None:
        now = time.time()
        with self.lock:
            job = self.jobs.get(job_id)
            if job is None:
                return
            patch = dict(patch)
            if "status" in patch:
                patch["status"] = _normalize_job_status(str(patch["status"]))
            if "llm_status" in patch:
                patch["llm_status"] = _normalize_job_status(str(patch["llm_status"]))
            patch["updated_at"] = now
            patch["updated_at_iso"] = _now_iso()
            if patch.get("status") in LLM_TERMINAL_STATUSES and "completed_at" not in patch:
                patch["completed_at"] = now
                patch["completed_at_iso"] = _now_iso()
                active_key = job.get("active_key")
                if active_key:
                    self.active_keys.pop(str(active_key), None)
            job.update(patch)

    def create(self, text: str, language: str, local_suggestions: list[dict], mode: str, request_id: str | None = None, *, run_job: Callable[..., None]) -> dict:
        request_id = request_id or datetime.now(timezone.utc).isoformat()
        config = resolve_llm_config(os.environ)
        active_key = _active_job_key(text, local_suggestions, config.provider, config.model, config.fallback_provider, config.fallback_model, mode)
        with self.lock:
            existing_id = self.active_keys.get(active_key)
            existing = self.jobs.get(existing_id or "") if existing_id else None
            if existing and str(existing.get("status")) not in LLM_TERMINAL_STATUSES:
                reused = dict(existing)
                reused["reused_job"] = True
                return {k: reused[k] for k in ("job_id", "status", "llm_status", "llm_requested", "llm_attempted", "llm_used", "llm_provider", "llm_model", "llm_response_mode", "suggestions", "local_suggestion_count", "ai_suggestion_count", "ai_raw_suggestion_count", "ai_valid_suggestion_count", "ai_rejected_suggestion_count", "rejected_ai_suggestion_count", "ai_empty_reason", "correctedText", "documentAssessment", "warnings", "usage", "timings", "provider_attempts", "llm") } | {"estimated_seconds": 3, "candidate_count": reused.get("candidate_count", 0), "reused_job": True}
        job_id = f"llm_{uuid.uuid4().hex[:12]}"
        candidates = build_llm_candidates(
            text,
            local_suggestions,
            max_sentences=int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATES", "8")),
            max_chars=min(
                int(os.environ.get("SHUDDHO_LLM_MAX_CANDIDATE_CHARS", "2200")),
                int(os.environ.get("SHUDDHO_MAX_AI_TEXT_CHARS", "5000")),
            ),
        )
        now = time.time()
        job = _canonical_llm_job_payload(
            job_id=job_id,
            status="queued",
            provider=config.provider,
            model=config.model,
            suggestions=list(local_suggestions or []),
            local_suggestion_count=len(local_suggestions or []),
            warnings=list(config.warnings),
            configured=config.configured,
            timings={"queue_ms": 0, "llm_ms": 0, "total_ms": 0},
        )
        job.update({"created_at": now, "updated_at": now, "created_at_iso": _now_iso(), "updated_at_iso": _now_iso(), "request_id": request_id, "mode": mode, "language": language, "candidate_count": len(candidates), "active_key": active_key})
        with self.lock:
            self.jobs[job_id] = job
            self.active_keys[active_key] = job_id
        future = self.executor.submit(run_job, job_id, text, candidates, local_suggestions, request_id)
        future.add_done_callback(lambda fut, jid=job_id, rid=request_id: self._done(jid, rid, fut))
        return {k: job[k] for k in ("job_id", "status", "llm_status", "llm_requested", "llm_attempted", "llm_used", "llm_provider", "llm_model", "llm_response_mode", "suggestions", "local_suggestion_count", "ai_suggestion_count", "ai_raw_suggestion_count", "ai_valid_suggestion_count", "ai_rejected_suggestion_count", "rejected_ai_suggestion_count", "ai_empty_reason", "correctedText", "documentAssessment", "warnings", "usage", "timings", "provider_attempts", "llm") } | {"estimated_seconds": 3, "candidate_count": len(candidates)}

    def _done(self, job_id: str, request_id: str, future: Any) -> None:
        try:
            exc = future.exception()
        except Exception as callback_exc:  # pragma: no cover
            self.logger.exception("llm_job_future_observation_failed job_id=%s request_id=%s exception_class=%s", job_id, request_id, callback_exc.__class__.__name__)
            return
        if exc is not None:
            self.logger.exception("llm_job_future_unhandled_exception job_id=%s request_id=%s exception_class=%s diagnostic_code=llm_job_future_error", job_id, request_id, exc.__class__.__name__, exc_info=exc)
            self.update(job_id, {"status": "failed", "llm_status": "failed", "llm_attempted": True, "llm_used": False, "warnings": ["llm_job_internal_error"], "ai_empty_reason": "internal_job_error"})

    def run(self, job_id: str, text: str, candidates: list[dict], local_suggestions: list[dict], request_id: str) -> None:
        try:
            self._run_impl(job_id, text, candidates, local_suggestions, request_id)
        except Exception as exc:  # pragma: no cover - final worker safety net
            self.logger.exception(
                "llm_job_internal_error job_id=%s request_id=%s exception_class=%s diagnostic_code=llm_job_internal_error",
                job_id,
                request_id,
                exc.__class__.__name__,
            )
            safe_warnings = _dedupe_strings(["llm_job_internal_error"])
            config = resolve_llm_config(os.environ)
            payload = _canonical_llm_job_payload(
                job_id=job_id,
                status="failed",
                provider=config.provider,
                model=config.model,
                suggestions=list(local_suggestions or []),
                local_suggestion_count=len(local_suggestions or []),
                warnings=safe_warnings,
                response_mode="none",
                called=True,
                configured=False,
                parsed=False,
                timings={"queue_ms": 0, "llm_ms": 0, "total_ms": 0},
                provider_attempts=[],
                ai_empty_reason="internal_job_error",
            )
            payload.update({
                "llm_attempted": True,
                "llm_used": False,
                "ai_empty_reason": "internal_job_error",
            })
            if isinstance(payload.get("llm"), dict):
                payload["llm"].update({"attempted": True, "used": False, "ai_empty_reason": "internal_job_error"})
            self.update(job_id, payload)

    def _run_impl(self, job_id: str, text: str, candidates: list[dict], local_suggestions: list[dict], request_id: str) -> None:
        started = time.time()
        config = resolve_llm_config(os.environ)
        self.update(job_id, {"status": "running", "llm_status": "running", "llm_attempted": True, "started_at": time.time(), "started_at_iso": _now_iso()})
        local_suggestions = list(local_suggestions or [])
        canonical_local, local_boundary_warnings = merge_suggestions(
            text, local_suggestions, [], "local", ""
        )
        # Provider-result caching is handled inside self.review; job payloads are always freshly canonicalized.
        ai = self.review(text, request_id, local_suggestions=local_suggestions, timeout_seconds=float(os.environ.get("SHUDDHO_LLM_BACKGROUND_TIMEOUT_SECONDS", "50") or "50"))
        elapsed = int((time.time() - started) * 1000)
        status = ai.status if ai.status in LLM_TERMINAL_STATUSES else "failed"
        valid_ai: list[dict[str, Any]] = []
        boundary_warnings: list[str] = []
        if status in {"completed", "completed_empty", "completed_rejected"}:
            # The provider chain normally performs this normalization. Keep the
            # asynchronous service boundary defensive as well: injected providers,
            # legacy cached results, and test doubles must never send raw ``start``
            # fields into merge logic, which accepts only the canonical internal
            # ``span_start``/``span_end`` shape.
            valid_ai, boundary_warnings = validate_ai_suggestions(
                text, list(ai.suggestions or []), _sentences_for_ai(text)
            )
        raw_ai_count = int(ai.ai_raw_suggestion_count or len(ai.suggestions or []))
        rejected_count = max(0, raw_ai_count - len(valid_ai))
        ai_empty_reason = ai.timings.get("ai_empty_reason") if isinstance(ai.timings, dict) else None
        if status == "completed_empty":
            ai_empty_reason = "model_returned_no_suggestions"
        elif status == "completed_rejected":
            ai_empty_reason = "all_ai_suggestions_rejected"
        if status in {"completed", "completed_empty", "completed_rejected"}:
            merged, merge_warnings = merge_suggestions(text, canonical_local, valid_ai, ai.provider, ai.model)
            warnings = _dedupe_strings([*ai.warnings, *local_boundary_warnings, *boundary_warnings, *merge_warnings])
        else:
            merged = canonical_local
            warnings = _dedupe_strings([*(ai.warnings or [f"llm_{status}"]), *local_boundary_warnings])
            raw_ai_count = 0
            rejected_count = 0
            ai_empty_reason = status
        payload = _canonical_llm_job_payload(
            job_id=job_id,
            status=status,
            provider=ai.provider,
            model=ai.model,
            suggestions=merged,
            local_suggestion_count=len(canonical_local),
            warnings=warnings,
            response_mode=ai.response_mode,
            called=ai.called,
            configured=ai.configured,
            parsed=ai.parsed,
            http_status=ai.http_status,
            usage=ai.usage,
            timings={**ai.timings, "queue_ms": 0, "llm_ms": elapsed, "total_ms": elapsed},
            provider_attempts=ai.provider_attempts,
            ai_raw_suggestion_count=raw_ai_count,
            ai_valid_suggestion_count=len(valid_ai),
            ai_rejected_suggestion_count=rejected_count,
            ai_empty_reason=ai_empty_reason,
            correctedText=build_canonical_preview(text, merged),
            documentAssessment=ai.documentAssessment,
        )
        payload["created_at"] = time.time()
        self.update(job_id, payload)

    def _cleanup(self) -> None:
        ttl = 1800
        now = time.time()
        for key in list(self.jobs.keys()):
            if now - self.jobs[key].get("created_at", now) > ttl:
                active_key = self.jobs[key].get("active_key")
                if active_key:
                    self.active_keys.pop(str(active_key), None)
                self.jobs.pop(key, None)
