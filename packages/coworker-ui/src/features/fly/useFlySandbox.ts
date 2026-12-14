import { useEffect, useState } from "react";
import type {
  CoworkerClient,
  SandboxExecution,
  SandboxSession,
} from "@rukh/coworker-client";
import { encodedBytes, type FlyFile } from "./flyDraft";
import { flyErrorMessage as errorMessage } from "./flyErrorMessage";

const MAX_PYTHON_BYTES = 20 * 1024;
const activeExecution = (value: SandboxExecution) =>
  value.state === "prepared" || value.state === "running";
const sortExecutions = (items: SandboxExecution[]) =>
  [...items].sort((a, b) => b.sequence - a.sequence);

interface FlySandboxOptions {
  client: CoworkerClient;
  active?: FlyFile;
  busy: string;
  setBusy(value: string): void;
  setError(value: string): void;
  setNotice(value: string): void;
}

export function useFlySandbox({
  client,
  active,
  busy,
  setBusy,
  setError,
  setNotice,
}: FlySandboxOptions) {
  const [runtimeEnabled, setRuntimeEnabled] = useState<boolean | null>(null);
  const [runtimeLoading, setRuntimeLoading] = useState(true);
  const [runtimeError, setRuntimeError] = useState("");
  const [session, setSession] = useState<SandboxSession | null>(null);
  const [executions, setExecutions] = useState<SandboxExecution[]>([]);
  const runningExecutionId = executions.find(activeExecution)?.id ?? "";
  const runtimeLabel = runtimeLoading
    ? "Checking Python runtime"
    : runtimeEnabled
      ? "Python 3.11 available"
      : "Python runtime disabled";

  useEffect(() => {
    const controller = new AbortController();
    client
      .sandboxSessions(controller.signal)
      .then(async (value) => {
        if (controller.signal.aborted) return;
        setRuntimeEnabled(value.enabled);
        const current = value.sessions.find(
          (item) =>
            item.purpose === "code_task" &&
            ["prepared", "queued", "running"].includes(item.state),
        );
        if (current) {
          setSession(current);
          try {
            const history = await client.sandboxExecutions(
              current.id,
              controller.signal,
            );
            if (!controller.signal.aborted)
              setExecutions(sortExecutions(history.executions));
          } catch (failure) {
            if (!controller.signal.aborted)
              setRuntimeError(errorMessage(failure));
          }
        }
      })
      .catch((failure) => {
        if (!controller.signal.aborted) {
          setRuntimeEnabled(false);
          setRuntimeError(errorMessage(failure));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setRuntimeLoading(false);
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    if (!session || !runningExecutionId) return;
    let alive = true;
    const timer = window.setInterval(() => {
      void client
        .sandboxExecutions(session.id)
        .then((history) => {
          if (alive) setExecutions(sortExecutions(history.executions));
        })
        .catch((failure) => {
          if (alive) setRuntimeError(errorMessage(failure));
        });
    }, 1400);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [client, session?.id, runningExecutionId]);

  function resetSandbox() {
    setSession(null);
    setExecutions([]);
    setRuntimeError("");
  }

  async function runPython() {
    if (busy || !active) return;
    if (runningExecutionId) {
      setError(
        "Wait for the current Python execution to finish or stop it before starting another run.",
      );
      return;
    }
    if (active.language !== "python") {
      setError("The connected runtime currently executes Python 3.11 only.");
      return;
    }
    if (runtimeEnabled !== true) {
      setError(
        "The isolated Python runtime is disabled or unavailable. Editing, HTML preview and private file saving remain available.",
      );
      return;
    }
    if (!active.content.trim()) {
      setError("Add Python source before running it.");
      return;
    }
    if (encodedBytes(active.content) > MAX_PYTHON_BYTES) {
      setError("Python execution is limited to 20 KB of source per run.");
      return;
    }
    setBusy("run");
    setError("");
    setNotice("");
    try {
      let current = session;
      if (
        !current ||
        !["prepared", "queued", "running"].includes(current.state)
      ) {
        current = await client.createSandboxSession(
          "code_task",
          "fly-" + globalThis.crypto.randomUUID(),
        );
        setSession(current);
        setExecutions([]);
      }
      const result = await client.runSandbox(current.id, active.content);
      setExecutions((previous) =>
        sortExecutions([
          result,
          ...previous.filter((item) => item.id !== result.id),
        ]),
      );
      setNotice(
        "Python execution submitted to the isolated worker. Network access, credentials, host mounts and arbitrary packages are not available.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function stopRun() {
    if (!session || busy) return;
    setBusy("cancel");
    setError("");
    setNotice("");
    try {
      const updated = await client.cancelSandbox(session.id);
      setSession(updated);
      const history = await client.sandboxExecutions(session.id);
      setExecutions(sortExecutions(history.executions));
      setNotice("The sandbox cancellation request was accepted.");
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function openArtifactPreview(artifactId: string) {
    if (busy) return;
    setBusy("preview");
    setError("");
    setNotice("");
    try {
      const value = await client.sandboxPreview(artifactId);
      const url = new URL(value.url);
      const local =
        url.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      if (
        (url.protocol !== "https:" && !local) ||
        url.username ||
        url.password ||
        url.origin === window.location.origin ||
        !url.pathname.startsWith("/sandbox-preview/")
      ) {
        throw new Error("The preview origin is not safely isolated.");
      }
      const opened = window.open(url.href, "_blank", "noopener,noreferrer");
      if (opened) opened.opener = null;
      setNotice(
        "Opened a short-lived preview on the isolated sandbox origin without the workspace access token.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  return {
    session,
    executions,
    runtimeEnabled,
    runtimeLoading,
    runtimeError,
    runtimeLabel,
    runningExecutionId,
    runPython,
    stopRun,
    openArtifactPreview,
    resetSandbox,
  };
}
