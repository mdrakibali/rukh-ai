import { useState } from "react";
import type {
  CoworkerDraft,
  CoworkerTask,
  EmailDraft,
} from "@rukh/coworker-client";
import { sourceLink } from "@rukh/coworker-client";
import { cwEyebrowClass, cwFineprintClass, cwTextBtnClass } from "./uiClasses";
import { Button } from "@rukh/design-system";
export function draftTitle(draft: CoworkerDraft): string {
  if ("report" in draft) return draft.report.title;
  if (draft.kind === "email") return draft.email.subject;
  if (draft.kind === "document") return draft.document.title;
  return draft.title;
}

function CopyButton({
  text,
  label = "Copy text",
}: {
  text: string;
  label?: string;
}) {
  const [message, setMessage] = useState("");
  return (
    <div className="my-4 gap-3 flex flex-wrap items-center">
      <Button
        type="button"
        className={cwTextBtnClass}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setMessage("Copied.");
          } catch {
            setMessage("Copy is unavailable here. Select the text to copy it.");
          }
        }}
      >
        {label}
      </Button>
      {message && (
        <span
          className="text-[11px] leading-[1.6] text-muted-foreground"
          role="status"
        >
          {message}
        </span>
      )}
    </div>
  );
}

export default function DraftPreview({
  draft,
  sources,
  preview,
}: {
  draft: CoworkerDraft;
  sources: CoworkerTask["sources"];
  preview?: CoworkerTask["preview"];
}) {
  const language = { dir: "auto", lang: draft.output_language } as const;
  const paperClass =
    "cw-paper mb-5 rounded-[5px] border border-border p-[23px] shadow-sm max-[900px]:p-[17px] [&_h3]:m-0 [&_h3]:mb-[18px] [&_h3]:text-[21px] [&_h3]:font-semibold [&_h3]:leading-[1.5] [&_h4]:mt-[22px] [&_h4]:mb-2.5 [&_h4]:text-[14px] [&_p]:text-[14px] [&_p]:text-muted-foreground [&_p]:leading-[1.9] [&_p]:whitespace-pre-wrap [&_p]:break-words [&_li]:text-[14px] [&_li]:text-muted-foreground [&_li]:leading-[1.9] [&_li]:break-words [&_ul]:pl-[22px]";
  const tabsClass =
    "[&_details]:border-t [&_details]:border-border [&_summary]:cursor-pointer [&_summary]:py-[18px] [&_summary]:text-[12px] [&_summary]:font-semibold [&_summary]:text-muted-foreground";
  const emailClass =
    "cw-email pb-5 pt-0.5 [&_h3]:m-0 [&_h3]:mb-[15px] [&_h3]:break-words [&_h3]:text-[14px] [&_h3]:font-semibold [&_p]:text-[14px] [&_p]:leading-[1.9] [&_p]:text-muted-foreground [&_p]:whitespace-pre-wrap [&_p]:break-words";
  const references = (ids: string[]) => (
    <p className="text-[11px] leading-[1.7] break-words text-muted-foreground">
      {ids
        .map((id) => sources.find((source) => source.id === id)?.label ?? id)
        .join(" · ")}
    </p>
  );
  const email = (value: EmailDraft) => (
    <>
      <article className={emailClass} {...language}>
        <h3>{value.subject}</h3>
        <p>{value.body}</p>
      </article>
      <CopyButton
        text={value.subject + "\n\n" + value.body}
        label="Copy email"
      />
    </>
  );
  if (draft.kind === "research") {
    const cited = [
      ...new Set(
        draft.findings.flatMap((finding) =>
          finding.citations.map((citation) => citation.source_id),
        ),
      ),
    ];
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Research report</summary>
          <article className={paperClass} {...language}>
            <h3>{draft.title}</h3>
            {draft.findings.map((finding, index) => (
              <section key={index}>
                <h4>{finding.heading}</h4>
                <p>{finding.text}</p>
                <details className="cw-evidence my-3 pl-3.5 [&_blockquote]:my-3 mb-[22px] border-l-2 border-border-strong [&_blockquote]:text-muted-foreground [&_cite]:text-[12px] [&_cite]:not-italic [&_summary]:cursor-pointer [&_summary]:text-[13px] [&_summary]:text-primary">
                  <summary>
                    {draft.labels.evidence} ·{" "}
                    {finding.citations
                      .map(
                        (citation) =>
                          `[${cited.indexOf(citation.source_id) + 1}]`,
                      )
                      .join(" ")}
                  </summary>
                  {finding.citations.map((citation, i) => (
                    <blockquote key={i} dir="auto">
                      <p>{citation.quote}</p>
                      <cite>
                        {sources.find(
                          (source) => source.id === citation.source_id,
                        )?.label ?? citation.source_id}
                      </cite>
                    </blockquote>
                  ))}
                </details>
              </section>
            ))}
            {cited.length > 0 && (
              <section
                className="mt-6 pt-2 border-t border-border [&_a]:text-primary [&_a]:underline-offset-[3px] [&_li]:mb-[18px] [&_li]:break-words [&_ol]:pl-[22px]"
                aria-label="Web sources"
              >
                <h4>{draft.labels.sources}</h4>
                <ol>
                  {cited.map((id) => {
                    const source = sources.find((item) => item.id === id);
                    const href = sourceLink(source?.url);
                    return (
                      <li key={id}>
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            referrerPolicy="no-referrer"
                          >
                            {source?.label}
                            <span aria-hidden="true"> ↗</span>
                          </a>
                        ) : (
                          <span>{source?.label ?? id}</span>
                        )}
                        {href && (
                          <span
                            className="mt-1 block text-[12px] text-muted-foreground"
                            dir="ltr"
                          >
                            {new URL(href).hostname}
                          </span>
                        )}
                        <p className="text-[12px] text-muted-foreground">
                          {draft.labels.retrieved}:{" "}
                          <bdi>{source?.retrieved_at?.slice(0, 10) ?? "—"}</bdi>{" "}
                          · {draft.labels.source_date}:{" "}
                          <bdi>
                            {source?.source_date?.slice(0, 10) ??
                              draft.labels.undated}
                          </bdi>
                        </p>
                        {source?.truncated && (
                          <small className="text-[12px] text-muted-foreground">
                            Only an excerpt of this page was used.
                          </small>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}
          </article>
        </details>
      </div>
    );
  }
  if ("report" in draft)
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Report preview</summary>
          <article className={paperClass} {...language}>
            <h3>{draft.report.title}</h3>
            <p className="text-muted-foreground">{draft.report.summary}</p>
            {draft.report.sections.map((section, index) => (
              <section key={index}>
                <h4>{section.heading}</h4>
                {section.paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
                {references(section.source_ids)}
              </section>
            ))}
          </article>
        </details>
        <details open>
          <summary>Email draft</summary>
          {email(draft.email)}
        </details>
      </div>
    );
  if (draft.kind === "email")
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Email draft</summary>
          {email(draft.email)}
          {references(draft.source_ids)}
        </details>
      </div>
    );
  if (draft.kind === "document")
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Document preview</summary>
          <article className={paperClass} {...language}>
            <h3>{draft.document.title}</h3>
            {draft.document.summary && <p>{draft.document.summary}</p>}
            {draft.document.sections.map((section, index) => (
              <section key={index}>
                {section.heading && <h4>{section.heading}</h4>}
                {section.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
                {section.bullets.length > 0 && (
                  <ul>
                    {section.bullets.map((text, i) => (
                      <li key={i}>{text}</li>
                    ))}
                  </ul>
                )}
                {references(section.source_ids)}
              </section>
            ))}
          </article>
          <CopyButton
            text={[
              draft.document.title,
              draft.document.summary,
              ...draft.document.sections.flatMap((section) => [
                section.heading,
                ...section.paragraphs,
                ...section.bullets.map((text) => "• " + text),
              ]),
            ]
              .filter(Boolean)
              .join("\n\n")}
            label="Copy document"
          />
        </details>
      </div>
    );
  if (draft.kind === "social")
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Post drafts</summary>
          {draft.posts.map((post, index) => (
            <section
              className="mb-4 rounded-[10px] border border-border p-[18px]"
              key={index}
              aria-label={`Post ${index + 1}`}
            >
              <div className="gap-3 mb-[18px] flex justify-between text-[11px] text-muted-foreground">
                <span>
                  {post.platform === "facebook"
                    ? "Facebook"
                    : post.platform === "linkedin"
                      ? "LinkedIn"
                      : "Post"}
                </span>
                <span>Draft</span>
              </div>
              <article className="cw-email pb-1.5" {...language}>
                <h3>{post.label}</h3>
                <p>{post.text}</p>
                {post.suggested_timing && (
                  <p className="text-[11px] text-muted-foreground">
                    {post.suggested_timing}
                  </p>
                )}
              </article>
              <CopyButton text={post.text} label="Copy post" />
              {references(post.source_ids)}
            </section>
          ))}
        </details>
      </div>
    );
  if (draft.kind === "meeting")
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Meeting draft</summary>
          <article className={paperClass} {...language}>
            <h3>{draft.title}</h3>
            <p>{draft.summary}</p>
            <h4>{draft.labels.notes}</h4>
            {draft.notes.map((note, i) => (
              <section key={i}>
                <p>{note.text}</p>
                {references(note.source_ids)}
              </section>
            ))}
            {draft.decisions.length > 0 && (
              <>
                <h4>{draft.labels.decisions}</h4>
                {draft.decisions.map((item, i) => (
                  <section key={i}>
                    <p>{item.text}</p>
                    {references(item.source_ids)}
                  </section>
                ))}
              </>
            )}
            {draft.actions.length > 0 && (
              <>
                <h4>{draft.labels.actions}</h4>
                <ol className="cw-plan-list">
                  {draft.actions.map((action, i) => (
                    <li key={i}>
                      <p>{action.text}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {draft.labels[action.basis]}
                        {action.owner &&
                          ` · ${draft.labels.owner}: ${action.owner}`}
                        {action.deadline &&
                          ` · ${draft.labels.deadline}: ${action.deadline}`}
                      </p>
                      {references(action.source_ids)}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </article>
        </details>
      </div>
    );
  if (draft.kind === "presentation")
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Presentation preview</summary>
          <p className={cwFineprintClass}>
            {draft.slides.length} slides · Editable text and charts in the PPTX.
            The PDF is a reading handout.
          </p>
          {draft.slides.map((slide, index) => (
            <article
              className={`${paperClass} cw-slide-preview`}
              key={index}
              {...language}
              aria-label={`Slide ${index + 1}`}
            >
              <span className={`${cwEyebrowClass} mb-3`} dir="ltr">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(draft.slides.length).padStart(2, "0")}
              </span>
              <h3>{slide.title}</h3>
              {slide.bullets.length > 0 && (
                <ul>
                  {slide.bullets.map((text, i) => (
                    <li key={i}>{text}</li>
                  ))}
                </ul>
              )}
              {slide.chart && (
                <div
                  className="cw-table-scroll"
                  role="region"
                  aria-label={`Slide ${index + 1} chart data`}
                  tabIndex={0}
                >
                  <table>
                    <caption>{slide.chart.unit}</caption>
                    <thead>
                      <tr>
                        <th scope="col" aria-label="Category"></th>
                        {slide.chart.series.map((series, i) => (
                          <th scope="col" key={i}>
                            {series.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {slide.chart.categories.map((category, i) => (
                        <tr key={i}>
                          <th scope="row">{category}</th>
                          {slide.chart!.series.map((series, j) => (
                            <td key={j}>{series.values[i]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {slide.speaker_notes && (
                <details>
                  <summary>Speaker notes</summary>
                  <p>{slide.speaker_notes}</p>
                </details>
              )}
              {references(slide.source_ids)}
            </article>
          ))}
        </details>
      </div>
    );
  if (draft.kind === "spreadsheet") {
    const cell = (value: string | number | null, format: string) =>
      value === null
        ? "—"
        : typeof value === "string"
          ? value
          : format === "percent"
            ? `${(value * 100).toFixed(1)}%`
            : format === "integer"
              ? value.toFixed(0)
              : value.toFixed(2);
    return (
      <div className={tabsClass}>
        <details open>
          <summary>Spreadsheet preview</summary>
          <article className={paperClass} {...language}>
            <h3>{draft.title}</h3>
            <p>{draft.summary}</p>
            {preview ? (
              <div
                className="cw-table-scroll"
                role="region"
                aria-label="Spreadsheet values"
                tabIndex={0}
              >
                <table>
                  <caption>{draft.sheet_name}</caption>
                  <thead>
                    <tr>
                      {preview.columns.map((column) => (
                        <th scope="col" key={column.id}>
                          {column.label}
                          {column.calculated && <small>Calculated</small>}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.rows.map((row, i) => (
                      <tr key={i}>
                        {row.map((value, j) => (
                          <td key={j}>
                            {cell(value, preview.columns[j].format)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                  {draft.summary_label && (
                    <tfoot>
                      <tr>
                        <th colSpan={preview.columns.length}>
                          {draft.summary_label}
                        </th>
                      </tr>
                      <tr>
                        {preview.totals.map((value, i) => (
                          <td key={i}>
                            {cell(value, preview.columns[i].format)}
                          </td>
                        ))}
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            ) : (
              <p>
                The table preview is unavailable. Download the workbook to
                review the saved values.
              </p>
            )}
            {draft.chart && (
              <p className={cwFineprintClass}>
                The editable workbook includes a chart: {draft.chart.title}
              </p>
            )}
            {references(draft.source_ids)}
          </article>
          <p className={cwFineprintClass}>
            Download the XLSX to edit inputs and recalculate formulas. A dash
            means a missing or undefined value. The CSV contains data values;
            formulas, totals and charts are in the workbook.
          </p>
        </details>
      </div>
    );
  }
  return (
    <div className={tabsClass}>
      <details open>
        <summary>Proposed plan</summary>
        <article className={paperClass} {...language}>
          <h3>{draft.title}</h3>
          <p>{draft.overview}</p>
          <ol className="cw-plan-list">
            {draft.items.map((item, i) => (
              <li key={i}>
                {item.when && <h4>{item.when}</h4>}
                <p>{item.task}</p>
                <p className="text-[11px] text-muted-foreground">
                  {draft.labels[item.basis]} · {draft.labels[item.priority]}
                </p>
                {references(item.source_ids)}
              </li>
            ))}
          </ol>
        </article>
        <p className={cwFineprintClass}>
          This is a draft plan. Calendar events and reminders have not been
          created.
        </p>
      </details>
    </div>
  );
}
