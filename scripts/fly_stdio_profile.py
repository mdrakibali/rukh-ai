"""Constrained functional cases, with an oracle outside candidate execution."""
from __future__ import annotations

import base64
import hashlib
import os
from pathlib import Path
import resource
import signal
import subprocess
import sys
import tempfile
import threading
import time


if not __package__ and Path(__file__).resolve().parent.name == "scripts":
    # Direct checkout execution, parallel to the image's trusted sibling copy.
    sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "shared"))

if __package__:
    from shared.fly_stdio_contract import (
        EXECUTOR_CONTRACT,
        LAUNCHER_SETUP_FAILURE_EXIT,
        MAX_CASES,
        MAX_CASE_BYTES,
        MAX_MANIFEST_BYTES,
        PLAN_METADATA_FIELDS,
        PROFILE,
        canonical_bytes,
        parse_stdio_plan,
        safe_path,
        strict_json,
        validate_stdio_receipt,
    )
else:
    from fly_stdio_contract import (
        EXECUTOR_CONTRACT,
        LAUNCHER_SETUP_FAILURE_EXIT,
        MAX_CASES,
        MAX_CASE_BYTES,
        MAX_MANIFEST_BYTES,
        PLAN_METADATA_FIELDS,
        PROFILE,
        canonical_bytes,
        parse_stdio_plan,
        safe_path,
        strict_json,
        validate_stdio_receipt,
    )


class StdioExecutionError(RuntimeError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def _child_cpu_seconds() -> float:
    usage = resource.getrusage(resource.RUSAGE_CHILDREN)
    return usage.ru_utime + usage.ru_stime


_CANDIDATE_BOOTSTRAP = """import pathlib
import runpy
import sys
root = pathlib.Path(sys.argv[1])
entrypoint = root.joinpath(*sys.argv[2].split('/'))
sys.path.insert(0, str(root))
sys.path.insert(0, str(entrypoint.parent))
sys.argv = [str(entrypoint)]
runpy.run_path(str(entrypoint), run_name='__main__')
"""


def execute_stdio_snapshot(snapshot: dict, plan: dict, policy: dict, *, snapshot_sha256: str,
                           attempt: int, bwrap_path: str, python_executable: str,
                           build_command, resource_limiter, control, terminate_group,
                           directory_size, launcher_source: str, control_seconds: float = 1.0) -> dict:
    """Execute one bounded suite, returning only after private cleanup succeeds.

    Hooks reuse the existing production launch, limits, control and kill paths.
    Tests may substitute namespace launch only; that is not isolation evidence.
    """
    limits = policy["resource_limits"]
    output_limit = int(limits["output_bytes"])
    cpu_limit = int(limits["cpu_seconds"])
    disk_limit = int(limits["disk_mb"]) * 1024 * 1024
    count = len(plan["cases"])
    if not 1 <= count <= min(MAX_CASES, cpu_limit):
        raise StdioExecutionError("sandbox_source_integrity_failed")
    started = time.monotonic()
    deadline = started + int(limits["wall_seconds"])
    cpu_start = _child_cpu_seconds()
    used_output = 0
    stdout_parts: list[bytes] = []
    stderr_parts: list[bytes] = []
    observations = []

    def check_budget() -> None:
        if time.monotonic() >= deadline:
            raise StdioExecutionError("sandbox_timeout")
        if _child_cpu_seconds() - cpu_start > cpu_limit:
            raise StdioExecutionError("sandbox_resource_limit")

    with tempfile.TemporaryDirectory(prefix="shuddho-sandbox-source-") as folder:
        root = Path(folder)
        repository = root / "repository"
        repository.mkdir(mode=0o700)
        for item in snapshot["files"]:
            if item["path"] == plan["case_manifest_path"]:
                continue  # The authoritative oracle is never in the child mount.
            if not safe_path(item["path"]):
                raise StdioExecutionError("sandbox_source_integrity_failed")
            path = repository.joinpath(*item["path"].split("/"))
            path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
            with path.open("xb") as handle:
                handle.write(base64.b64decode(item["content_b64"], validate=True))
            path.chmod(0o400)
        source_path, launcher_path = root / "main.py", root / "launcher.py"
        source_path.write_text(_CANDIDATE_BOOTSTRAP, encoding="utf-8")
        launcher_path.write_text(launcher_source, encoding="utf-8")
        source_path.chmod(0o400); launcher_path.chmod(0o400)
        for index, case in enumerate(plan["cases"]):
            check_budget()
            control()  # Each case needs fresh authority; prior continue is not a grant.
            check_budget()
            allocation = cpu_limit // count + (index < cpu_limit % count)
            case_policy = {**policy, "resource_limits": {**limits, "cpu_seconds": allocation}}
            input_path = root / f"input-{index}"
            input_path.write_bytes(case["stdin"].encode("utf-8"))
            input_path.chmod(0o400)
            with (tempfile.TemporaryDirectory(prefix="shuddho-sandbox-scratch-") as scratch_folder,
                  input_path.open("rb") as stdin_file):
                scratch = Path(scratch_folder)
                command = build_command(source_path, scratch, case_policy, bwrap_path=bwrap_path,
                    python_executable=python_executable, launcher_path=launcher_path,
                    repository_path=repository, stdio_entrypoint=plan["entrypoint"])
                check_budget()
                case_started = time.monotonic()
                try:
                    process = subprocess.Popen(command, stdin=stdin_file, stdout=subprocess.PIPE,
                        stderr=subprocess.PIPE, env={"PATH": "/usr/bin:/bin", "LANG": "C.UTF-8"},
                        preexec_fn=resource_limiter(case_policy, namespace_setup=True),
                        start_new_session=True, close_fds=True, bufsize=0)
                except (OSError, subprocess.SubprocessError):
                    raise StdioExecutionError("sandbox_runner_unavailable") from None
                stop = threading.Event()
                monitor_errors: list[str] = []
                pipes = (process.stdout, process.stderr)
                buffers = (bytearray(), bytearray())
                open_streams = {0, 1}
                current_output = 0

                def drain_output() -> None:
                    nonlocal current_output
                    # Only the watchdog drains while it is live. The main
                    # thread drains after join, so no candidate-controlled
                    # seek/truncate can retract an already observed byte.
                    for stream in tuple(open_streams):
                        while True:
                            try:
                                raw = os.read(pipes[stream].fileno(), 4096)
                            except BlockingIOError:
                                break
                            if not raw:
                                open_streams.discard(stream)
                                break
                            current_output += len(raw)
                            if used_output + current_output > output_limit:
                                raise StdioExecutionError("sandbox_output_limit")
                            buffers[stream].extend(raw)

                def inspect_limits() -> str | None:
                    if time.monotonic() >= deadline:
                        return "sandbox_timeout"
                    if used_output + current_output > output_limit:
                        return "sandbox_output_limit"
                    if directory_size(scratch, disk_limit) > disk_limit:
                        return "sandbox_resource_limit"
                    return None

                def monitor_limits() -> None:
                    while not stop.is_set():
                        try:
                            drain_output()
                            code = inspect_limits()
                        except StdioExecutionError as error:
                            code = error.code
                        except Exception:
                            code = "sandbox_resource_limit"
                        if code is not None:
                            monitor_errors.append(code)
                            terminate_group(process)
                            return
                        if process.poll() is not None and not open_streams:
                            return
                        stop.wait(0.01)

                monitor = threading.Thread(target=monitor_limits, daemon=True)
                try:
                    for pipe in pipes:
                        os.set_blocking(pipe.fileno(), False)
                    monitor.start()
                    next_control = case_started  # Bound a blocked first live heartbeat too.
                    while process.poll() is None:
                        code = inspect_limits()
                        if code:
                            raise StdioExecutionError(code)
                        if time.monotonic() >= next_control:
                            control()
                            next_control = time.monotonic() + control_seconds
                        time.sleep(0.025)
                    return_code = process.wait()
                    if monitor.ident is not None:
                        # The reader/watchdog cannot block on untrusted output:
                        # both pipes are nonblocking and the shared deadline is
                        # enforced even after a child's exit.
                        monitor.join()
                    if monitor_errors:
                        raise StdioExecutionError(monitor_errors[0])
                    drain_output()
                    if open_streams:
                        raise StdioExecutionError("sandbox_resource_limit")
                    # A short-lived process can finish between watchdog ticks.
                    # Final disk/output/time inspection is still mandatory.
                    final_limit = inspect_limits()
                    if final_limit:
                        raise StdioExecutionError(final_limit)
                    check_budget()
                    if return_code == LAUNCHER_SETUP_FAILURE_EXIT:
                        # Failed launcher isolation setup is not a functional
                        # case. Candidate use of 125 only denies its own result.
                        raise StdioExecutionError("sandbox_runner_unavailable")
                    if return_code == -getattr(signal, "SIGXFSZ", 25):
                        raise StdioExecutionError("sandbox_output_limit")
                    if return_code in {-signal.SIGKILL, -signal.SIGSEGV, -getattr(signal, "SIGXCPU", 24)}:
                        raise StdioExecutionError("sandbox_resource_limit")
                    used_output += current_output
                    stdout_raw, stderr_raw = map(bytes, buffers)
                    passed = return_code == 0 and stdout_raw == case["expected_stdout"].encode("utf-8")
                    observations.append({"id": case["id"], "exit_code": return_code,
                        "stdout_bytes": len(stdout_raw), "stdout_sha256": hashlib.sha256(stdout_raw).hexdigest(),
                        "stderr_bytes": len(stderr_raw), "stderr_sha256": hashlib.sha256(stderr_raw).hexdigest(),
                        "elapsed_ms": max(0, int((time.monotonic() - case_started) * 1000)), "passed": passed})
                    stdout_parts.append(stdout_raw); stderr_parts.append(stderr_raw)
                finally:
                    stop.set()
                    if process.poll() is None:
                        terminate_group(process)
                    if monitor.ident is not None:
                        monitor.join()
                    for pipe in pipes:
                        pipe.close()
                if monitor_errors:
                    raise StdioExecutionError(monitor_errors[0])
            input_path.unlink()
            check_budget()
        check_budget()
    # Both read-only input/source and every per-case scratch have been removed.
    control()  # Cleanup may block or overlap revocation; obtain fresh authority.
    check_budget()
    errors = sum(row["exit_code"] != 0 for row in observations)
    failures = sum(row["exit_code"] == 0 and not row["passed"] for row in observations)
    receipt = {"version": 2, "profile": PROFILE, "tests_run": count,
        "failures": failures, "errors": errors, "skipped": 0,
        "outcome": "failed" if failures or errors else "passed", "declared_cases": count,
        **{key: plan[key] for key in PLAN_METADATA_FIELDS}, "entrypoint": plan["entrypoint"],
        "snapshot_sha256": snapshot_sha256, "attempt": attempt, "cases": observations}
    stdout = b"".join(stdout_parts).decode("utf-8", errors="replace")
    stderr = b"".join(stderr_parts).decode("utf-8", errors="replace")
    if len(stdout.encode()) + len(stderr.encode()) + len(canonical_bytes(receipt)) > output_limit:
        raise StdioExecutionError("sandbox_output_limit")
    receipt = validate_stdio_receipt(receipt, plan, snapshot_sha256, attempt, output_limit)
    return {"exit_code": 1 if failures or errors else 0, "stdout": stdout, "stderr": stderr,
            "elapsed_ms": max(0, int((time.monotonic() - started) * 1000)), "repository_test": receipt}
