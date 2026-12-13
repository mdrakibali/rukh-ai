"""Canonical Fly stdio plan and receipt contracts."""
from __future__ import annotations

import base64
import hashlib
import json
import re


PROFILE = "python_stdio_v1"
EXECUTOR_CONTRACT = "bwrap-python311-stdio-v1"
# Reserved by the immutable launcher for failure before candidate execution.
LAUNCHER_SETUP_FAILURE_EXIT = 125
MAX_CASES = 8
MAX_CASE_BYTES = 4096
MAX_MANIFEST_BYTES = 262144
_SHA = re.compile(r"^[a-f0-9]{64}$")
_EMPTY_SHA = hashlib.sha256(b"").hexdigest()
_PLAN_KEYS = {"version", "profile", "entrypoint", "cases"}
PLAN_METADATA_FIELDS = {"case_manifest_path", "case_manifest_sha256", "plan_sha256"}
_CASE_KEYS = {"id", "stdin", "expected_stdout"}
_RESULT_KEYS = {"version", "profile", "tests_run", "failures", "errors", "skipped", "outcome",
                "declared_cases", "case_manifest_path", "case_manifest_sha256", "plan_sha256",
                "snapshot_sha256", "attempt", "entrypoint", "cases"}
_OBSERVATION_KEYS = {"id", "exit_code", "stdout_bytes", "stdout_sha256", "stderr_bytes",
                     "stderr_sha256", "elapsed_ms", "passed"}


def canonical_bytes(value: object) -> bytes:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"),
                      allow_nan=False).encode("utf-8")


def _require(condition: bool, message: str) -> None:
    if not condition:
        raise ValueError(message)


def _uint(value: object) -> bool:
    return type(value) is int and value >= 0


def _sha(value: object) -> bool:
    return type(value) is str and _SHA.fullmatch(value) is not None


def safe_path(value: object) -> bool:
    return (type(value) is str and 1 <= len(value) <= 512 and not value.startswith("/")
            and "\\" not in value and not any(ord(c) < 32 or ord(c) == 127 for c in value)
            and all(part not in {"", ".", ".."} for part in value.split("/")))


def _unique_pairs(pairs):
    result = {}
    for key, value in pairs:
        _require(key not in result, "Duplicate JSON keys are not allowed.")
        result[key] = value
    return result


def strict_json(raw: bytes | str):
    def invalid_constant(_value):
        raise ValueError("Non-finite JSON values are not allowed.")
    try:
        return json.loads(raw, object_pairs_hook=_unique_pairs, parse_constant=invalid_constant)
    except RecursionError:
        raise ValueError("JSON nesting exceeds the supported inert input depth.") from None


def parse_stdio_plan(raw: bytes | str, available_paths, case_manifest_path: str,
                     *, cpu_seconds: int | None = None) -> dict:
    """Validate inert source bytes and return original cases plus derived hashes.

    The returned dict has the four input keys plus case_manifest_path,
    case_manifest_sha256 (exact raw bytes), and plan_sha256 (canonical input).
    Callers admitting/executing work must supply the suite's integer CPU budget.
    No executable expressions, shell commands or comparison callbacks exist.
    """
    _require(type(raw) in (bytes, str), "The case manifest must be UTF-8 JSON bytes.")
    encoded = raw.encode("utf-8") if isinstance(raw, str) else raw
    _require(0 < len(encoded) <= MAX_MANIFEST_BYTES, "The case manifest is empty or oversized.")
    _require(safe_path(case_manifest_path), "The case manifest path is unsafe.")
    _require(not isinstance(available_paths, (str, bytes)), "Available paths must be a collection.")
    paths = set(available_paths)
    _require(case_manifest_path in paths and all(safe_path(path) for path in paths),
             "The case manifest must belong to the exact verified snapshot.")
    value = strict_json(encoded.decode("utf-8"))
    _require(type(value) is dict and set(value) == _PLAN_KEYS, "The case manifest keys are invalid.")
    _require(type(value["version"]) is int and value["version"] == 1 and value["profile"] == PROFILE,
             "The functional profile version is unsupported.")
    entrypoint = value["entrypoint"]
    _require(safe_path(entrypoint) and entrypoint.endswith(".py") and entrypoint in paths
             and entrypoint != case_manifest_path, "The entrypoint must be a selected Python file.")
    cases = value["cases"]
    _require(type(cases) is list and 1 <= len(cases) <= MAX_CASES, "Declare 1–8 functional cases.")
    if cpu_seconds is not None:
        _require(type(cpu_seconds) is int and len(cases) <= cpu_seconds <= 120,
                 "Each functional case needs an allocation within the suite CPU budget.")
    seen = set()
    for case in cases:
        _require(type(case) is dict and set(case) == _CASE_KEYS, "Functional case keys are invalid.")
        identifier = case["id"]
        _require(type(identifier) is str and 1 <= len(identifier) <= 64 and identifier.strip() == identifier
                 and not any(ord(c) < 32 or ord(c) == 127 for c in identifier)
                 and identifier not in seen, "Functional case IDs must be unique bounded text.")
        seen.add(identifier)
        for key in ("stdin", "expected_stdout"):
            _require(type(case[key]) is str and len(case[key].encode("utf-8")) <= MAX_CASE_BYTES,
                     "Functional inputs and expectations must be bounded UTF-8 text.")
    return {**value, "case_manifest_path": case_manifest_path,
            "case_manifest_sha256": hashlib.sha256(encoded).hexdigest(),
            "plan_sha256": hashlib.sha256(canonical_bytes(value)).hexdigest()}


def validate_stdio_receipt(receipt: object, plan: dict, snapshot_sha256: str,
                           attempt: int, output_limit: int) -> dict:
    """Derive outcomes/counts from original expectations and actual observations.

    The child is never a source of counts, outcomes or expected output. The API
    supplies its current verified plan, stored snapshot/attempt and policy limit.
    Returns a canonical defensive copy; inconsistent/missing evidence raises ValueError.
    """
    _require(type(plan) is dict and set(plan) == _PLAN_KEYS | PLAN_METADATA_FIELDS,
             "A parsed functional plan is required.")
    _require(plan["plan_sha256"] == hashlib.sha256(canonical_bytes(
        {key: plan[key] for key in _PLAN_KEYS})).hexdigest(), "Functional plan digest changed.")
    _require(type(receipt) is dict and set(receipt) == _RESULT_KEYS, "Functional receipt keys are invalid.")
    _require(_sha(snapshot_sha256) and type(attempt) is int and attempt >= 1
             and type(output_limit) is int and output_limit > 0, "Expected receipt identity is invalid.")
    _require(type(receipt["version"]) is int and receipt["version"] == 2
             and receipt["profile"] == PROFILE, "Functional receipt profile/version is invalid.")
    for key in ("case_manifest_path", "case_manifest_sha256", "plan_sha256", "entrypoint"):
        _require(receipt[key] == plan[key], "Functional receipt does not match the original plan.")
    _require(receipt["snapshot_sha256"] == snapshot_sha256 and type(receipt["attempt"]) is int
             and receipt["attempt"] == attempt, "Functional receipt does not match the exact snapshot/attempt.")
    rows = receipt["cases"]
    _require(type(rows) is list and len(rows) == len(plan["cases"]) and 1 <= len(rows) <= MAX_CASES,
             "Functional receipt must contain every original case exactly once.")
    failures = errors = output_bytes = 0
    for expected, row in zip(plan["cases"], rows):
        _require(type(row) is dict and set(row) == _OBSERVATION_KEYS and row["id"] == expected["id"],
                 "Functional receipt case inventory is invalid.")
        _require(type(row["exit_code"]) is int and -255 <= row["exit_code"] <= 255
                 and _uint(row["elapsed_ms"]) and row["elapsed_ms"] <= 120000
                 and type(row["passed"]) is bool, "Functional observation types are invalid.")
        _require(row["exit_code"] != LAUNCHER_SETUP_FAILURE_EXIT,
                 "Launcher setup failure is not a functional case observation.")
        for stream in ("stdout", "stderr"):
            size, digest = row[stream + "_bytes"], row[stream + "_sha256"]
            _require(_uint(size) and _sha(digest) and (size > 0 or digest == _EMPTY_SHA),
                     "Functional output observation is invalid.")
            output_bytes += size
        expected_bytes = expected["expected_stdout"].encode("utf-8")
        passed = (row["exit_code"] == 0 and row["stdout_bytes"] == len(expected_bytes)
                  and row["stdout_sha256"] == hashlib.sha256(expected_bytes).hexdigest())
        _require(row["passed"] is passed, "Functional outcome contradicts the original expectation.")
        errors += row["exit_code"] != 0
        failures += row["exit_code"] == 0 and not passed
    counts = {"declared_cases": len(rows), "tests_run": len(rows), "failures": failures,
              "errors": errors, "skipped": 0}
    for key, expected in counts.items():
        _require(_uint(receipt[key]) and receipt[key] == expected, "Functional counts contradict original cases.")
    _require(receipt["outcome"] == ("failed" if failures or errors else "passed"),
             "Functional suite outcome contradicts original cases.")
    _require(output_bytes + len(canonical_bytes(receipt)) <= output_limit,
             "Functional output exceeds the shared output budget.")
    return strict_json(canonical_bytes(receipt))
