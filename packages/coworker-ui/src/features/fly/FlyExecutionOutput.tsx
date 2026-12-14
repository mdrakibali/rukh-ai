import type { ReactNode } from "react";
import type { SandboxExecution, SandboxSession } from "@rukh/coworker-client";
import { flyCodeBtnClass } from "../../uiClasses";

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

  return <section className="rukh-fly-v2-console col-start-2 col-end-4 row-start-2 flex min-h-0 flex-col overflow-hidden border-t border-code-border bg-code-bg text-code-text max-[1180px]:col-auto max-[1180px]:row-auto max-[1180px]:min-h-[260px]" aria-label="Terminal output">
    <header className="flex flex-wrap items-center gap-3 border-b border-code-border bg-code-panel px-4 py-2">
      <div className="grid gap-0.5"><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-code-muted">DEVELOPMENT OUTPUT</span><strong className="text-[12px] text-code-text">Terminal output</strong></div>
      <nav className="inline-flex gap-1 rounded-lg border border-code-border bg-code-bg p-0.5" aria-label="Execution output views">
        <button type="button" className={`rounded-md border-0 px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition-colors ${bottomPanel === "terminal" ? "is-active bg-code-surface text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`} aria-pressed={bottomPanel === "terminal"} onClick={() => setBottomPanel("terminal")}>Terminal</button>
        <button type="button" className={`rounded-md border-0 px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition-colors ${bottomPanel === "tests" ? "is-active bg-code-surface text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`} aria-pressed={bottomPanel === "tests"} onClick={() => setBottomPanel("tests")}>Tests</button>
        <button type="button" className={`rounded-md border-0 px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition-colors ${bottomPanel === "logs" ? "is-active bg-code-surface text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`} aria-pressed={bottomPanel === "logs"} onClick={() => setBottomPanel("logs")}>Logs</button>
      </nav>
      <span className="rukh-fly-v2-console-state ml-auto rounded bg-code-surface px-2 py-0.5 font-mono text-[10px] text-code-muted">{latestExecution?.state ?? "Idle"}</span>
      {session && runningExecutionId && <button type="button" className="rukh-fly-v2-stop inline-flex min-h-[28px] items-center rounded-md border border-destructive-border bg-destructive-soft px-2.5 text-[11px] font-semibold text-destructive cursor-pointer" onClick={() => void stopRun()} disabled={Boolean(busy)}>{busy === "cancel" ? "Stopping…" : "Stop run"}</button>}
    </header>
    {bottomPanel === "terminal" ? <>
      <pre className="m-0 flex-1 overflow-auto p-3.5 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-code-text">{terminalOutput}</pre>
      {latestArtifact && <div className="rukh-fly-terminal-artifact flex items-center justify-between gap-2 border-t border-code-border bg-code-panel px-4 py-2 text-[11px] text-code-muted"><span>{latestArtifact.filename} · {latestArtifact.byte_size} bytes</span><button className={flyCodeBtnClass} type="button" onClick={() => void openArtifactPreview(latestArtifact.id)} disabled={Boolean(busy)}>{busy === "preview" ? "Opening…" : "Open isolated artifact preview"}</button></div>}
    </> : bottomPanel === "tests" ? null :
      <div className="rukh-fly-v2-log-list grid flex-1 content-start gap-2.5 overflow-y-auto p-3.5 text-[12px]">{executions.length ? executions.map(item => <article className="grid gap-1.5 rounded-lg border border-code-border bg-code-panel p-3" key={item.id}>
        <strong className="text-code-text">Run {item.sequence} · {item.state}</strong><small className="text-[11px] text-code-muted">{new Date(item.created_at).toLocaleString()} · {item.result.elapsed_ms ?? "—"} ms</small>
        <pre className="m-0 overflow-x-auto font-mono text-[11px] whitespace-pre-wrap text-code-text">{[item.result.stdout, item.result.stderr].filter(Boolean).join("\\n") || "No output."}</pre>
      </article>) : <p className="m-0 text-code-muted">No execution logs yet.</p>}</div>}
    <div className="min-h-0 flex-1 overflow-y-auto" hidden={bottomPanel !== "tests"}>{children}</div>
  </section>;
}
