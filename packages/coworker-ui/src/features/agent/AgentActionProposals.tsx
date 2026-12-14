import { useState } from "react";
import type {
  AgentActionProposal,
  ConnectedAccount,
} from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwActionDetailsClass,
  cwEyebrowClass,
  cwFieldLabelClass,
  cwFineprintClass,
  cwInputClass,
  cwPrimaryCompactClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "../../uiClasses";

const proposalTitle = (proposal: AgentActionProposal) =>
  proposal.payload.kind === "email_send"
    ? proposal.payload.subject
    : proposal.payload.kind === "calendar_create"
      ? proposal.payload.title
      : "LinkedIn post";

const proposalCapability = (
  proposal: AgentActionProposal,
): "email" | "calendar" | "social" =>
  proposal.payload.kind === "email_send"
    ? "email"
    : proposal.payload.kind === "calendar_create"
      ? "calendar"
      : "social";

export { proposalCapability };

export function AgentActionProposals({
  proposals,
  matchingConnections,
  promote,
  dismiss,
  openActions,
  openPromotedAction,
  busy,
}: {
  proposals: AgentActionProposal[];
  matchingConnections(proposal: AgentActionProposal): ConnectedAccount[];
  promote(proposal: AgentActionProposal, connectionId: string): Promise<void>;
  dismiss(proposal: AgentActionProposal): Promise<void>;
  openActions(): void;
  openPromotedAction(proposal: AgentActionProposal): void;
  busy: string;
}) {
  return (
    <section
      className="cw-proposals gap-3 grid"
      aria-label="Agent action proposals"
    >
      <div>
        <span className={cwEyebrowClass}>Suggested actions</span>
        <h3 className="m-0 mt-1 font-semibold text-[14px] text-foreground">
          Nothing here is executable yet.
        </h3>
        <p className="m-0 mt-1 text-[12px] text-muted-foreground">
          Review the exact model suggestion, choose one of your connected
          accounts, then promote it into the normal immutable action preview.
        </p>
      </div>
      {proposals.map((proposal) => {
        const accounts = matchingConnections(proposal);
        const payload = proposal.payload;
        return (
          <article
            className="cw-proposal-card gap-3 p-4 grid rounded-xl border border-border bg-surface-raised"
            key={proposal.id}
          >
            <div className="cw-proposal-heading gap-3 flex items-start justify-between">
              <div>
                <strong
                  className="block text-[13px] text-foreground"
                  dir="auto"
                >
                  {proposalTitle(proposal)}
                </strong>
                <small className="text-[11px] text-muted-foreground">
                  {proposal.kind === "email_send"
                    ? "Email suggestion"
                    : proposal.kind === "calendar_create"
                      ? "Calendar suggestion"
                      : "LinkedIn post suggestion"}{" "}
                  · {proposal.state}
                </small>
              </div>
              <code className="px-2 py-0.5 rounded-md bg-muted font-mono text-[11px] text-muted-foreground">
                {proposal.proposal_hash.slice(0, 12)}…
              </code>
            </div>
            <p
              className="cw-proposal-rationale m-0 leading-relaxed text-[12px] text-muted-foreground"
              dir="auto"
            >
              {proposal.rationale}
            </p>
            <dl
              className={`${cwActionDetailsClass} [&>dt]:font-medium [&>dd]:m-0 [&>dd]:[overflow-wrap:anywhere] [&>dd]:whitespace-pre-wrap [&>dt]:text-muted-foreground`}
            >
              {payload.kind === "email_send" ? (
                <>
                  <dt>To</dt>
                  <dd>{payload.to.join(", ")}</dd>
                  <dt>Subject</dt>
                  <dd dir="auto">{payload.subject}</dd>
                  <dt>Message</dt>
                  <dd dir="auto">{payload.body}</dd>
                </>
              ) : payload.kind === "calendar_create" ? (
                <>
                  <dt>When</dt>
                  <dd>
                    {payload.start_at} → {payload.end_at}
                  </dd>
                  <dt>Zone</dt>
                  <dd>{payload.time_zone}</dd>
                  <dt>Guests</dt>
                  <dd>{payload.attendees.join(", ") || "None"}</dd>
                  <dt>Details</dt>
                  <dd dir="auto">{payload.description}</dd>
                </>
              ) : (
                <>
                  <dt>Visibility</dt>
                  <dd>Public personal post</dd>
                  <dt>Post text</dt>
                  <dd dir="auto">{payload.text}</dd>
                </>
              )}
            </dl>
            {proposal.state === "suggested" ? (
              accounts.length ? (
                <ProposalControls
                  proposal={proposal}
                  accounts={accounts}
                  busy={busy}
                  promote={promote}
                  dismiss={dismiss}
                />
              ) : (
                <div className="cw-proposal-controls gap-2.5 flex flex-wrap items-center">
                  <p className={cwFineprintClass}>
                    Connect a matching {proposalCapability(proposal)} account
                    before promotion.
                  </p>
                  <Button
                    className={cwSecondaryBtnClass}
                    type="button"
                    onClick={openActions}
                  >
                    Open Actions
                  </Button>
                  <Button
                    className={cwTextBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => void dismiss(proposal)}
                  >
                    Dismiss suggestion
                  </Button>
                </div>
              )
            ) : proposal.state === "promoted" && proposal.promoted_action_id ? (
              <Button
                className={cwSecondaryBtnClass}
                type="button"
                onClick={() => openPromotedAction(proposal)}
              >
                Review final action
              </Button>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}

function ProposalControls({
  proposal,
  accounts,
  busy,
  promote,
  dismiss,
}: {
  proposal: AgentActionProposal;
  accounts: ConnectedAccount[];
  busy: string;
  promote: (
    proposal: AgentActionProposal,
    connectionId: string,
  ) => Promise<void>;
  dismiss: (proposal: AgentActionProposal) => Promise<void>;
}) {
  const [connectionId, setConnectionId] = useState("");
  return (
    <div className="cw-proposal-controls gap-2.5 grid">
      <label className={cwFieldLabelClass}>
        Connected account
        <select
          className={cwInputClass}
          aria-label={`Account for ${proposalTitle(proposal)}`}
          value={connectionId}
          onChange={(event) => setConnectionId(event.target.value)}
          disabled={Boolean(busy)}
        >
          <option value="" disabled>
            Choose an account
          </option>
          {accounts.map((account) => (
            <option value={account.id} key={account.id}>
              {account.email} · {account.provider}
            </option>
          ))}
        </select>
      </label>
      <p className={cwFineprintClass}>
        The model did not choose this account. Promotion creates a separate
        immutable preview and still does not approve it.
      </p>
      <div className="gap-2.5 flex flex-wrap items-center">
        <Button
          className={cwPrimaryCompactClass}
          type="button"
          disabled={!connectionId || Boolean(busy)}
          onClick={() => void promote(proposal, connectionId)}
        >
          {busy === "promote:" + proposal.id
            ? "Promoting…"
            : "Promote exact proposal"}
        </Button>
        <Button
          className={cwTextBtnClass}
          type="button"
          disabled={Boolean(busy)}
          onClick={() => void dismiss(proposal)}
        >
          Dismiss suggestion
        </Button>
      </div>
    </div>
  );
}
