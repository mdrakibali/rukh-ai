import { Button } from "@rukh/design-system";
import { useMemo } from "react";
import type { GitHubRepositoryTree } from "@rukh/coworker-client";
import { cwInputClass } from "../../uiClasses";

export const MAX_IMPORT_FILES = 8;

export function FlyRepositoryFiles({
  tree,
  search,
  setSearch,
  selectedPaths,
  togglePath,
  importSelectedFiles,
  busy,
}: {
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
    return (tree?.files ?? [])
      .filter((file) => !query || file.path.toLowerCase().includes(query))
      .slice(0, 120);
  }, [tree, search]);

  return (
    <>
      <div className="rukh-fly-github-tree-meta flex items-center justify-between text-[11px] text-muted-foreground">
        <span>{tree.files.length} source files</span>
        <span className="font-mono">Commit {tree.commit_sha.slice(0, 9)}</span>
      </div>
      {tree.truncated && (
        <p className="rukh-fly-github-muted m-0 text-[11px] text-muted-foreground">
          The repository tree is truncated to the configured safe file limit.
        </p>
      )}
      <input
        className={cwInputClass}
        aria-label="Search repository files"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Filter source files…"
        disabled={Boolean(busy)}
      />
      <ul className="rukh-fly-github-file-list m-0 gap-1 p-1.5 grid max-h-[180px] list-none overflow-y-auto rounded-lg border border-border bg-surface-raised">
        {visibleFiles.map((file) => (
          <li key={file.path}>
            <label
              className="gap-2 rounded px-1.5 py-1 flex cursor-pointer items-center text-[11px] text-foreground hover:bg-muted"
              title={file.path}
            >
              <input
                type="checkbox"
                checked={selectedPaths.includes(file.path)}
                onChange={(event) =>
                  togglePath(file.path, event.target.checked)
                }
                disabled={
                  Boolean(busy) ||
                  (!selectedPaths.includes(file.path) &&
                    selectedPaths.length >= MAX_IMPORT_FILES)
                }
              />
              <span className="min-w-0 flex-1 truncate font-mono">
                {file.path}
              </span>
              <small className="shrink-0 text-[10px] text-muted-foreground">
                {Math.ceil(file.size / 1024)} KB
              </small>
            </label>
          </li>
        ))}
      </ul>
      <Button
        type="button"
        className="rukh-fly-github-primary px-3 font-semibold inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center rounded-lg border-0 bg-primary text-[11px] text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
        onClick={() => void importSelectedFiles()}
        disabled={Boolean(busy) || !selectedPaths.length}
      >
        {busy === "import"
          ? "Importing…"
          : "Add " + selectedPaths.length + " file(s) to Fly"}
      </Button>
      <p className="rukh-fly-github-muted m-0 leading-relaxed text-[11px] text-muted-foreground">
        Up to {MAX_IMPORT_FILES} selected text files are added to the Fly
        workspace. Rukh Files creates owner-private snapshots before the Agent
        receives them.
      </p>
    </>
  );
}
