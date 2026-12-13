import { buildLineDiff } from "./buildLineDiff";
import type { FlyFile } from "./flyDraft";

export function FlyLocalChanges({ changedFiles, savedSnapshots, onOpen }: {
  changedFiles: FlyFile[];
  savedSnapshots: Record<string, string>;
  onOpen(id: string): void;
}) {
  return <section className="rukh-fly-v2-changes" aria-label="Changed files">
          <div className="rukh-fly-v2-change-summary">
            <strong>{changedFiles.length} local file(s) with changes</strong>
            <p>These comparisons use snapshots saved in this browser tab. They are not Git or repository diffs.</p>
          </div>
          {changedFiles.length === 0 ? <div className="rukh-fly-v2-no-changes"><strong>No local changes</strong><p>Save a source snapshot, then edit a file to review its local diff here.</p></div> :
            changedFiles.map(file => {
              const baseline = savedSnapshots[file.id];
              const diff = baseline === undefined ? null : buildLineDiff(baseline, file.content);
              const additions = diff?.filter(line => line.kind === "add").length ?? 0;
              const removals = diff?.filter(line => line.kind === "remove").length ?? 0;
              return <article className="rukh-fly-v2-change-file" key={file.id}>
                <header><div><strong>{file.name}</strong><small>{baseline === undefined ? "Unsaved local draft · baseline unavailable" : additions + " additions · " + removals + " deletions"}</small></div>
                  <button type="button" onClick={() => onOpen(file.id)}>Open</button>
                </header>
                {baseline === undefined ? <p>Save this file once to establish a local comparison baseline. No repository history is being read.</p> :
                  diff === null ? <p>This file exceeds the 300-line local diff limit. The source remains editable and downloadable.</p> :
                    diff.length === 0 ? <p>No differences from the last saved snapshot.</p> :
                      <pre className="rukh-fly-v2-diff">{diff.map((line, index) => <span key={index} className={"is-" + line.kind}><b>{line.kind === "add" ? "+" : "−"}</b>{line.text || " "}</span>)}</pre>}
              </article>;
            })}
  </section>;
}
