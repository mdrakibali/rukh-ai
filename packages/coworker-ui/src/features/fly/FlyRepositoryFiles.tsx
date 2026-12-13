import { useMemo } from "react";
import type { GitHubRepositoryTree } from "@rukh/coworker-client";

export const MAX_IMPORT_FILES = 8;

export function FlyRepositoryFiles({ tree, search, setSearch, selectedPaths, togglePath, importSelectedFiles, busy }: {
  tree: GitHubRepositoryTree;
  search: string;
  setSearch(value: string): void;
  selectedPaths: string[];
  togglePath(path: string, checked: boolean): void;
  importSelectedFiles(): Promise<void>;
  busy: string;
}) {
  const visibleFiles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (tree?.files ?? []).filter(file => !query || file.path.toLowerCase().includes(query)).slice(0, 120);
  }, [tree, search]);

  return <>
        <div className="rukh-fly-github-tree-meta"><span>{tree.files.length} source files</span><span>Commit {tree.commit_sha.slice(0, 9)}</span></div>
        {tree.truncated && <p className="rukh-fly-github-muted">The repository tree is truncated to the configured safe file limit.</p>}
        <input aria-label="Search repository files" value={search} onChange={event => setSearch(event.target.value)} placeholder="Filter source files…" disabled={Boolean(busy)} />
        <ul className="rukh-fly-github-file-list">
          {visibleFiles.map(file => <li key={file.path}>
            <label title={file.path}>
              <input type="checkbox" checked={selectedPaths.includes(file.path)} onChange={event => togglePath(file.path, event.target.checked)} disabled={Boolean(busy) || (!selectedPaths.includes(file.path) && selectedPaths.length >= MAX_IMPORT_FILES)} />
              <span>{file.path}</span><small>{Math.ceil(file.size / 1024)} KB</small>
            </label>
          </li>)}
        </ul>
        <button type="button" className="rukh-fly-github-primary" onClick={() => void importSelectedFiles()} disabled={Boolean(busy) || !selectedPaths.length}>
          {busy === "import" ? "Importing…" : "Add " + selectedPaths.length + " file(s) to Fly"}
        </button>
        <p className="rukh-fly-github-muted">Up to {MAX_IMPORT_FILES} selected text files are added to the Fly workspace. Rukh Files creates owner-private snapshots before the Agent receives them.</p>
  </>;
}
