import type { NegotiationCase } from "@rukh/coworker-client";

type DraftKind = "proposal" | "counteroffer" | "response";

export function NegotiationDraftReview({
  selected, proposalsEnabled, promotionEnabled, busy, proposalKind, setProposalKind,
  proposalLanguage, setProposalLanguage, generateProposal, promoteProposal, dismissProposal, reviewPromotedAction, recordConfirmedSend,
}: {
  selected: NegotiationCase;
  proposalsEnabled: boolean;
  promotionEnabled: boolean;
  busy: string;
  proposalKind: DraftKind;
  setProposalKind(value: DraftKind): void;
  proposalLanguage: string;
  setProposalLanguage(value: string): void;
  generateProposal(): Promise<void>;
  promoteProposal(id: string): Promise<void>;
  dismissProposal(id: string): Promise<void>;
  reviewPromotedAction(id: string): Promise<void>;
  recordConfirmedSend(id: string): Promise<void>;
}) {
  return <>
    <h3>Reviewable drafts</h3>
    {!proposalsEnabled && <p className="cw-fineprint">Model-assisted negotiation drafts are disabled in this deployment.</p>}
    {proposalsEnabled && selected.state === "active" && <div>
      <label>Draft type<select value={proposalKind} onChange={event => setProposalKind(event.target.value as typeof proposalKind)}>
        <option value="proposal">Proposal</option><option value="counteroffer">Counteroffer</option><option value="response">Response</option>
      </select></label>
      <label>Language<input value={proposalLanguage} maxLength={35} onChange={event => setProposalLanguage(event.target.value)} /></label>
      <button className="cw-secondary" type="button" disabled={Boolean(busy)} onClick={generateProposal}>Prepare draft</button>
      <p className="cw-fineprint">Generated drafts are nonbinding suggestions. They cannot send email, accept terms, choose an account, or approve an external action. When separately enabled, you may explicitly promote the exact reviewed draft into an immutable commitment preview.</p>
    </div>}
    {selected.proposals.length === 0 ? <p>No reviewable drafts saved yet.</p> : <ol>
      {selected.proposals.map(item => <li key={item.id}>
        <strong>{item.kind} · {item.state}</strong>
        <p>{item.summary}</p>
        {item.terms.length > 0 && <ul>{item.terms.map(term => <li key={term.name}><strong>{term.name}:</strong> {term.value}</li>)}</ul>}
        <p dir="auto">{item.message}</p>
        <small>Case revision {item.case_revision} · history #{item.history_sequence} · expires {new Date(item.expires_at).toLocaleString()}</small>
        {item.risk_notes.length > 0 && <ul>{item.risk_notes.map(note => <li key={note}>{note}</li>)}</ul>}
        {item.state === "suggested" && <>
          {promotionEnabled && item.terms.length > 0 && <button className="cw-secondary" type="button" disabled={Boolean(busy)} onClick={() => promoteProposal(item.id)}>Prepare commitment preview</button>}
          <button className="cw-text-button" type="button" disabled={Boolean(busy)} onClick={() => dismissProposal(item.id)}>Dismiss draft</button>
        </>}
        {item.state === "promoted" && item.promoted_action_id && <>
          <button className="cw-secondary" type="button" disabled={Boolean(busy)} onClick={() => reviewPromotedAction(item.promoted_action_id!)}>Review commitment preview</button>
          {selected.state === "active" && !selected.offers.some(offer => offer.external_action_id === item.promoted_action_id) &&
            <button className="cw-secondary" type="button" disabled={Boolean(busy)} onClick={() => recordConfirmedSend(item.id)}>Record confirmed send</button>}
        </>}
        {item.state === "stale" && <p className="cw-fineprint">This draft is stale because the case or offer history changed. Generate a fresh draft before relying on it.</p>}
      </li>)}
    </ol>}
    {promotionEnabled && <p className="cw-fineprint">Promotion only prepares an exact immutable action preview bound to this proposal, case revision, and offer history. Sending still requires separate approval in Email & calendar, and execution rechecks that the negotiation has not changed. After the provider confirms a successful send, you can record that exact send in history; this does not mean the counterparty accepted the terms.</p>}

  </>;
}
