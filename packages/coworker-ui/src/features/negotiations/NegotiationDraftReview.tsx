import { Button } from "@rukh/design-system";
import type { NegotiationCase } from "@rukh/coworker-client";
import {
  cwFieldLabelClass,
  cwFineprintClass,
  cwInputClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "../../uiClasses";

type DraftKind = "proposal" | "counteroffer" | "response";

export function NegotiationDraftReview({
  selected,
  proposalsEnabled,
  promotionEnabled,
  busy,
  proposalKind,
  setProposalKind,
  proposalLanguage,
  setProposalLanguage,
  generateProposal,
  promoteProposal,
  dismissProposal,
  reviewPromotedAction,
  recordConfirmedSend,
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
  return (
    <>
      <h3 className="m-0 font-semibold text-[15px] text-foreground">
        Reviewable drafts
      </h3>
      {!proposalsEnabled && (
        <p className={cwFineprintClass}>
          Model-assisted negotiation drafts are disabled in this deployment.
        </p>
      )}
      {proposalsEnabled && selected.state === "active" && (
        <div className="gap-3 grid">
          <label className={cwFieldLabelClass}>
            Draft type
            <select
              className={cwInputClass}
              value={proposalKind}
              onChange={(event) =>
                setProposalKind(event.target.value as typeof proposalKind)
              }
            >
              <option value="proposal">Proposal</option>
              <option value="counteroffer">Counteroffer</option>
              <option value="response">Response</option>
            </select>
          </label>
          <label className={cwFieldLabelClass}>
            Language
            <input
              className={cwInputClass}
              value={proposalLanguage}
              maxLength={35}
              onChange={(event) => setProposalLanguage(event.target.value)}
            />
          </label>
          <Button
            className={cwSecondaryBtnClass}
            type="button"
            disabled={Boolean(busy)}
            onClick={generateProposal}
          >
            Prepare draft
          </Button>
          <p className={cwFineprintClass}>
            Generated drafts are nonbinding suggestions. They cannot send email,
            accept terms, choose an account, or approve an external action. When
            separately enabled, you may explicitly promote the exact reviewed
            draft into an immutable commitment preview.
          </p>
        </div>
      )}
      {selected.proposals.length === 0 ? (
        <p className="m-0 text-[12px] text-muted-foreground">
          No reviewable drafts saved yet.
        </p>
      ) : (
        <ol className="m-0 gap-3 pl-5 grid text-[12px]">
          {selected.proposals.map((item) => (
            <li className="gap-1.5 grid" key={item.id}>
              <strong>
                {item.kind} · {item.state}
              </strong>
              <p className="m-0 text-foreground">{item.summary}</p>
              {item.terms.length > 0 && (
                <ul className="m-0 gap-0.5 pl-4 grid text-muted-foreground">
                  {item.terms.map((term) => (
                    <li key={term.name}>
                      <strong>{term.name}:</strong> {term.value}
                    </li>
                  ))}
                </ul>
              )}
              <p className="m-0 whitespace-pre-wrap text-foreground" dir="auto">
                {item.message}
              </p>
              <small className="text-[11px] text-muted-foreground">
                Case revision {item.case_revision} · history #
                {item.history_sequence} · expires{" "}
                {new Date(item.expires_at).toLocaleString()}
              </small>
              {item.risk_notes.length > 0 && (
                <ul className="m-0 gap-0.5 pl-4 grid text-warning">
                  {item.risk_notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
              {item.state === "suggested" && (
                <div className="gap-2.5 flex flex-wrap items-center">
                  {promotionEnabled && item.terms.length > 0 && (
                    <Button
                      className={cwSecondaryBtnClass}
                      type="button"
                      disabled={Boolean(busy)}
                      onClick={() => promoteProposal(item.id)}
                    >
                      Prepare commitment preview
                    </Button>
                  )}
                  <Button
                    className={cwTextBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => dismissProposal(item.id)}
                  >
                    Dismiss draft
                  </Button>
                </div>
              )}
              {item.state === "promoted" && item.promoted_action_id && (
                <div className="gap-2.5 flex flex-wrap items-center">
                  <Button
                    className={cwSecondaryBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() =>
                      reviewPromotedAction(item.promoted_action_id!)
                    }
                  >
                    Review commitment preview
                  </Button>
                  {selected.state === "active" &&
                    !selected.offers.some(
                      (offer) =>
                        offer.external_action_id === item.promoted_action_id,
                    ) && (
                      <Button
                        className={cwSecondaryBtnClass}
                        type="button"
                        disabled={Boolean(busy)}
                        onClick={() => recordConfirmedSend(item.id)}
                      >
                        Record confirmed send
                      </Button>
                    )}
                </div>
              )}
              {item.state === "stale" && (
                <p className={cwFineprintClass}>
                  This draft is stale because the case or offer history changed.
                  Generate a fresh draft before relying on it.
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
      {promotionEnabled && (
        <p className={cwFineprintClass}>
          Promotion only prepares an exact immutable action preview bound to
          this proposal, case revision, and offer history. Sending still
          requires separate approval in Email & calendar, and execution rechecks
          that the negotiation has not changed. After the provider confirms a
          successful send, you can record that exact send in history; this does
          not mean the counterparty accepted the terms.
        </p>
      )}
    </>
  );
}
