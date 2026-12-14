import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  type ConnectedAccount,
  type ExternalAction,
  type NegotiationCase,
} from "@rukh/coworker-client";

import {
  parseLimits,
  limitsText,
  parseTerms,
} from "./features/negotiations/negotiationDraft";
import { NegotiationDraftReview } from "./features/negotiations/NegotiationDraftReview";
import { Button } from "@rukh/design-system";
import {
  cwActionDetailsClass,
  cwCardClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFieldLabelClass,
  cwFineprintClass,
  cwInputClass,
  cwNoticeClass,
  cwPrimaryCompactClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
  cwTextareaClass,
} from "./uiClasses";
const errorMessage = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "This negotiation update could not be completed.";

export default function NegotiationWorkspace({
  client,
  reviewAction,
}: {
  client: CoworkerClient;
  reviewAction: (action: ExternalAction) => void;
}) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [cases, setCases] = useState<NegotiationCase[]>([]);
  const [proposalsEnabled, setProposalsEnabled] = useState(false);
  const [promotionEnabled, setPromotionEnabled] = useState(false);
  const [connections, setConnections] = useState<ConnectedAccount[]>([]);
  const [operations, setOperations] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [connectionId, setConnectionId] = useState("");
  const [counterpartyName, setCounterpartyName] = useState("");
  const [counterpartyAddress, setCounterpartyAddress] = useState("");
  const [subject, setSubject] = useState("");
  const [objective, setObjective] = useState("");
  const [limits, setLimits] = useState("");

  const [editSubject, setEditSubject] = useState("");
  const [editObjective, setEditObjective] = useState("");
  const [editLimits, setEditLimits] = useState("");

  const [offerDirection, setOfferDirection] = useState<"ours" | "theirs">(
    "theirs",
  );
  const [offerKind, setOfferKind] = useState<
    "proposal" | "counteroffer" | "commitment" | "response"
  >("counteroffer");
  const [offerSummary, setOfferSummary] = useState("");
  const [offerTerms, setOfferTerms] = useState("");
  const [proposalKind, setProposalKind] = useState<
    "proposal" | "counteroffer" | "response"
  >("counteroffer");
  const [proposalLanguage, setProposalLanguage] = useState("en");

  const selected =
    cases.find((item) => item.id === selectedId) ?? cases[0] ?? null;
  const eligibleConnections = useMemo(
    () =>
      connections.filter(
        (item) =>
          item.active &&
          item.capability === "email" &&
          (item.provider === "google" || item.provider === "microsoft") &&
          operations.includes(`${item.provider}:negotiation_commitment_email`),
      ),
    [connections, operations],
  );

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      client.negotiations(controller.signal),
      client.connections(controller.signal),
    ])
      .then(([saved, connectionState]) => {
        if (controller.signal.aborted) return;
        setEnabled(saved.enabled);
        setProposalsEnabled(Boolean(saved.proposals_enabled));
        setPromotionEnabled(Boolean(saved.proposal_promotion_enabled));
        setCases(saved.cases);
        setConnections(connectionState.connections);
        setOperations(connectionState.transaction_operations ?? []);
        setSelectedId((current) => current || saved.cases[0]?.id || "");
      })
      .catch((failure) => {
        if (!controller.signal.aborted) {
          setEnabled(false);
          setError(errorMessage(failure));
        }
      });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    if (!selected) return;
    setSelectedId(selected.id);
    setEditSubject(selected.subject);
    setEditObjective(selected.objective);
    setEditLimits(limitsText(selected.limits));
  }, [selected?.id, selected?.revision]);

  function replaceCase(value: NegotiationCase) {
    setCases((previous) =>
      [value, ...previous.filter((item) => item.id !== value.id)].sort((a, b) =>
        b.updated_at.localeCompare(a.updated_at),
      ),
    );
    setSelectedId(value.id);
  }

  async function run(name: string, operation: () => Promise<void>) {
    if (busy) return;
    setBusy(name);
    setError("");
    setNotice("");
    try {
      await operation();
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy("");
    }
  }

  async function createCase(event: FormEvent) {
    event.preventDefault();
    await run("create", async () => {
      const value = await client.createNegotiation(
        {
          connection_id: connectionId,
          counterparty_name: counterpartyName,
          counterparty_address: counterpartyAddress,
          subject,
          objective,
          limits: parseLimits(limits),
        },
        crypto.randomUUID(),
      );
      replaceCase(value);
      setCounterpartyName("");
      setCounterpartyAddress("");
      setSubject("");
      setObjective("");
      setLimits("");
      setNotice(
        "Negotiation case created. Provider execution still requires a separate approved action.",
      );
    });
  }

  async function saveCase() {
    if (!selected) return;
    await run("save", async () => {
      replaceCase(
        await client.updateNegotiation(selected.id, selected.revision, {
          subject: editSubject,
          objective: editObjective,
          limits: parseLimits(editLimits),
        }),
      );
      setNotice(
        "Negotiation strategy and limits updated. Counterparty scope did not change.",
      );
    });
  }

  async function transition(
    state: "active" | "paused" | "closed" | "cancelled",
  ) {
    if (!selected) return;
    await run(state, async () => {
      replaceCase(
        await client.transitionNegotiation(
          selected.id,
          selected.revision,
          state,
        ),
      );
      setNotice(`Negotiation case is now ${state}.`);
    });
  }

  async function addOffer(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    await run("offer", async () => {
      await client.appendNegotiationOffer(
        selected.id,
        {
          direction: offerDirection,
          kind: offerKind,
          summary: offerSummary,
          terms: parseTerms(offerTerms),
          occurred_at: new Date().toISOString(),
        },
        crypto.randomUUID(),
      );
      replaceCase(await client.negotiation(selected.id));
      setOfferSummary("");
      setOfferTerms("");
      setNotice(
        "Offer history recorded. This did not send anything externally.",
      );
    });
  }

  async function generateProposal() {
    if (!selected) return;
    await run("proposal", async () => {
      await client.generateNegotiationProposal(
        selected.id,
        selected.revision,
        proposalKind,
        proposalLanguage,
        crypto.randomUUID(),
      );
      replaceCase(await client.negotiation(selected.id));
      setNotice(
        "Draft proposal prepared for review. Nothing was sent or committed.",
      );
    });
  }

  async function dismissProposal(proposalId: string) {
    if (!selected) return;
    const proposal = selected.proposals.find((item) => item.id === proposalId);
    if (!proposal) return;
    await run(`dismiss-proposal-${proposalId}`, async () => {
      await client.dismissNegotiationProposal(selected.id, proposal);
      replaceCase(await client.negotiation(selected.id));
      setNotice("Draft proposal dismissed. No external action occurred.");
    });
  }

  async function promoteProposal(proposalId: string) {
    if (!selected) return;
    const proposal = selected.proposals.find((item) => item.id === proposalId);
    if (!proposal) return;
    await run(`promote-proposal-${proposalId}`, async () => {
      const action = await client.promoteNegotiationProposal(
        selected.id,
        proposal,
      );
      replaceCase(await client.negotiation(selected.id));
      setNotice(
        "Immutable commitment preview prepared. It is not approved or sent.",
      );
      reviewAction(action);
    });
  }

  async function reviewPromotedAction(actionId: string) {
    await run(`review-promoted-${actionId}`, async () => {
      reviewAction(await client.action(actionId));
    });
  }

  async function recordConfirmedSend(proposalId: string) {
    if (!selected) return;
    const proposal = selected.proposals.find((item) => item.id === proposalId);
    if (!proposal) return;
    await run(`record-promoted-${proposalId}`, async () => {
      await client.recordConfirmedNegotiationSend(selected.id, proposal);
      replaceCase(await client.negotiation(selected.id));
      setNotice(
        "Provider-confirmed send recorded in offer history. This records delivery evidence only, not counterparty agreement.",
      );
    });
  }

  if (enabled === null)
    return (
      <section className={cwCardClass}>
        <p className="m-0 text-[13px] text-muted-foreground">
          Loading negotiation cases…
        </p>
      </section>
    );
  if (!enabled)
    return (
      <section className={`${cwCardClass} gap-2 grid`}>
        <h2 className="m-0 font-semibold text-[18px] text-foreground">
          Negotiations
        </h2>
        <p className="m-0 text-[13px] text-muted-foreground">
          Negotiation case tracking is not enabled in this deployment.
        </p>
        {error && <p className={cwErrorClass}>{error}</p>}
      </section>
    );

  return (
    <section
      className={`${cwCardClass} gap-5 grid`}
      aria-label="Negotiation cases"
    >
      <div className="cw-card-title">
        <div>
          <span className={cwEyebrowClass}>PA-09</span>
          <h2 className="m-0 mt-1 font-semibold font-display text-[20px] text-foreground">
            Negotiations
          </h2>
          <p className="m-0 mt-1 text-[13px] text-muted-foreground">
            Keep counterparty scope, user limits, and offer history separate
            from execution authority.
          </p>
        </div>
      </div>
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className={cwNoticeClass} role="status">
          {notice}
        </p>
      )}

      <form className="gap-3.5 grid" onSubmit={createCase}>
        <h3 className="m-0 font-semibold text-[15px] text-foreground">
          New case
        </h3>
        <label className={cwFieldLabelClass}>
          Email connection
          <select
            className={cwInputClass}
            value={connectionId}
            required
            onChange={(event) => setConnectionId(event.target.value)}
          >
            <option value="">Choose a qualified connection</option>
            {eligibleConnections.map((item) => (
              <option key={item.id} value={item.id}>
                {item.provider} · {item.email}
              </option>
            ))}
          </select>
        </label>
        <label className={cwFieldLabelClass}>
          Counterparty name
          <input
            className={cwInputClass}
            value={counterpartyName}
            required
            maxLength={300}
            onChange={(event) => setCounterpartyName(event.target.value)}
          />
        </label>
        <label className={cwFieldLabelClass}>
          Counterparty email
          <input
            className={cwInputClass}
            dir="ltr"
            value={counterpartyAddress}
            required
            maxLength={254}
            onChange={(event) => setCounterpartyAddress(event.target.value)}
          />
        </label>
        <label className={cwFieldLabelClass}>
          Subject
          <input
            className={cwInputClass}
            value={subject}
            required
            maxLength={300}
            onChange={(event) => setSubject(event.target.value)}
          />
        </label>
        <label className={cwFieldLabelClass}>
          Objective
          <textarea
            className={cwTextareaClass}
            rows={3}
            value={objective}
            required
            maxLength={4000}
            onChange={(event) => setObjective(event.target.value)}
          />
        </label>
        <label className={cwFieldLabelClass}>
          User limits
          <textarea
            className={cwTextareaClass}
            rows={4}
            value={limits}
            onChange={(event) => setLimits(event.target.value)}
            placeholder={
              "at_most | Price | USD 5,000\nat_most | Delivery | 30 days"
            }
          />
          <small className="font-normal text-muted-foreground">
            One limit per line. Comparisons: at_most, at_least, exact, avoid.
          </small>
        </label>
        <Button
          className={cwPrimaryCompactClass}
          type="submit"
          disabled={Boolean(busy) || !connectionId}
        >
          Create case
        </Button>
      </form>

      {cases.length > 0 && (
        <label className={cwFieldLabelClass}>
          Saved cases
          <select
            className={cwInputClass}
            value={selected?.id ?? ""}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            {cases.map((item) => (
              <option key={item.id} value={item.id}>
                {item.counterparty_name} · {item.subject} · {item.state}
              </option>
            ))}
          </select>
        </label>
      )}

      {selected && (
        <div className="gap-4 pt-4 grid border-t border-border">
          <h3 className="m-0 font-semibold text-[15px] text-foreground">
            Case scope
          </h3>
          <dl
            className={`${cwActionDetailsClass} [&>dt]:font-medium [&>dd]:m-0 [&>dd]:[overflow-wrap:anywhere] [&>dd]:whitespace-pre-wrap [&>dt]:text-muted-foreground`}
          >
            <dt>Provider</dt>
            <dd>{selected.provider}</dd>
            <dt>Counterparty</dt>
            <dd>{selected.counterparty_name}</dd>
            <dt>Address</dt>
            <dd>{selected.counterparty_address}</dd>
            <dt>State</dt>
            <dd>{selected.state}</dd>
            <dt>Revision</dt>
            <dd>{selected.revision}</dd>
          </dl>
          <p className={cwFineprintClass}>
            Provider, connection, and counterparty address are immutable.
            Changing them requires a new case.
          </p>

          {selected.state !== "closed" && selected.state !== "cancelled" && (
            <div className="gap-3 grid">
              <label className={cwFieldLabelClass}>
                Subject
                <input
                  className={cwInputClass}
                  value={editSubject}
                  maxLength={300}
                  onChange={(event) => setEditSubject(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Objective
                <textarea
                  className={cwTextareaClass}
                  rows={3}
                  value={editObjective}
                  maxLength={4000}
                  onChange={(event) => setEditObjective(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                User limits
                <textarea
                  className={cwTextareaClass}
                  rows={4}
                  value={editLimits}
                  onChange={(event) => setEditLimits(event.target.value)}
                />
              </label>
              <div className="gap-2.5 flex flex-wrap items-center">
                <Button
                  className={cwSecondaryBtnClass}
                  type="button"
                  disabled={Boolean(busy)}
                  onClick={saveCase}
                >
                  Save strategy
                </Button>
                {selected.state === "active" ? (
                  <Button
                    className={cwSecondaryBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => transition("paused")}
                  >
                    Pause
                  </Button>
                ) : (
                  <Button
                    className={cwSecondaryBtnClass}
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => transition("active")}
                  >
                    Resume
                  </Button>
                )}
                <Button
                  className={cwSecondaryBtnClass}
                  type="button"
                  disabled={Boolean(busy)}
                  onClick={() => transition("closed")}
                >
                  Close
                </Button>
                <Button
                  className={cwTextBtnClass}
                  type="button"
                  disabled={Boolean(busy)}
                  onClick={() => transition("cancelled")}
                >
                  Cancel case
                </Button>
              </div>
            </div>
          )}

          <NegotiationDraftReview
            selected={selected}
            proposalsEnabled={proposalsEnabled}
            promotionEnabled={promotionEnabled}
            busy={busy}
            proposalKind={proposalKind}
            setProposalKind={setProposalKind}
            proposalLanguage={proposalLanguage}
            setProposalLanguage={setProposalLanguage}
            generateProposal={generateProposal}
            promoteProposal={promoteProposal}
            dismissProposal={dismissProposal}
            reviewPromotedAction={reviewPromotedAction}
            recordConfirmedSend={recordConfirmedSend}
          />

          <h3 className="m-0 font-semibold text-[15px] text-foreground">
            Offer history
          </h3>
          {selected.offers.length === 0 ? (
            <p className="m-0 text-[12px] text-muted-foreground">
              No offers recorded yet.
            </p>
          ) : (
            <ol className="m-0 gap-2.5 pl-5 grid text-[12px]">
              {selected.offers.map((item) => (
                <li className="gap-1 grid" key={item.id}>
                  <strong>
                    #{item.sequence} · {item.direction} · {item.kind}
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
                  <small className="text-[11px] text-muted-foreground">
                    {new Date(item.occurred_at).toLocaleString()}
                    {item.external_action_id
                      ? " · confirmed PA-09 action linked"
                      : ""}
                  </small>
                </li>
              ))}
            </ol>
          )}

          {selected.state === "active" && (
            <form
              className="gap-3.5 pt-4 grid border-t border-border"
              onSubmit={addOffer}
            >
              <label className={cwFieldLabelClass}>
                Direction
                <select
                  className={cwInputClass}
                  value={offerDirection}
                  onChange={(event) =>
                    setOfferDirection(event.target.value as "ours" | "theirs")
                  }
                >
                  <option value="theirs">Counterparty</option>
                  <option value="ours">Ours</option>
                </select>
              </label>
              <label className={cwFieldLabelClass}>
                Type
                <select
                  className={cwInputClass}
                  value={offerKind}
                  onChange={(event) =>
                    setOfferKind(event.target.value as typeof offerKind)
                  }
                >
                  <option value="proposal">Proposal</option>
                  <option value="counteroffer">Counteroffer</option>
                  <option value="response">Response</option>
                </select>
              </label>
              <label className={cwFieldLabelClass}>
                Summary
                <textarea
                  className={cwTextareaClass}
                  rows={3}
                  required
                  maxLength={4000}
                  value={offerSummary}
                  onChange={(event) => setOfferSummary(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Terms
                <textarea
                  className={cwTextareaClass}
                  rows={4}
                  value={offerTerms}
                  onChange={(event) => setOfferTerms(event.target.value)}
                  placeholder={"Price=USD 5,100\nDelivery=28 days"}
                />
                <small className="font-normal text-muted-foreground">
                  One term per line as Name=Value.
                </small>
              </label>
              <Button
                className={cwSecondaryBtnClass}
                type="submit"
                disabled={Boolean(busy)}
              >
                Record offer
              </Button>
              <p className={cwFineprintClass}>
                Recording history never sends a message. Binding commitments
                still require the existing immutable action preview and explicit
                approval.
              </p>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
