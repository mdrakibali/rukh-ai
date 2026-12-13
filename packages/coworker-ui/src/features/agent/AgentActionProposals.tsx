import { useState } from "react";
import type { AgentActionProposal, ConnectedAccount } from "@rukh/coworker-client";

const proposalTitle = (proposal: AgentActionProposal) =>
  proposal.payload.kind === "email_send"
    ? proposal.payload.subject
    : proposal.payload.kind === "calendar_create"
      ? proposal.payload.title
      : "LinkedIn post";

const proposalCapability = (proposal: AgentActionProposal): "email" | "calendar" | "social" =>
  proposal.payload.kind === "email_send"
    ? "email"
    : proposal.payload.kind === "calendar_create"
      ? "calendar"
      : "social";

export { proposalCapability };

export function AgentActionProposals({
  proposals, matchingConnections, promote, dismiss, openActions, openPromotedAction, busy,
}: {
  proposals: AgentActionProposal[];
  matchingConnections(proposal: AgentActionProposal): ConnectedAccount[];
  promote(proposal: AgentActionProposal, connectionId: string): Promise<void>;
  dismiss(proposal: AgentActionProposal): Promise<void>;
  openActions(): void;
  openPromotedAction(proposal: AgentActionProposal): void;
  busy: string;
}) {
  return <section className="cw-proposals" aria-label="Agent action proposals">
            <div><span className="cw-eyebrow">Suggested actions</span><h3>Nothing here is executable yet.</h3><p>Review the exact model suggestion, choose one of your connected accounts, then promote it into the normal immutable action preview.</p></div>
            {proposals.map(proposal => {
              const accounts = matchingConnections(proposal);
              const payload = proposal.payload;
              return <article className="cw-proposal-card" key={proposal.id}>
                <div className="cw-proposal-heading"><div><strong dir="auto">{proposalTitle(proposal)}</strong><small>{proposal.kind === "email_send" ? "Email suggestion" : proposal.kind === "calendar_create" ? "Calendar suggestion" : "LinkedIn post suggestion"} · {proposal.state}</small></div><code>{proposal.proposal_hash.slice(0, 12)}…</code></div>
                <p className="cw-proposal-rationale" dir="auto">{proposal.rationale}</p>
                <dl className="cw-action-details">
                  {payload.kind === "email_send" ? <>
                    <dt>To</dt><dd>{payload.to.join(", ")}</dd><dt>Subject</dt><dd dir="auto">{payload.subject}</dd><dt>Message</dt><dd dir="auto">{payload.body}</dd>
                  </> : payload.kind === "calendar_create" ? <>
                    <dt>When</dt><dd>{payload.start_at} → {payload.end_at}</dd><dt>Zone</dt><dd>{payload.time_zone}</dd><dt>Guests</dt><dd>{payload.attendees.join(", ") || "None"}</dd><dt>Details</dt><dd dir="auto">{payload.description}</dd>
                  </> : <>
                    <dt>Visibility</dt><dd>Public personal post</dd><dt>Post text</dt><dd dir="auto">{payload.text}</dd>
                  </>}
                </dl>
                {proposal.state === "suggested" ? accounts.length ? <ProposalControls proposal={proposal} accounts={accounts} busy={busy} promote={promote} dismiss={dismiss} /> : <div className="cw-proposal-controls"><p className="cw-fineprint">Connect a matching {proposalCapability(proposal)} account before promotion.</p><button className="cw-secondary" type="button" onClick={openActions}>Open Actions</button><button className="cw-text-button" type="button" disabled={Boolean(busy)} onClick={() => void dismiss(proposal)}>Dismiss suggestion</button></div> : proposal.state === "promoted" && proposal.promoted_action_id ? <button className="cw-secondary" type="button" onClick={() => openPromotedAction(proposal)}>Review final action</button> : null}
              </article>;
            })}
  </section>;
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
  promote: (proposal: AgentActionProposal, connectionId: string) => Promise<void>;
  dismiss: (proposal: AgentActionProposal) => Promise<void>;
}) {
  const [connectionId, setConnectionId] = useState("");
  return <div className="cw-proposal-controls">
    <label>Connected account<select aria-label={`Account for ${proposalTitle(proposal)}`} value={connectionId} onChange={event => setConnectionId(event.target.value)} disabled={Boolean(busy)}><option value="" disabled>Choose an account</option>{accounts.map(account => <option value={account.id} key={account.id}>{account.email} · {account.provider}</option>)}</select></label>
    <p className="cw-fineprint">The model did not choose this account. Promotion creates a separate immutable preview and still does not approve it.</p>
    <div><button className="cw-primary" type="button" disabled={!connectionId || Boolean(busy)} onClick={() => void promote(proposal, connectionId)}>{busy === "promote:" + proposal.id ? "Promoting…" : "Promote exact proposal"}</button><button className="cw-text-button" type="button" disabled={Boolean(busy)} onClick={() => void dismiss(proposal)}>Dismiss suggestion</button></div>
  </div>;
}
