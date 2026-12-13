import { useState } from "react";
import { isTextArtifact, terminal, type CoworkerClient, type CoworkerTask, type EmailDraft } from "@rukh/coworker-client";
import DraftPreview, { draftTitle } from "../../DraftPreview";

export const taskStateLabels = { queued: "Queued", running: "In progress", cancelling: "Stopping", completed: "Ready", needs_input: "Details needed", failed: "Could not finish", cancelled: "Cancelled" };
export const taskErrorMessage = (error: unknown) => error instanceof Error ? error.message : "This action could not finish. Please try again.";

export function TaskResult({ task, client, revise, prepareEmail, prepareSocial }: { task: CoworkerTask; client: CoworkerClient; revise: () => void; prepareEmail?: (draft: EmailDraft) => void; prepareSocial?: (text: string) => void }) {
  const [downloadError, setDownloadError] = useState("");
  const [downloading, setDownloading] = useState("");
  const draft = task.draft;
  return <section className="cw-result" aria-label="Task result" data-task-id={task.id}>
    <div className="cw-result-heading"><div><span className="cw-eyebrow">Your work</span><h2 dir="auto" lang={draft?.output_language}>{draft ? draftTitle(draft) : "Your draft"}</h2></div><span className={`cw-status cw-status-${task.state}`}>{taskStateLabels[task.state]}</span></div>
    <p role="status" className={task.state === "failed" ? "cw-error" : "cw-task-message"}>{task.message}</p>
    {!terminal(task.state) && <ol className="cw-steps" aria-label="Task progress">
      {[["extract", "Read sources"], ...(task.skill_id === "research" ? [["research", "Search the web"]] : []), ["draft", "Prepare drafts"], ["export", "Create files"], ["complete", "Check downloads"]].map(([phase, label], index) =>
        <li key={phase} aria-current={task.phase === phase ? "step" : undefined}><span>{index + 1}</span>{label}</li>)}
    </ol>}
    {draft && <>
      {draft.missing_information.length > 0 && <aside className="cw-missing"><strong>A few details need your input</strong><ul>{draft.missing_information.map((item, index) => <li key={index} dir="auto">{item}</li>)}</ul><button type="button" className="cw-secondary" onClick={revise}>Add details & revise</button></aside>}
      <DraftPreview draft={draft} sources={task.sources} preview={task.preview} />
      {prepareEmail && "email" in draft && terminal(task.state) && <button className="cw-secondary" onClick={() => prepareEmail(draft.email)}>Prepare this email for sending</button>}
      {prepareSocial && draft.kind === "social" && terminal(task.state) && draft.posts.filter(post => post.platform === "linkedin").map((post, index) => <button key={"linkedin-" + index} className="cw-secondary" onClick={() => prepareSocial(post.text)}>Prepare this LinkedIn post for publishing</button>)}
      {task.research && <p className="cw-fineprint">Search: <bdi>{task.research.query}</bdi> · Date range: {task.research.time_range === "any" ? "Any time" : `Past ${task.research.time_range}`}. {task.research.skipped_results > 0 && `${task.research.skipped_results} results were excluded because usable evidence was unavailable, duplicated, or outside the date range.`}</p>}
      <p className="cw-fineprint">{task.skill_id === "research" ? "Review each finding against its evidence. Source dates are estimates of publication or update; retrieval today does not establish current accuracy." : "Review the facts and wording before using these drafts. Source references point to your provided material."}</p>
    </>}
    {task.artifacts.length > 0 && <div className="cw-downloads" aria-label="Downloads">{task.artifacts.map(artifact => <div className="cw-download-item" key={artifact.id}>
      <button type="button" className="cw-secondary" disabled={Boolean(downloading)} onClick={async () => {
        setDownloadError(""); setDownloading(artifact.id);
        try { await client.download(artifact); } catch (error) { setDownloadError(taskErrorMessage(error)); }
        finally { setDownloading(""); }
      }}><span aria-hidden="true">↓ </span>{downloading === artifact.id ? "Preparing…" : artifact.filename}</button>
      {isTextArtifact(artifact) && <a className="cw-secondary cw-open-editor-link" href={`/writing?artifact_id=${encodeURIComponent(artifact.id)}`}>Open in Writing Assistant</a>}
    </div>)}</div>}
    {downloadError && <p className="cw-error" role="alert">{downloadError}</p>}
    {terminal(task.state) && task.input && <button type="button" className="cw-text-button" onClick={revise}>Use these sources for a new draft</button>}
  </section>;
}
