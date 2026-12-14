import { Button } from "@rukh/design-system";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import { type SourceDocument } from "@rukh/coworker-client";
import NavigationIcon from "./WorkspaceNavigationIcon";
import {
  cwDesignedPageClass,
  cwErrorClass,
  cwNoticeClass,
  cwPageHeadingClass,
  cwPrimaryCompactClass,
  cwTextBtnClass,
} from "./uiClasses";

export default function FilesWorkspace({ client }: { client: CoworkerClient }) {
  const [files, setFiles] = useState<SourceDocument[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const uploadRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    client
      .documents(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) setFiles(value.documents);
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Files could not be loaded.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [client, revision]);
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await client.upload(file);
      setNotice(`Uploaded ${saved.filename}.`);
      setRevision((value) => value + 1);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      input.value = "";
      setBusy(false);
    }
  }
  async function remove(file: SourceDocument) {
    if (
      busy ||
      !window.confirm(
        `Delete ${file.filename}? This removes this source file from your workspace.`,
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const result = await client.deleteDocument(file.id);
      setNotice(result.message);
      setRevision((value) => value + 1);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "File could not be deleted.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className={cwDesignedPageClass} aria-label="Files">
      <header className={cwPageHeadingClass}>
        <div>
          <h1 className="m-0 mb-3 font-semibold text-[28px] tracking-[-0.5px] max-[900px]:text-[25px]">
            Your work, all together.
          </h1>
          <p className="m-0 max-w-[630px] text-[14px] leading-[1.7] whitespace-pre-wrap text-muted-foreground">
            Files you upload stay in your private workspace.
          </p>
        </div>
        <Button
          className={cwPrimaryCompactClass}
          disabled={busy}
          onClick={() => uploadRef.current?.click()}
        >
          {busy ? "Uploading…" : "+ Upload file"}
        </Button>
      </header>
      <input
        ref={uploadRef}
        className="sr-only"
        type="file"
        aria-label="Upload workspace file"
        accept=".txt,.docx,.pdf,.csv,.xlsx,.pptx"
        onChange={(event) => {
          void upload(event);
        }}
        disabled={busy}
      />
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
          <Button
            className={cwTextBtnClass}
            onClick={() => setRevision((value) => value + 1)}
          >
            Retry
          </Button>
        </p>
      )}
      {notice && (
        <p className={cwNoticeClass} role="status">
          {notice}
        </p>
      )}
      <label className="mb-6 gap-3 px-3.5 py-2.5 flex max-w-[360px] items-center rounded-[10px] border border-border bg-card [&_svg]:size-[18px] [&_svg]:text-muted-foreground">
        <NavigationIcon name="search" />
        <input
          className="min-w-0 p-0 w-full border-0 bg-transparent text-[14px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none max-[900px]:text-[16px]"
          type="search"
          placeholder="Search files"
          aria-label="Search files"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      {loading ? (
        <p role="status">Loading files…</p>
      ) : files.length === 0 ? (
        <p className="text-[13px] leading-[1.7] text-muted-foreground">
          Upload a file to keep your source material close to your work.
        </p>
      ) : (
        <ul className="my-5 p-0 list-none">
          {files
            .filter((item) =>
              item.filename
                .toLocaleLowerCase()
                .includes(search.toLocaleLowerCase()),
            )
            .map((item) => (
              <li
                className="gap-3.5 px-2 flex items-center border-b border-border py-[18px] text-[14px] [&_svg]:size-[22px] [&_svg]:shrink-0 [&_svg]:text-primary"
                key={item.id}
              >
                <NavigationIcon name="file-text" />
                <div>
                  <strong className="break-words">{item.filename}</strong>
                  <small className="mt-[5px] block text-[11px] text-muted-foreground">
                    {Math.ceil(item.byte_size / 1024)} KB · {item.state}
                  </small>
                </div>
                <Button
                  className={`${cwTextBtnClass} ml-auto shrink-0`}
                  disabled={busy}
                  onClick={() => {
                    void remove(item);
                  }}
                >
                  Delete
                </Button>
              </li>
            ))}
        </ul>
      )}
      <p className="mt-3.5 mb-0 text-[10px] leading-[1.65] text-muted-foreground">
        Choose files explicitly in a conversation. Uploading does not start
        Agent work.
      </p>
    </section>
  );
}
