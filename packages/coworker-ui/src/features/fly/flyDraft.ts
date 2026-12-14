export type FlyLanguage =
  | "python"
  | "javascript"
  | "typescript"
  | "html"
  | "css"
  | "json"
  | "markdown"
  | "text"
  | "sql"
  | "shell";
export type SavedSource = {
  documentId: string;
  versionId: string;
  sha256: string;
  filename: string;
};
export type RepositoryOrigin = {
  repository: string;
  path: string;
  branch: string;
  commitSha: string;
  repositorySha: string;
  sourceSha256?: string;
};
export type FlyFile = {
  id: string;
  name: string;
  path?: string;
  language: FlyLanguage;
  content: string;
  saved?: SavedSource;
  origin?: RepositoryOrigin;
};
export type FlyDraft = {
  files: FlyFile[];
  activeId: string;
  workspace?: {
    projectId: string;
    revision: number;
    sha256: string;
    files: Array<{ path: string; sha256: string }>;
  };
};
export const MAX_FILES = 12;
export const MAX_REPOSITORY_FILE_BYTES = 256 * 1024;
export const MAX_FILE_BYTES = 512 * 1024;
export const DEFAULT_FILE: FlyFile = {
  id: "fly-main",
  name: "main.py",
  language: "python",
  content:
    'def main():\n    print("Hello from Fly")\n\nif __name__ == "__main__":\n    main()\n',
};
export const languageOptions: Array<{ value: FlyLanguage; label: string }> = [
  { value: "python", label: "Python 3.11" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "json", label: "JSON" },
  { value: "markdown", label: "Markdown" },
  { value: "sql", label: "SQL" },
  { value: "shell", label: "Shell script (editing only)" },
  { value: "text", label: "Plain text" },
];
export const sourceExtensions =
  /\.(py|js|jsx|mjs|cjs|ts|tsx|html|htm|css|scss|json|md|markdown|txt|yaml|yml|toml|xml|sql|sh|bash|go|rs|java|kt|dart|swift|c|h|cpp|hpp|cs|php|rb|vue|svelte|astro|graphql)$/i;
export const storageKey = (accountId: string, projectId = "") =>
  "rukh-fly-workspace:v1:" +
  accountId +
  (projectId ? ":project:" + projectId : "");
export const encodedBytes = (value: string) =>
  new TextEncoder().encode(value).byteLength;
export function safeFilename(value: string) {
  const leaf = value.split(/[\\/]/).pop() ?? "untitled.txt";
  return (
    leaf
      .replace(/[^\w.-]/g, "-")
      .replace(/^\.+/, "")
      .slice(0, 96) || "untitled.txt"
  );
}
export function safeWorkspacePath(path: string) {
  return (
    path.length > 0 &&
    path.length <= 512 &&
    !/[\\\x00-\x1f\x7f]/.test(path) &&
    !path.startsWith("/") &&
    path
      .split("/")
      .every((part) => part.length > 0 && part !== "." && part !== "..")
  );
}
export const workspacePath = (file: FlyFile) =>
  file.path ?? file.origin?.path ?? file.name;
export function languageForFilename(name: string): FlyLanguage {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "py") return "python";
  if (["js", "jsx", "mjs", "cjs"].includes(ext)) return "javascript";
  if (["ts", "tsx"].includes(ext)) return "typescript";
  if (["html", "htm"].includes(ext)) return "html";
  if (["css", "scss"].includes(ext)) return "css";
  if (ext === "json") return "json";
  if (["md", "markdown"].includes(ext)) return "markdown";
  if (ext === "sql") return "sql";
  if (["sh", "bash"].includes(ext)) return "shell";
  return "text";
}
export function normalizeStoredDraft(value: unknown): FlyDraft {
  const fallback: FlyDraft = {
    files: [DEFAULT_FILE],
    activeId: DEFAULT_FILE.id,
  };
  if (!value || typeof value !== "object") return fallback;
  const parsed = value as {
    files?: unknown;
    activeId?: unknown;
    workspace?: FlyDraft["workspace"];
  };
  if (!Array.isArray(parsed.files)) return fallback;

  const files = parsed.files
    .filter((item: unknown): item is FlyFile => {
      if (!item || typeof item !== "object") return false;
      const file = item as Record<string, unknown>;
      return (
        typeof file.id === "string" &&
        typeof file.name === "string" &&
        typeof file.content === "string" &&
        encodedBytes(file.content) <= MAX_FILE_BYTES &&
        typeof file.language === "string" &&
        languageOptions.some((option) => option.value === file.language)
      );
    })
    .slice(0, MAX_FILES)
    .map((file: FlyFile) => {
      const savedValue: unknown = file.saved;
      const saved =
        savedValue &&
        typeof savedValue === "object" &&
        "documentId" in savedValue &&
        typeof savedValue.documentId === "string" &&
        "versionId" in savedValue &&
        typeof savedValue.versionId === "string" &&
        "sha256" in savedValue &&
        typeof savedValue.sha256 === "string" &&
        "filename" in savedValue &&
        typeof savedValue.filename === "string"
          ? (savedValue as SavedSource)
          : undefined;
      const originValue: unknown = file.origin;
      const originPath =
        originValue &&
        typeof originValue === "object" &&
        "path" in originValue &&
        typeof originValue.path === "string"
          ? originValue.path
          : "";
      const originRepository =
        originValue &&
        typeof originValue === "object" &&
        "repository" in originValue &&
        typeof originValue.repository === "string"
          ? originValue.repository
          : "";
      const originRepositoryParts = originRepository.split("/");
      const originParts = originPath.split("/");
      const origin =
        originValue &&
        typeof originValue === "object" &&
        originRepositoryParts.length === 2 &&
        originRepositoryParts.every((part) =>
          /^[A-Za-z0-9_.-]{1,100}$/.test(part),
        ) &&
        originPath.length > 0 &&
        originPath.length <= 512 &&
        !originPath.startsWith("/") &&
        !originPath.includes("\\") &&
        !originPath.includes("\x00") &&
        originParts.every(
          (part) => part.length > 0 && part !== "." && part !== "..",
        ) &&
        "branch" in originValue &&
        typeof originValue.branch === "string" &&
        originValue.branch.length > 0 &&
        originValue.branch.length <= 255 &&
        "commitSha" in originValue &&
        typeof originValue.commitSha === "string" &&
        /^[a-f0-9]{40}$/i.test(originValue.commitSha) &&
        "repositorySha" in originValue &&
        typeof originValue.repositorySha === "string" &&
        /^[a-f0-9]{40}$/i.test(originValue.repositorySha)
          ? (originValue as RepositoryOrigin)
          : undefined;
      return {
        ...file,
        name: safeFilename(file.name),
        path:
          typeof file.path === "string" && safeWorkspacePath(file.path)
            ? file.path
            : undefined,
        saved,
        origin,
      };
    });

  if (!files.length) return fallback;
  const activeId =
    typeof parsed.activeId === "string" &&
    files.some((file) => file.id === parsed.activeId)
      ? parsed.activeId
      : files[0].id;
  const candidate = parsed.workspace;
  const workspace =
    candidate &&
    typeof candidate.projectId === "string" &&
    /^[a-f0-9-]{36}$/i.test(candidate.projectId) &&
    Number.isSafeInteger(candidate.revision) &&
    candidate.revision > 0 &&
    typeof candidate.sha256 === "string" &&
    /^[a-f0-9]{64}$/.test(candidate.sha256) &&
    Array.isArray(candidate.files) &&
    candidate.files.length <= MAX_FILES &&
    candidate.files.every(
      (item) =>
        item &&
        typeof item.path === "string" &&
        safeWorkspacePath(item.path) &&
        typeof item.sha256 === "string" &&
        /^[a-f0-9]{64}$/.test(item.sha256),
    )
      ? candidate
      : undefined;
  return { files, activeId, workspace };
}

export function readDraft(accountId: string, projectId = ""): FlyDraft {
  const fallback: FlyDraft = {
    files: [DEFAULT_FILE],
    activeId: DEFAULT_FILE.id,
  };
  if (typeof window === "undefined") return fallback;
  try {
    return normalizeStoredDraft(
      JSON.parse(
        window.sessionStorage.getItem(storageKey(accountId, projectId)) ??
          "null",
      ),
    );
  } catch {
    return fallback;
  }
}
export async function sha256(value: string) {
  if (!globalThis.crypto?.subtle)
    throw new Error(
      "Secure source verification is unavailable in this browser.",
    );
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}
