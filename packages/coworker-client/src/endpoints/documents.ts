import {
  transportKey,
  WorkspaceError,
  type EndpointContext,
} from "../transport";
import { identifier } from "../validation";
import type { Artifact, ArtifactDetail, SourceDocument } from "../work-types";

const TEXT_ARTIFACT_TYPES = new Set(["text/plain", "text/markdown"]);
const MAX_TEXT_ARTIFACT_BYTES = 1024 * 1024;
const MAX_SOURCE_DOCUMENT_BYTES = 8 * 1024 * 1024;

/** Only plain-text and Markdown files are opened in the editor. */
export function isTextArtifact(
  artifact: Pick<Artifact, "filename" | "content_type">,
): boolean {
  const mime = artifact.content_type.split(";")[0]?.trim().toLowerCase();
  const extension = artifact.filename.toLowerCase().split(".").pop() ?? "";
  return (
    TEXT_ARTIFACT_TYPES.has(mime ?? "") &&
    ["txt", "md", "markdown"].includes(extension)
  );
}

export const documentsEndpoints = {
  documents(signal?: AbortSignal) {
    return this[transportKey].json<{ documents: SourceDocument[] }>(
      "/api/v1/documents",
      { signal },
    );
  },

  deleteDocument(id: string) {
    return this[transportKey].json<{ message: string }>(
      `/api/v1/documents/${identifier(id)}`,
      { method: "DELETE" },
    );
  },

  document(id: string, signal?: AbortSignal) {
    return this[transportKey].json<SourceDocument>(
      `/api/v1/documents/${identifier(id)}`,
      { signal },
    );
  },

  artifact(id: string, signal?: AbortSignal) {
    return this[transportKey].json<ArtifactDetail>(
      `/api/v1/artifacts/${identifier(id)}`,
      { signal },
    );
  },

  async upload(file: File, idempotencyKey?: string): Promise<SourceDocument> {
    if (
      !/\.(txt|docx|pdf|csv|xlsx|pptx)$/i.test(file.name) ||
      file.size < 0 ||
      (file.size === 0 && !/\.txt$/i.test(file.name)) ||
      file.size > 8 * 1024 * 1024
    ) {
      throw new WorkspaceError(
        "Choose a TXT, DOCX, PDF, CSV, XLSX, or PPTX file up to 8 MB.",
      );
    }
    const digest = await crypto.subtle.digest(
      "SHA-256",
      await file.arrayBuffer(),
    );
    const sha256 = Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    if (
      idempotencyKey !== undefined &&
      !/^[A-Za-z0-9_.:-]{8,128}$/.test(idempotencyKey)
    ) {
      throw new WorkspaceError("The upload request key is invalid.");
    }
    const document = await this[transportKey].json<SourceDocument>(
      "/api/v1/documents",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
        },
        body: JSON.stringify({
          filename: file.name,
          byte_size: file.size,
          sha256,
        }),
      },
    );
    return (
      await this[transportKey].response(
        `/api/v1/documents/${identifier(document.id)}/content`,
        { method: "PUT", body: file },
        40000,
      )
    ).json();
  },

  /**
   * Read a bounded plain-text source document through the owner-authenticated
   * content route. The server rechecks ownership and object integrity; the
   * browser independently verifies the returned bytes before decoding UTF-8.
   */
  async readTextDocument(
    source: SourceDocument,
    signal?: AbortSignal,
  ): Promise<string> {
    if (
      (source.kind && source.kind !== "txt") ||
      !source.filename.toLowerCase().endsWith(".txt")
    ) {
      throw new WorkspaceError(
        "Only plain-text TXT files can be opened in the editor.",
      );
    }
    if (
      !Number.isSafeInteger(source.byte_size) ||
      source.byte_size < 0 ||
      source.byte_size > MAX_TEXT_ARTIFACT_BYTES
    ) {
      throw new WorkspaceError(
        "This text file is too large to preview. Download it instead.",
      );
    }
    if (!source.sha256 || !/^[a-f0-9]{64}$/i.test(source.sha256)) {
      throw new WorkspaceError(
        "This file is missing a valid integrity checksum.",
      );
    }
    const id = identifier(source.id);
    const response = await this[transportKey].response(
      `/api/v1/documents/${id}/content`,
      { signal },
    );
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength !== source.byte_size) {
      throw new WorkspaceError(
        "The downloaded file size does not match its saved metadata.",
      );
    }
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const actual = Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    if (actual !== source.sha256.toLowerCase()) {
      throw new WorkspaceError(
        "The downloaded file failed its integrity check. Upload it again.",
      );
    }
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      throw new WorkspaceError(
        "This TXT file is not valid UTF-8 text and cannot be opened safely.",
      );
    }
  },

  /** Download a source document through the same-origin owner-authenticated route. */
  async downloadSourceDocument(
    source: SourceDocument,
    signal?: AbortSignal,
  ): Promise<void> {
    const emptyText =
      source.filename.toLowerCase().endsWith(".txt") &&
      (!source.kind || source.kind === "txt");
    if (
      !Number.isSafeInteger(source.byte_size) ||
      source.byte_size < 0 ||
      (source.byte_size === 0 && !emptyText) ||
      source.byte_size > MAX_SOURCE_DOCUMENT_BYTES
    ) {
      throw new WorkspaceError(
        "This source file exceeds the 8 MB download limit.",
      );
    }
    if (source.sha256 && !/^[a-f0-9]{64}$/i.test(source.sha256)) {
      throw new WorkspaceError(
        "This file is missing a valid integrity checksum.",
      );
    }
    const id = identifier(source.id);
    const response = await this[transportKey].response(
      `/api/v1/documents/${id}/content`,
      { signal },
    );
    const blob = await response.blob();
    signal?.throwIfAborted();
    if (blob.size !== source.byte_size) {
      throw new WorkspaceError(
        "The downloaded file size does not match its saved metadata.",
      );
    }
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = source.filename;
    anchor.rel = "noreferrer";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(href), 10000);
  },

  async download(artifact: Artifact, signal?: AbortSignal) {
    const id = identifier(artifact.id);
    const value = await this[transportKey].json<{
      url: string | null;
      content_path: string | null;
    }>(`/api/v1/artifacts/${id}/download`, { signal });
    signal?.throwIfAborted();
    let href: string;
    let revoke = false;
    if (value.url) {
      const url = new URL(value.url);
      if (url.protocol !== "https:" || url.username || url.password)
        throw new WorkspaceError("The download link is invalid.");
      href = url.href;
    } else {
      const expected = `/api/v1/artifacts/${id}/content`;
      if (value.content_path !== expected)
        throw new WorkspaceError("The download link is invalid.");
      const blob = await (
        await this[transportKey].response(expected, { signal })
      ).blob();
      signal?.throwIfAborted();
      href = URL.createObjectURL(blob);
      revoke = true;
    }
    // Never attach the account token to an object-storage URL.
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = artifact.filename;
    anchor.rel = "noreferrer";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    if (revoke) setTimeout(() => URL.revokeObjectURL(href), 10000);
  },

  /**
   * Read a bounded text artifact through the authenticated owner-scoped API.
   * Signed object-storage URLs are deliberately ignored: the content route
   * rechecks ownership and integrity without exposing a bearer token off-origin.
   */
  async readTextArtifact(
    artifact: Artifact,
    signal?: AbortSignal,
  ): Promise<string> {
    if (!isTextArtifact(artifact))
      throw new WorkspaceError(
        "Only plain-text and Markdown files can be opened in the editor.",
      );
    if (
      !Number.isSafeInteger(artifact.byte_size) ||
      artifact.byte_size < 0 ||
      artifact.byte_size > MAX_TEXT_ARTIFACT_BYTES
    ) {
      throw new WorkspaceError(
        "This text file is too large to preview. Download it instead.",
      );
    }
    if (!/^[a-f0-9]{64}$/i.test(artifact.sha256))
      throw new WorkspaceError(
        "This file is missing a valid integrity checksum.",
      );
    const id = identifier(artifact.id);
    const expected = `/api/v1/artifacts/${id}/content`;
    const metadata = await this[transportKey].json<{
      url: string | null;
      content_path: string | null;
    }>(`/api/v1/artifacts/${id}/download`, { signal });
    if (metadata.content_path !== null && metadata.content_path !== expected) {
      throw new WorkspaceError(
        "The artifact content route did not match this file.",
      );
    }
    if (metadata.url === null && metadata.content_path !== expected) {
      throw new WorkspaceError(
        "The owner-authenticated content route is unavailable for this file.",
      );
    }
    if (
      metadata.url !== null &&
      (typeof metadata.url !== "string" || !metadata.url)
    ) {
      throw new WorkspaceError("The artifact download metadata is invalid.");
    }

    const response = await this[transportKey].response(
      expected,
      { signal },
      25000,
    );
    const expectedMime = artifact.content_type
      .split(";")[0]
      ?.trim()
      .toLowerCase();
    const responseMime = response.headers
      .get("content-type")
      ?.split(";")[0]
      ?.trim()
      .toLowerCase();
    if (
      !expectedMime ||
      !TEXT_ARTIFACT_TYPES.has(expectedMime) ||
      responseMime !== expectedMime
    ) {
      throw new WorkspaceError(
        "The server returned a different file type. Download it instead.",
      );
    }
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (
      bytes.byteLength !== artifact.byte_size ||
      bytes.byteLength > MAX_TEXT_ARTIFACT_BYTES
    ) {
      throw new WorkspaceError(
        "The text file size did not match its saved metadata.",
      );
    }
    if (!globalThis.crypto?.subtle)
      throw new WorkspaceError(
        "This browser cannot verify the file. Download it instead.",
      );
    const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
    const actualSha256 = Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    if (actualSha256 !== artifact.sha256.toLowerCase()) {
      throw new WorkspaceError(
        "This file failed its integrity check. Download it again.",
      );
    }
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      throw new WorkspaceError(
        "This file is not valid UTF-8 text and cannot be previewed.",
      );
    }
  },
} satisfies ThisType<EndpointContext>;
