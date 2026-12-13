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
        <details className="developer-diagnostics">
          <summary>Developer diagnostics</summary>
          <label>
            Backend URL override
            <input
              value={apiBaseUrlDraft}
              onChange={(event) => setApiBaseUrlDraft(event.target.value)}
            />
          </label>
          <div className="row">
            <button
              type="button"
              className="button-secondary"
              onClick={applyApiBaseUrl}
            >
              Apply URL
            </button>
            <button
              type="button"
              className="button-secondary"
              onClick={resetApiBaseUrl}
            >
              Reset API URL override
            </button>
          </div>
          <pre>
            {JSON.stringify(diagnostics, null, 2)}
          </pre>
        </details>
      ) : (
        <button
          type="button"
          className="text-button"
          onClick={() => setDebugMode(true)}
        >
          Show developer diagnostics
        </button>
      )}
      <p className="quiet-note production-debug-line">
        API base URL: hidden in normal mode · API config source:{" "}
        {configurationSource} · backendMode: {backendMode} · last
        health error: {backendHealthDiagnostic ?? "none"} · last
        /api/check: {llmStatus ?? "not requested"}
      </p>

    </>
  );
}
