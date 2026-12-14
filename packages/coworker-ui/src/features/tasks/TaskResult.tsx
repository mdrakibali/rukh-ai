import { Button } from "@rukh/design-system";
import { useState } from "react";
import {
  isTextArtifact,
  terminal,
  type CoworkerClient,
  type CoworkerTask,
  type EmailDraft,
} from "@rukh/coworker-client";
import DraftPreview, { draftTitle } from "../../DraftPreview";
import {
  cwCardClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFineprintClass,
  cwSecondaryBtnClass,
  cwStatusClass,
  cwTextBtnClass,
} from "../../uiClasses";

export const taskStateLabels = {
  queued: "Queued",
  running: "In progress",
  cancelling: "Stopping",
  completed: "Ready",
  needs_input: "Details needed",
  failed: "Could not finish",
  cancelled: "Cancelled",
};
export const taskErrorMessage = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "This action could not finish. Please try again.";

export function TaskResult({
  task,
  client,
  revise,
  prepareEmail,
  prepareSocial,
}: {
  task: CoworkerTask;
  client: CoworkerClient;
  revise: () => void;
  prepareEmail?: (draft: EmailDraft) => void;
  prepareSocial?: (text: string) => void;
}) {
  const [downloadError, setDownloadError] = useState("");
  const [downloading, setDownloading] = useState("");
  const draft = task.draft;
  return (
    <section
      className={`${cwCardClass} cw-result`}
      aria-label="Task result"
      data-task-id={task.id}
    >
      <div className="gap-3.5 flex items-start justify-between">
        <div>
          <span className={cwEyebrowClass}>Your work</span>
          <h2
            className="my-2.5 mb-3 font-semibold tracking-normal text-[21px] break-words"
            dir="auto"
            lang={draft?.output_language}
          >
            {draft ? draftTitle(draft) : "Your draft"}
          </h2>
        </div>
        <span className={cwStatusClass(task.state)}>
          {taskStateLabels[task.state]}
        </span>
      </div>
      <p
        role="status"
        className={
          task.state === "failed"
            ? cwErrorClass
            : "m-0 mb-[22px] text-[12px] leading-[1.7] text-muted-foreground"
        }
      >
        {task.message}
      </p>
      {!terminal(task.state) && (
        <ol
          className="my-7 gap-y-3.5 p-0 grid list-none grid-cols-2 gap-x-[9px]"
          aria-label="Task progress"
        >
          {[
            ["extract", "Read sources"],
            ...(task.skill_id === "research"
              ? [["research", "Search the web"]]
              : []),
            ["draft", "Prepare drafts"],
            ["export", "Create files"],
            ["complete", "Check downloads"],
          ].map(([phase, label], index) => (
            <li
              className={`gap-2 flex items-center text-[11px] ${task.phase === phase ? "text-primary [&>span]:border-primary [&>span]:bg-primary [&>span]:text-primary-foreground" : "text-subtle [&>span]:border-border"}`}
              key={phase}
              aria-current={task.phase === phase ? "step" : undefined}
            >
              <span className="py-1 rounded-full border px-[7px] text-[9px]">
                {index + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
      )}
      {draft && (
        <>
          {draft.missing_information.length > 0 && (
            <aside className="my-5 p-4 rounded-lg border border-warning-border bg-warning-soft text-[12px] leading-[1.8] text-warning">
              <strong>A few details need your input</strong>
              <ul className="pl-[18px]">
                {draft.missing_information.map((item, index) => (
                  <li key={index} dir="auto">
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                type="button"
                className={cwSecondaryBtnClass}
                onClick={revise}
              >
                Add details & revise
              </Button>
            </aside>
          )}
          <DraftPreview
            draft={draft}
            sources={task.sources}
            preview={task.preview}
          />
          {prepareEmail && "email" in draft && terminal(task.state) && (
            <Button
              className={cwSecondaryBtnClass}
              onClick={() => prepareEmail(draft.email)}
            >
              Prepare this email for sending
            </Button>
          )}
          {prepareSocial &&
            draft.kind === "social" &&
            terminal(task.state) &&
            draft.posts
              .filter((post) => post.platform === "linkedin")
              .map((post, index) => (
                <Button
                  key={"linkedin-" + index}
                  className={cwSecondaryBtnClass}
                  onClick={() => prepareSocial(post.text)}
                >
                  Prepare this LinkedIn post for publishing
                </Button>
              ))}
          {task.research && (
            <p className={cwFineprintClass}>
              Search: <bdi>{task.research.query}</bdi> · Date range:{" "}
              {task.research.time_range === "any"
                ? "Any time"
                : `Past ${task.research.time_range}`}
              .{" "}
              {task.research.skipped_results > 0 &&
                `${task.research.skipped_results} results were excluded because usable evidence was unavailable, duplicated, or outside the date range.`}
            </p>
          )}
          <p className={cwFineprintClass}>
            {task.skill_id === "research"
              ? "Review each finding against its evidence. Source dates are estimates of publication or update; retrieval today does not establish current accuracy."
              : "Review the facts and wording before using these drafts. Source references point to your provided material."}
          </p>
        </>
      )}
      {task.artifacts.length > 0 && (
        <div className="my-6 mb-3 gap-2 flex flex-wrap" aria-label="Downloads">
          {task.artifacts.map((artifact) => (
            <div
              className="min-w-0 gap-2 flex flex-wrap items-center"
              key={artifact.id}
            >
              <Button
                type="button"
                className={cwSecondaryBtnClass}
                disabled={Boolean(downloading)}
                onClick={async () => {
                  setDownloadError("");
                  setDownloading(artifact.id);
                  try {
                    await client.download(artifact);
                  } catch (error) {
                    setDownloadError(taskErrorMessage(error));
                  } finally {
                    setDownloading("");
                  }
                }}
              >
                <span aria-hidden="true">↓ </span>
                {downloading === artifact.id ? "Preparing…" : artifact.filename}
              </Button>
              {isTextArtifact(artifact) && (
                <a
                  className={cwSecondaryBtnClass}
                  href={`/writing?artifact_id=${encodeURIComponent(artifact.id)}`}
                >
                  Open in Writing Assistant
                </a>
              )}
            </div>
          ))}
        </div>
      )}
      {downloadError && (
        <p className={cwErrorClass} role="alert">
          {downloadError}
        </p>
      )}
      {terminal(task.state) && task.input && (
        <Button type="button" className={cwTextBtnClass} onClick={revise}>
          Use these sources for a new draft
        </Button>
      )}
    </section>
  );
}
