import type { ReactNode } from "react";
import type { SandboxExecution, SandboxSession } from "@rukh/coworker-client";

export type FlyOutputView = "terminal" | "tests" | "logs";

export function FlyExecutionOutput({
  session, executions, runningExecutionId, busy, bottomPanel, setBottomPanel, stopRun, openArtifactPreview, children,
}: {
  session: SandboxSession | null;
  executions: SandboxExecution[];
  runningExecutionId: string;
  busy: string;
  bottomPanel: FlyOutputView;
  setBottomPanel(view: FlyOutputView): void;
  stopRun(): Promise<void>;
  openArtifactPreview(artifactId: string): Promise<void>;
  children: ReactNode;
}) {
  const latestExecution = executions[0] ?? null;
  const latestArtifact = latestExecution?.result.artifact ?? null;
  const terminalOutput = latestExecution
    ? [latestExecution.result.stdout, latestExecution.result.stderr,
      latestExecution.result.exit_code === undefined ? "" : "Exit code: " + latestExecution.result.exit_code,
      latestExecution.result.elapsed_ms === undefined ? "" : "Elapsed: " + latestExecution.result.elapsed_ms + " ms",
      latestExecution.error_code ? "Execution error: " + latestExecution.error_code : ""].filter(Boolean).join("\n\n")
    : "No Python execution yet. Run a Python file when the isolated runtime is enabled.";

  return <section className="rukh-fly-v2-console" aria-label="Terminal output">
        <header>
          <div><span>DEVELOPMENT OUTPUT</span><strong>Terminal output</strong></div>
          <nav aria-label="Execution output views">
            <button type="button" className={bottomPanel === "terminal" ? "is-active" : ""} aria-pressed={bottomPanel === "terminal"} onClick={() => setBottomPanel("terminal")}>Terminal</button>
            <button type="button" className={bottomPanel === "tests" ? "is-active" : ""} aria-pressed={bottomPanel === "tests"} onClick={() => setBottomPanel("tests")}>Tests</button>
            <button type="button" className={bottomPanel === "logs" ? "is-active" : ""} aria-pressed={bottomPanel === "logs"} onClick={() => setBottomPanel("logs")}>Logs</button>
          </nav>
          <span className="rukh-fly-v2-console-state">{latestExecution?.state ?? "Idle"}</span>
          {session && runningExecutionId && <button type="button" className="rukh-fly-v2-stop" onClick={() => void stopRun()} disabled={Boolean(busy)}>{busy === "cancel" ? "Stopping…" : "Stop run"}</button>}
        </header>
        {bottomPanel === "terminal" ? <>
          <pre>{terminalOutput}</pre>
          {latestArtifact && <div className="rukh-fly-terminal-artifact"><span>{latestArtifact.filename} · {latestArtifact.byte_size} bytes</span><button type="button" onClick={() => void openArtifactPreview(latestArtifact.id)} disabled={Boolean(busy)}>{busy === "preview" ? "Opening…" : "Open isolated artifact preview"}</button></div>}
        </> : bottomPanel === "tests" ? null :
          <div className="rukh-fly-v2-log-list">{executions.length ? executions.map(item => <article key={item.id}>
            <strong>Run {item.sequence} · {item.state}</strong><small>{new Date(item.created_at).toLocaleString()} · {item.result.elapsed_ms ?? "—"} ms</small>
            <pre>{[item.result.stdout, item.result.stderr].filter(Boolean).join("\\n") || "No output."}</pre>
          </article>) : <p>No execution logs yet.</p>}</div>}
        <div hidden={bottomPanel !== "tests"}>{children}</div>
      </section>
}
