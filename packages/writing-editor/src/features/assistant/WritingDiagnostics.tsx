export function WritingDiagnostics({
  debugMode, setDebugMode, apiBaseUrlDraft, setApiBaseUrlDraft, applyApiBaseUrl,
  resetApiBaseUrl, diagnostics, configurationSource, backendMode, backendHealthDiagnostic, llmStatus,
}: {
  debugMode: boolean;
  setDebugMode: (value: boolean) => void;
  apiBaseUrlDraft: string;
  setApiBaseUrlDraft: (value: string) => void;
  applyApiBaseUrl: () => void;
  resetApiBaseUrl: () => void;
  diagnostics: Record<string, unknown>;
  configurationSource: string;
  backendMode: string;
  backendHealthDiagnostic: string | null;
  llmStatus?: string | null;
}) {
  return (
    <>
      {debugMode ||
      (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env
        ?.DEV ? (
        <details className="developer-diagnostics border border-border rounded-[var(--rukh-radius-md)] p-3 grid gap-3">
          <summary className="cursor-pointer text-foreground text-[12px] font-semibold">Developer diagnostics</summary>
          <label className="grid gap-[7px] text-muted-foreground text-[12px] font-semibold mt-2">
            Backend URL override
            <input
              className="w-full border border-border rounded-[var(--rukh-radius-sm)] px-3 py-2.5 bg-card dark:bg-surface-raised text-foreground text-[12px] font-normal"
              value={apiBaseUrlDraft}
              onChange={(event) => setApiBaseUrlDraft(event.target.value)}
            />
          </label>
          <div className="row flex items-center gap-2.5 flex-wrap mt-2">
            <button
              type="button"
              className="button-secondary inline-flex items-center justify-center min-h-[36px] px-3 border border-border rounded-[8px] bg-card text-foreground text-[11px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
              onClick={applyApiBaseUrl}
            >
              Apply URL
            </button>
            <button
              type="button"
              className="button-secondary inline-flex items-center justify-center min-h-[36px] px-3 border border-border rounded-[8px] bg-card text-foreground text-[11px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
              onClick={resetApiBaseUrl}
            >
              Reset API URL override
            </button>
          </div>
          <pre className="max-h-[280px] overflow-auto bg-code-bg text-code-text p-3 rounded-[10px] text-[0.78rem] font-mono m-0 mt-2">
            {JSON.stringify(diagnostics, null, 2)}
          </pre>
        </details>
      ) : (
        <button
          type="button"
          className="text-button justify-self-start inline-flex items-center min-h-[34px] px-2 border-0 rounded-full bg-transparent text-primary text-[12px] font-bold cursor-pointer hover:underline"
          onClick={() => setDebugMode(true)}
        >
          Show developer diagnostics
        </button>
      )}
      <p className="quiet-note production-debug-line m-0 text-muted-foreground text-[11px] leading-[1.5]">
        API base URL: hidden in normal mode · API config source:{" "}
        {configurationSource} · backendMode: {backendMode} · last
        health error: {backendHealthDiagnostic ?? "none"} · last
        /api/check: {llmStatus ?? "not requested"}
      </p>

    </>
  );
}
