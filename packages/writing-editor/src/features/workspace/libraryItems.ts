import type {
  Artifact,
  CoworkerTask,
  SourceDocument,
} from "@rukh/coworker-client";

export type ArtifactItem = { artifact: Artifact; task: CoworkerTask };
export type LibraryView = "documents" | "history" | "trash";
export type WritingLibraryItem =
  | {
      kind: "source";
      id: string;
      filename: string;
      createdAt?: string;
      preview: string;
      source: SourceDocument;
    }
  | {
      kind: "artifact";
      id: string;
      filename: string;
      createdAt?: string;
      preview: string;
      artifactItem: ArtifactItem;
    };

export function formatDocumentDate(value?: string): string {
  if (!value) return "Recently added";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently added";
  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDocumentSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export function isEditableSourceDocument(source: SourceDocument): boolean {
  return (
    (source.kind?.toLowerCase() === "txt" ||
      (!source.kind && source.filename.toLowerCase().endsWith(".txt"))) &&
    source.filename.toLowerCase().endsWith(".txt") &&
    source.byte_size <= 1024 * 1024
  );
}
