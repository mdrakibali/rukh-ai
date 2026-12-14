import type { WorkspaceManifest } from "@rukh/coworker-client";

export function sourceLabel(
  source: Record<string, unknown>,
  manifest: WorkspaceManifest | null,
): string {
  const resourceId =
    typeof source.resource_id === "string" ? source.resource_id : "";
  const document = manifest?.documents.find(
    (item) => item.version_id === resourceId,
  );
  if (document) return document.name;
  const artifact = manifest?.artifacts.find(
    (item) => item.artifact_id === resourceId,
  );
  return artifact?.name ?? "Attached source";
}

export function chatSupportsSource(
  source: Record<string, unknown>,
  manifest: WorkspaceManifest | null,
): boolean {
  const id = typeof source.resource_id === "string" ? source.resource_id : "";
  const document = manifest?.documents.find(
    (item) => item.version_id === id && item.available,
  );
  const artifact = manifest?.artifacts.find(
    (item) => item.artifact_id === id && item.available,
  );
  const name = document?.name ?? artifact?.name;
  return Boolean(name && /\.(pdf|txt|docx|csv|xlsx|pptx)$/i.test(name));
}
