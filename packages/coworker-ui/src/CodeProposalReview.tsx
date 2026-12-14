import { useEffect, useRef, useState } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  type CodeProposalDetail,
  type CodeProposalSummary,
} from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwActionDetailsClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFineprintClass,
  cwNoticeClass,
  cwPrimaryCompactClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "./uiClasses";
const errorMessage = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "The code review request was rejected.";

export default function CodeProposalReview({
  client,
  runId,
}: {
  client: CoworkerClient;
  runId: string;
}) {
  const [proposals, setProposals] = useState<CodeProposalSummary[]>([]);
  const [generationEnabled, setGenerationEnabled] = useState(false);
  const generationKey = useRef<string | null>(null);
  const [detail, setDetail] = useState<CodeProposalDetail | null>(null);
  const [inspected, setInspected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setProposals([]);
    setGenerationEnabled(false);
    generationKey.current = null;
    setDetail(null);
    setLoading(true);
    setError("");
    setMessage("");
    client
      .reviewableCodeProposals(runId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setProposals(result.proposals);
          setGenerationEnabled(result.generation_enabled);
        }
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError(errorMessage(failure));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [client, runId]);

  async function generateDraft() {
    if (!generationEnabled || busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    setDetail(null);
    setInspected(false);
    // Preserve one request key when the response is lost. A retry must
    // retrieve the same persisted source rather than implicitly create more.
    generationKey.current ??= `model-review-${crypto.randomUUID()}`;
    try {
      const draft = await client.generateModelCodeProposal(
        runId,
        generationKey.current,
      );
      setDetail(draft);
      generationKey.current = null;
      const next = await client.reviewableCodeProposals(runId);
      setProposals(next.proposals);
      setGenerationEnabled(next.generation_enabled);
      setMessage(
        "A model-generated draft is ready for your exact inspection. No code was executed.",
      );
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  async function inspect(item: CodeProposalSummary) {
    if (busy) return;
    setBusy(true);
    setDetail(null);
    setInspected(false);
    setError("");
    setMessage("");
    try {
      const data = await client.codeProposal(runId, item.id);
      if (data.review_sha256 !== item.review_sha256 || data.id !== item.id) {
        throw new Error("This proposal changed. Refresh before reviewing.");
      }
      setDetail(data);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  async function review(decision: "approve" | "reject") {
    if (!detail || !inspected || busy) return;
    const now = Date.now();
    const deadline = Math.min(Date.parse(detail.expires_at), now + 2 * 60_000);
    if (!(deadline > now)) {
      setError(
        "The review window ended. Revoke this proposal or request a new one.",
      );
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await client.reviewCodeProposal(
        runId,
        detail.id,
        detail.review_sha256,
        decision,
        new Date(deadline).toISOString(),
      );
      setMessage(
        result.decision === "approve"
          ? "Human review recorded. This does not authorize or start code execution."
          : "Proposal rejected and private source erased.",
      );
      setInspected(false);
      setDetail(
        decision === "reject" ? null : { ...detail, human_review: result },
      );
      const next = await client.reviewableCodeProposals(runId);
      setProposals(next.proposals);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  async function revoke() {
    if (!detail || busy) return;
    if (
      !window.confirm(
        "Revoke this exact proposal and permanently erase its stored source?",
      )
    )
      return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await client.revokeCodeProposal(runId, detail.id, detail.review_sha256);
      setDetail(null);
      setInspected(false);
      const next = await client.reviewableCodeProposals(runId);
      setProposals(next.proposals);
      setMessage("Proposal revoked; its stored source is no longer available.");
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  const remaining = detail && Date.parse(detail.expires_at) > Date.now();
  const approved = detail?.human_review?.decision === "approve";
  return (
    <section
      className="mt-6 border-t border-border pt-[22px]"
      aria-label="Review generated code"
    >
      <div>
        <span className={cwEyebrowClass}>Exact code review</span>
        <h3 className="my-2 font-semibold text-[17px]">
          Inspect before deciding
        </h3>
        <p className="m-0 text-[12px] leading-[1.7] text-muted-foreground">
          Stored proposals are untrusted Python. Read the complete source and
          limits before approving. A review decision is not permission to
          execute: generated-code dispatch remains unavailable.
        </p>
      </div>
      {generationEnabled && (
        <div className="mt-4 gap-2.5 flex flex-wrap items-center">
          <Button
            className={cwSecondaryBtnClass}
            type="button"
            disabled={busy || loading}
            onClick={() => void generateDraft()}
          >
            Generate Python draft for review
          </Button>
          <span className={cwFineprintClass}>
            Model proposal only. No execution or approval.
          </span>
        </div>
      )}
      {loading && <p role="status">Loading owned proposals…</p>}
      {error && (
        <p role="alert" className={cwErrorClass}>
          {error}
        </p>
      )}
      {message && (
        <p role="status" className={cwNoticeClass}>
          {message}
        </p>
      )}
      {!loading && proposals.length === 0 && (
        <p className={cwFineprintClass}>
          No currently authorized, unexpired code proposals for this run.
        </p>
      )}
      {proposals.length > 0 && (
        <div
          className="mt-4 gap-2.5 flex flex-wrap"
          role="group"
          aria-label="Reviewable code proposals"
        >
          {proposals.map((item) => (
            <Button
              type="button"
              className={cwSecondaryBtnClass}
              key={item.id}
              disabled={busy}
              aria-pressed={detail?.id === item.id}
              onClick={() => void inspect(item)}
            >
              Inspect proposal {item.id.slice(0, 8)} ·{" "}
              {item.human_review?.decision ?? "unreviewed"}
            </Button>
          ))}
        </div>
      )}
      {detail && (
        <article
          className="mt-4 rounded-xl border border-border-strong bg-surface-raised p-[18px] max-[680px]:p-[15px]"
          aria-label="Exact code and review authority"
        >
          <div className="cw-proposal-heading gap-3 flex items-start justify-between max-[680px]:flex-col">
            <div>
              <strong className="block text-[13px]">
                Python source (untrusted)
              </strong>
              <small className="mt-[5px] block text-[11px] text-muted-foreground">
                Proposal {detail.id} · expires{" "}
                {new Date(detail.expires_at).toLocaleString()}
              </small>
            </div>
          </div>
          <dl
            className={`${cwActionDetailsClass} mt-3 [&_dd]:m-0 [&_dd]:break-words [&_dt]:text-muted-foreground`}
          >
            <dt>Immutable review SHA-256</dt>
            <dd>
              <code>{detail.review_sha256}</code>
            </dd>
            <dt>Source SHA-256</dt>
            <dd>
              <code>{detail.proposal.source_sha256}</code>
            </dd>
            <dt>Network access</dt>
            <dd>
              {detail.proposal.egress_profile === "none" &&
              detail.proposal.destinations.length === 0
                ? "No network destinations"
                : "Unreviewable policy"}
            </dd>
            <dt>Source inputs</dt>
            <dd>
              {detail.proposal.input_versions.length === 0
                ? "No attached document versions"
                : detail.proposal.input_versions.map((item) => (
                    <div key={item.version_id}>
                      <code>
                        {item.document_id} · {item.version_id} ·{" "}
                        {item.source_sha256}
                      </code>
                    </div>
                  ))}
            </dd>
            <dt>Execution ceilings</dt>
            <dd>
              CPU {detail.proposal.limits.cpu_seconds}s · wall{" "}
              {detail.proposal.limits.wall_seconds}s · memory{" "}
              {detail.proposal.limits.memory_mb} MB · disk{" "}
              {detail.proposal.limits.disk_mb} MB · output{" "}
              {detail.proposal.limits.stdout_bytes} bytes
            </dd>
          </dl>
          <pre className="my-3 p-3 max-h-[260px] overflow-auto rounded-lg bg-muted font-mono text-[11px] leading-[1.6] break-words whitespace-pre-wrap text-foreground">
            <code>{detail.proposal.source}</code>
          </pre>
          {detail.human_review && (
            <p className={cwFineprintClass}>
              Decision: {detail.human_review.decision} ·{" "}
              {detail.human_review.revoked
                ? "revoked"
                : detail.human_review.expired
                  ? "expired"
                  : "recorded"}{" "}
              · execution authorized: no.
            </p>
          )}
          {!approved && remaining && (
            <label className="mt-3 gap-2 flex items-start text-[12px]">
              <input
                className="mt-1"
                type="checkbox"
                checked={inspected}
                onChange={(event) => setInspected(event.target.checked)}
                disabled={busy}
              />
              I inspected the exact Python source, inputs, hash, expiry, compute
              ceilings and network policy shown above.
            </label>
          )}
          <div className="mt-4 gap-2.5 grid">
            {!detail.human_review && remaining && (
              <div className="gap-2.5 flex flex-wrap items-center">
                <Button
                  type="button"
                  className={cwPrimaryCompactClass}
                  disabled={!inspected || busy}
                  onClick={() => void review("approve")}
                >
                  Record human approval only
                </Button>
                <Button
                  type="button"
                  className={cwSecondaryBtnClass}
                  disabled={!inspected || busy}
                  onClick={() => void review("reject")}
                >
                  Reject and erase
                </Button>
              </div>
            )}
            <Button
              className={cwTextBtnClass}
              type="button"
              disabled={busy}
              onClick={() => void revoke()}
            >
              Revoke and erase source
            </Button>
          </div>
          <p className={cwFineprintClass}>
            Reviewing does not enqueue Python, start a sandbox, grant a tool, or
            approve an external action. The server revalidates ownership, scope,
            and exact identity.
          </p>
        </article>
      )}
    </section>
  );
}
