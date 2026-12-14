import { useMemo, useRef, type KeyboardEvent } from "react";
import {
  MAX_FILE_BYTES,
  languageOptions,
  safeFilename,
  type FlyFile,
  type FlyLanguage,
} from "./flyDraft";
import { flyCodeBtnClass } from "../../uiClasses";
import { Button } from "@rukh/design-system";
const pythonKeywords = new Set(
  "and as assert async await break class continue def del elif else except False finally for from global if import in is lambda nonlocal not or pass raise return True try while with yield None".split(
    " ",
  ),
);
const scriptKeywords = new Set(
  "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while".split(
    " ",
  ),
);

/** Source is emitted only as React text children. Token classes are code-owned. */
export function highlightSource(source: string, language: FlyLanguage) {
  const keywords = language === "python" ? pythonKeywords : scriptKeywords;
  const pattern =
    /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b)/g;
  const result: Array<string | JSX.Element> = [];
  let offset = 0;
  for (const match of source.matchAll(pattern)) {
    const index = match.index ?? 0;
    const token = match[0];
    let tokenClass = "";
    if (
      token.startsWith("//") ||
      token.startsWith("#") ||
      token.startsWith("/*")
    )
      tokenClass = "fly-token-comment";
    else if (/^["']/.test(token)) tokenClass = "fly-token-string";
    else if (/^\d/.test(token)) tokenClass = "fly-token-number";
    else if (keywords.has(token)) tokenClass = "fly-token-keyword";
    else if (source[index + token.length] === "(")
      tokenClass = "fly-token-function";
    if (tokenClass) {
      if (offset < index) result.push(source.slice(offset, index));
      result.push(
        <span key={index} className={tokenClass}>
          {token}
        </span>,
      );
      offset = index + token.length;
    }
  }
  return [...result, source.slice(offset) + "\n"];
}

function htmlPreviewDocument(source: string) {
  const policy =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; connect-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'none'; font-src data:; form-action 'none'; base-uri 'none'; object-src 'none';\">";
  // The HTML parser creates the head for this fixed meta tag before it reaches source.
  return "<!doctype html>" + policy + source;
}

interface FlySourceEditorProps {
  active?: FlyFile;
  previewOpen: boolean;
  togglePreview(): void;
  busy: string;
  onContentChange(content: string): void;
  onLanguageChange(language: FlyLanguage): void;
  saveFile(): Promise<void>;
  runPython(): Promise<void>;
}

export function FlySourceEditor({
  active,
  previewOpen,
  togglePreview,
  busy,
  onContentChange,
  onLanguageChange,
  saveFile,
  runPython,
}: FlySourceEditorProps) {
  const lineGutter = useRef<HTMLPreElement>(null);
  const highlightLayer = useRef<HTMLPreElement>(null);
  const lineNumbers = useMemo(
    () =>
      Array.from(
        { length: Math.max(1, (active?.content ?? "").split("\n").length) },
        (_, index) => String(index + 1),
      ).join("\n"),
    [active?.content],
  );
  const highlightedSource = useMemo(
    () => highlightSource(active?.content ?? "", active?.language ?? "text"),
    [active?.content, active?.language],
  );
  const previewDocument = useMemo(
    () =>
      active?.language === "html" ? htmlPreviewDocument(active.content) : "",
    [active?.content, active?.language],
  );

  function downloadFile() {
    if (!active) return;
    const url = URL.createObjectURL(
      new Blob([active.content], { type: "text/plain;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = safeFilename(active.name);
    anchor.rel = "noreferrer";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function editorKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (!active) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      void saveFile();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      void runPython();
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      onContentChange(
        active.content.slice(0, start) + "    " + active.content.slice(end),
      );
      window.requestAnimationFrame(() =>
        target.setSelectionRange(start + 4, start + 4),
      );
    }
  }

  return (
    <>
      <div className="rukh-fly-v2-editor-header gap-2.5 px-4 py-2 flex flex-wrap items-center border-b border-code-border bg-code-panel text-[12px] text-code-text">
        <div className="rukh-fly-v2-file-tab gap-2 font-semibold mr-auto flex items-center font-mono text-[12px] text-code-text">
          <span className="size-2 rounded-full bg-code-accent" />
          {active?.name ?? "No file"}
          <small className="font-normal font-sans text-[11px] text-code-muted">
            {active?.saved?.sha256 ? "Saved snapshot" : "Local draft"}
          </small>
        </div>
        <label className="gap-1.5 flex items-center text-[11px] text-code-muted">
          Language
          <select
            className="px-2 py-1 rounded-md border border-code-border bg-code-bg text-[11px] text-code-text"
            aria-label="Language"
            value={active?.language ?? "text"}
            onChange={(event) =>
              onLanguageChange(event.target.value as FlyLanguage)
            }
            disabled={Boolean(busy)}
          >
            {languageOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <Button
          className={flyCodeBtnClass}
          type="button"
          onClick={downloadFile}
          disabled={!active}
        >
          Download
        </Button>
        {active?.language === "html" && (
          <Button
            className={flyCodeBtnClass}
            type="button"
            onClick={togglePreview}
          >
            {previewOpen ? "Hide preview" : "Preview"}
          </Button>
        )}
      </div>
      <div className="rukh-fly-code-shell rukh-fly-v2-code-shell">
        <pre
          ref={lineGutter}
          className="rukh-fly-line-numbers"
          aria-hidden="true"
        >
          {lineNumbers}
        </pre>
        <div className="rukh-fly-code-layer">
          <pre
            ref={highlightLayer}
            className="rukh-fly-code-highlight"
            aria-hidden="true"
          >
            {highlightedSource}
          </pre>
          <textarea
            aria-label="Code editor"
            dir="ltr"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={MAX_FILE_BYTES}
            value={active?.content ?? ""}
            disabled={Boolean(busy)}
            onChange={(event) => onContentChange(event.target.value)}
            onKeyDown={editorKeyDown}
            onScroll={(event) => {
              if (lineGutter.current)
                lineGutter.current.scrollTop = event.currentTarget.scrollTop;
              if (highlightLayer.current) {
                highlightLayer.current.scrollTop =
                  event.currentTarget.scrollTop;
                highlightLayer.current.scrollLeft =
                  event.currentTarget.scrollLeft;
              }
            }}
          />
        </div>
      </div>
      {previewOpen && active?.language === "html" && (
        <section
          className="rukh-fly-preview gap-2 p-3 [&_iframe]:bg-white grid border-t border-code-border bg-card text-foreground [&_iframe]:block [&_iframe]:h-[240px] [&_iframe]:w-full [&_iframe]:rounded-lg [&_iframe]:border [&_iframe]:border-border"
          aria-label="HTML preview"
        >
          <header className="gap-2 flex items-center justify-between text-[12px]">
            <strong>Isolated HTML preview</strong>
            <span className="text-[11px] text-muted-foreground">
              Scripts, remote assets and form submission are disabled.
            </span>
          </header>
          <iframe
            title="Fly HTML preview"
            sandbox=""
            referrerPolicy="no-referrer"
            srcDoc={previewDocument}
          />
        </section>
      )}
    </>
  );
}
