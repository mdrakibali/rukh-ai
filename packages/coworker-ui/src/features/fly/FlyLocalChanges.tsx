import { Button } from "@rukh/design-system";
import { buildLineDiff } from "./buildLineDiff";
import type { FlyFile } from "./flyDraft";
import { flyCodeBtnClass } from "../../uiClasses";

export function FlyLocalChanges({
  changedFiles,
  savedSnapshots,
  onOpen,
}: {
  changedFiles: FlyFile[];
  savedSnapshots: Record<string, string>;
  onOpen(id: string): void;
}) {
  return (
    <section
      className="rukh-fly-v2-changes gap-3 p-4 grid flex-1 content-start overflow-y-auto text-code-text"
      aria-label="Changed files"
    >
      <div className="rukh-fly-v2-change-summary gap-1 p-3.5 grid rounded-xl border border-code-border bg-code-panel text-[12px]">
        <strong>{changedFiles.length} local file(s) with changes</strong>
        <p className="m-0 text-code-muted">
          These comparisons use snapshots saved in this browser tab. They are
          not Git or repository diffs.
        </p>
      </div>
      {changedFiles.length === 0 ? (
        <div className="rukh-fly-v2-no-changes gap-1 p-5 grid rounded-xl border border-code-border bg-code-panel text-[12px]">
          <strong>No local changes</strong>
          <p className="m-0 text-code-muted">
            Save a source snapshot, then edit a file to review its local diff
            here.
          </p>
        </div>
      ) : (
        changedFiles.map((file) => {
          const baseline = savedSnapshots[file.id];
          const diff =
            baseline === undefined
              ? null
              : buildLineDiff(baseline, file.content);
          const additions =
            diff?.filter((line) => line.kind === "add").length ?? 0;
          const removals =
            diff?.filter((line) => line.kind === "remove").length ?? 0;
          return (
            <article
              className="rukh-fly-v2-change-file gap-2.5 p-3.5 grid rounded-xl border border-code-border bg-code-panel text-[12px]"
              key={file.id}
            >
              <header className="gap-2 flex items-center justify-between">
                <div className="gap-0.5 grid">
                  <strong>{file.name}</strong>
                  <small className="text-[11px] text-code-muted">
                    {baseline === undefined
                      ? "Unsaved local draft · baseline unavailable"
                      : additions + " additions · " + removals + " deletions"}
                  </small>
                </div>
                <Button
                  className={flyCodeBtnClass}
                  type="button"
                  onClick={() => onOpen(file.id)}
                >
                  Open
                </Button>
              </header>
              {baseline === undefined ? (
                <p className="m-0 text-code-muted">
                  Save this file once to establish a local comparison baseline.
                  No repository history is being read.
                </p>
              ) : diff === null ? (
                <p className="m-0 text-code-muted">
                  This file exceeds the 300-line local diff limit. The source
                  remains editable and downloadable.
                </p>
              ) : diff.length === 0 ? (
                <p className="m-0 text-code-muted">
                  No differences from the last saved snapshot.
                </p>
              ) : (
                <pre className="rukh-fly-v2-diff m-0 p-2.5 leading-relaxed overflow-x-auto rounded-lg border border-code-border bg-code-bg font-mono text-[11px]">
                  {diff.map((line, index) => (
                    <span
                      key={index}
                      className={`px-1.5 block ${line.kind === "add" ? "is-add bg-success-soft/20 text-code-accent" : "is-remove bg-destructive-soft/20 text-destructive"}`}
                    >
                      <b className="mr-2 select-none">
                        {line.kind === "add" ? "+" : "−"}
                      </b>
                      {line.text || " "}
                    </span>
                  ))}
                </pre>
              )}
            </article>
          );
        })
      )}
    </section>
  );
}
