import { Button, Input } from "@rukh/design-system";
export function WritingDiagnostics({
  debugMode,
  setDebugMode,
  apiBaseUrlDraft,
  setApiBaseUrlDraft,
  applyApiBaseUrl,
  resetApiBaseUrl,
  diagnostics,
  configurationSource,
  backendMode,
  backendHealthDiagnostic,
  llmStatus,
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
      (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV ? (
        <details className="developer-diagnostics p-3 gap-3 grid rounded-[var(--rukh-radius-md)] border border-border">
          <summary className="font-semibold cursor-pointer text-[12px] text-foreground">
            Developer diagnostics
          </summary>
          <label
            className="font-semibold mt-2 grid gap-[7px] text-[12px] text-muted-foreground"
            htmlFor="writing-diagnostics-api-base"
          >
            Backend URL override
            <Input
              id="writing-diagnostics-api-base"
              className="px-3 py-2.5 font-normal w-full rounded-[var(--rukh-radius-sm)] border border-border bg-card text-[12px] text-foreground dark:bg-surface-raised"
              value={apiBaseUrlDraft}
              onChange={(event) => setApiBaseUrlDraft(event.target.value)}
            />
          </label>
          <div className="row gap-2.5 mt-2 flex flex-wrap items-center">
            <Button
              type="button"
              className="button-secondary px-3 font-bold inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card text-[11px] text-foreground hover:border-border-strong hover:bg-muted"
              onClick={applyApiBaseUrl}
            >
              Apply URL
            </Button>
            <Button
              type="button"
              className="button-secondary px-3 font-bold inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-border bg-card text-[11px] text-foreground hover:border-border-strong hover:bg-muted"
              onClick={resetApiBaseUrl}
            >
              Reset API URL override
            </Button>
          </div>
          <pre className="p-3 m-0 mt-2 max-h-[280px] overflow-auto rounded-[10px] bg-code-bg font-mono text-[0.78rem] text-code-text">
            {JSON.stringify(diagnostics, null, 2)}
          </pre>
        </details>
      ) : (
        <Button
          type="button"
          className="text-button px-2 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-self-start rounded-full border-0 bg-transparent text-[12px] text-primary hover:underline"
          onClick={() => setDebugMode(true)}
        >
          Show developer diagnostics
        </Button>
      )}
      <p className="quiet-note production-debug-line m-0 text-[11px] leading-[1.5] text-muted-foreground">
        API base URL: hidden in normal mode · API config source:{" "}
        {configurationSource} · backendMode: {backendMode} · last health error:{" "}
        {backendHealthDiagnostic ?? "none"} · last /api/check:{" "}
        {llmStatus ?? "not requested"}
      </p>
    </>
  );
}
