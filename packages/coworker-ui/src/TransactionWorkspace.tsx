import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  type ExternalAction,
  type RestaurantReservationSurface,
  type TransactionExecutionSurface,
  type TransactionRecord,
  type TransactionSurface,
} from "@rukh/coworker-client";
import RestaurantReservationForm from "./RestaurantReservationForm";
import {
  parseTerms,
  integer,
  localIso,
  localInput,
} from "./features/transactions/transactionDraft";
import { TransactionExecutionEvidence } from "./features/transactions/TransactionExecutionEvidence";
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
    : "This transaction update could not be completed.";

export default function TransactionWorkspace({
  client,
  reviewAction,
}: {
  client: CoworkerClient;
  reviewAction: (action: ExternalAction) => void;
}) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [surface, setSurface] = useState<TransactionSurface | null>(null);
  const [execution, setExecution] =
    useState<TransactionExecutionSurface | null>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [kind, setKind] = useState("reservation");
  const [counterparty, setCounterparty] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [transactionExpiry, setTransactionExpiry] = useState("");

  const [termsText, setTermsText] = useState("");
  const [subtotal, setSubtotal] = useState("0");
  const [tax, setTax] = useState("0");
  const [fees, setFees] = useState("0");
  const [shipping, setShipping] = useState("0");
  const [discount, setDiscount] = useState("0");
  const [providerQuoteId, setProviderQuoteId] = useState("");
  const [quoteExpiry, setQuoteExpiry] = useState("");

  const selected = useMemo(
    () =>
      transactions.find((item) => item.id === selectedId) ??
      transactions[0] ??
      null,
    [transactions, selectedId],
  );

  async function refreshList(signal?: AbortSignal) {
    const value = await client.transactions(signal);
    setEnabled(value.enabled);
    setTransactions(value.transactions);
    setSelectedId((current) => current || value.transactions[0]?.id || "");
  }

  async function refreshSurface(id: string) {
    const [value, executionValue] = await Promise.all([
      client.transaction(id),
      client.transactionExecution(id),
    ]);
    setSurface(value);
    setExecution(executionValue);
    setTransactions((previous) =>
      [
        value.transaction,
        ...previous.filter((item) => item.id !== value.transaction.id),
      ].sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
    );
    setSelectedId(id);
  }

  useEffect(() => {
    const controller = new AbortController();
    refreshList(controller.signal).catch((failure) => {
      if (!controller.signal.aborted) {
        setEnabled(false);
        setError(errorMessage(failure));
      }
    });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    const id = selected?.id;
    if (!id || enabled !== true) {
      setSurface(null);
      setExecution(null);
      return;
    }
    const controller = new AbortController();
    Promise.all([
      client.transaction(id, controller.signal),
      client.transactionExecution(id, controller.signal),
    ])
      .then(([value, executionValue]) => {
        if (!controller.signal.aborted) {
          setSurface(value);
          setExecution(executionValue);
        }
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError(errorMessage(failure));
      });
    return () => controller.abort();
  }, [client, enabled, selected?.id, selected?.revision]);

  useEffect(() => {
    if (!surface) return;
    setCurrency(surface.transaction.currency ?? "USD");
    if (!surface.terms) {
      setTermsText("");
      setSubtotal("0");
      setTax("0");
      setFees("0");
      setShipping("0");
      setDiscount("0");
      setProviderQuoteId("");
      setQuoteExpiry("");
      return;
    }
    setTermsText(
      surface.terms.terms
        .map((term) => `${term.name}=${term.value}`)
        .join("\n"),
    );
    setSubtotal(String(surface.terms.price.subtotal_minor));
    setTax(String(surface.terms.price.tax_minor));
    setFees(String(surface.terms.price.fees_minor));
    setShipping(String(surface.terms.price.shipping_minor));
    setDiscount(String(surface.terms.price.discount_minor));
    setProviderQuoteId(surface.terms.provider_quote_id ?? "");
    setQuoteExpiry(localInput(surface.terms.quote_expires_at));
  }, [
    surface?.transaction.id,
    surface?.transaction.revision,
    surface?.terms?.terms_sha256,
  ]);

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

  async function reservationCreated(value: RestaurantReservationSurface) {
    setTransactions((previous) => [
      value.transaction,
      ...previous.filter((item) => item.id !== value.transaction.id),
    ]);
    setSelectedId(value.transaction.id);
    setSurface(value);
    setExecution({
      transaction: value.transaction,
      link: null,
      evidence: [],
      reconciliation: { available: false },
    });
    setNotice(
      "Exact no-payment OpenTable availability found. Review the provider-managed terms; no table has been booked.",
    );
  }

  async function createTransaction(event: FormEvent) {
    event.preventDefault();
    await run("create", async () => {
      const value = await client.createTransaction(
        {
          transaction_kind: kind,
          counterparty,
          currency: currency || null,
          expires_at: transactionExpiry ? localIso(transactionExpiry) : null,
        },
        crypto.randomUUID(),
      );
      setTransactions((previous) => [
        value,
        ...previous.filter((item) => item.id !== value.id),
      ]);
      setSelectedId(value.id);
      setCounterparty("");
      setTransactionExpiry("");
      setNotice(
        "Transaction draft created for review only. No provider action was created.",
      );
    });
  }

  async function replaceTerms(event: FormEvent) {
    event.preventDefault();
    if (!surface) return;
    await run("terms", async () => {
      const subtotalMinor = integer(subtotal, "Subtotal");
      const taxMinor = integer(tax, "Tax");
      const feesMinor = integer(fees, "Fees");
      const shippingMinor = integer(shipping, "Shipping");
      const discountMinor = integer(discount, "Discount");
      const totalMinor =
        subtotalMinor + taxMinor + feesMinor + shippingMinor - discountMinor;
      if (totalMinor < 0)
        throw new Error("Discount cannot make the total negative.");
      const quotedAt = new Date().toISOString();
      const saved = await client.replaceTransactionTerms(
        surface.transaction.id,
        surface.transaction.revision,
        {
          terms: parseTerms(termsText),
          price: {
            currency: currency.toUpperCase(),
            subtotal_minor: subtotalMinor,
            tax_minor: taxMinor,
            fees_minor: feesMinor,
            shipping_minor: shippingMinor,
            discount_minor: discountMinor,
            total_minor: totalMinor,
          },
          provider_quote_id: providerQuoteId || null,
          quoted_at: quotedAt,
          quote_expires_at: localIso(quoteExpiry),
        },
      );
      setTransactions((previous) => [
        saved.transaction,
        ...previous.filter((item) => item.id !== saved.transaction.id),
      ]);
      await refreshSurface(saved.transaction.id);
      setNotice(
        "Exact terms saved. Any earlier review was invalidated and a fresh review is required.",
      );
    });
  }

  async function startReview() {
    if (!surface) return;
    await run("review", async () => {
      const value = await client.startTransactionReview(
        surface.transaction.id,
        surface.transaction.revision,
      );
      setTransactions((previous) => [
        value,
        ...previous.filter((item) => item.id !== value.id),
      ]);
      await refreshSurface(value.id);
      setNotice(
        "Review started. Verify the exact terms and hash before confirming.",
      );
    });
  }

  async function confirmReview() {
    const current = surface;
    const terms = current?.terms;
    if (!current || !terms) return;
    await run("confirm", async () => {
      const value = await client.confirmTransactionReview(
        current.transaction.id,
        current.transaction.revision,
        terms.terms_sha256,
      );
      setTransactions((previous) => [
        value.transaction,
        ...previous.filter((item) => item.id !== value.transaction.id),
      ]);
      await refreshSurface(value.transaction.id);
      setNotice(
        "Exact terms reviewed and confirmed. No external action was approved or executed.",
      );
    });
  }

  async function prepareRestaurantAction() {
    if (
      !surface ||
      surface.transaction.provider !== "opentable" ||
      surface.transaction.transaction_kind !== "restaurant_reservation" ||
      surface.transaction.state !== "awaiting_approval" ||
      !surface.terms
    )
      return;
    await run("prepare-reservation", async () => {
      const value = await client.prepareRestaurantReservationAction(
        surface.transaction.id,
        surface.transaction.revision,
        surface.terms!.terms_sha256,
      );
      await refreshSurface(surface.transaction.id);
      setNotice(
        "Reservation action prepared from the exact reviewed terms. Final OpenTable approval is still required.",
      );
      reviewAction(value.action);
    });
  }

  async function cancelTransaction() {
    if (!surface) return;
    await run("cancel", async () => {
      const value = await client.cancelTransaction(
        surface.transaction.id,
        surface.transaction.revision,
      );
      setTransactions((previous) => [
        value,
        ...previous.filter((item) => item.id !== value.id),
      ]);
      await refreshSurface(value.id);
      setNotice("Transaction review cancelled. No provider action occurred.");
    });
  }

  async function syncExecution() {
    if (!surface || !execution?.link) return;
    const transactionId = surface.transaction.id;
    await run("sync-execution", async () => {
      await client.syncTransactionExecution(transactionId);
      await refreshSurface(transactionId);
      setNotice(
        "Linked action status synchronized from Shuddho's local action ledger. No provider call was made.",
      );
    });
  }

  async function reconcileExecution() {
    if (!surface || execution?.reconciliation.available !== true) return;
    const transactionId = surface.transaction.id;
    await run("reconcile-execution", async () => {
      await client.reconcileTransaction(transactionId);
      await refreshSurface(transactionId);
      setNotice(
        "Read-only provider reconciliation completed. Shuddho did not repeat the external mutation.",
      );
    });
  }

  if (enabled === null)
    return (
      <section className={cwCardClass}>
        <p className="m-0 text-[13px] text-muted-foreground">
          Loading transactions…
        </p>
      </section>
    );
  if (!enabled)
    return (
      <section className={`${cwCardClass} gap-2 grid`}>
        <h2 className="m-0 font-semibold text-[18px] text-foreground">
          Transactions
        </h2>
        <p className="m-0 text-[13px] text-muted-foreground">
          Transaction review is not enabled in this deployment.
        </p>
        {error && <p className={cwErrorClass}>{error}</p>}
      </section>
    );

  const editable =
    surface &&
    surface.transaction.provider === "internal" &&
    ["draft", "terms_ready", "awaiting_review", "awaiting_approval"].includes(
      surface.transaction.state,
    );
  const cancellable =
    surface &&
    ![
      "cancelled",
      "expired",
      "confirmed",
      "failed",
      "outcome_unknown",
    ].includes(surface.transaction.state);

  return (
    <section
      className={`${cwCardClass} gap-5 grid`}
      aria-label="Transaction review"
    >
      <div className="cw-card-title">
        <div>
          <span className={cwEyebrowClass}>Transactions</span>
          <h2 className="m-0 mt-1 font-semibold font-display text-[20px] text-foreground">
            Review exact transaction terms
          </h2>
          <p className="m-0 mt-1 text-[13px] text-muted-foreground">
            Business intent and human review only. Provider execution remains a
            separate approved ExternalAction.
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

      <RestaurantReservationForm
        client={client}
        onCreated={(value) => void reservationCreated(value)}
      />

      <form
        className="gap-3.5 pt-4 grid border-t border-border"
        onSubmit={createTransaction}
      >
        <h3 className="m-0 font-semibold text-[15px] text-foreground">
          New review record
        </h3>
        <label className={cwFieldLabelClass}>
          Transaction type
          <input
            className={cwInputClass}
            value={kind}
            required
            pattern="[a-z][a-z0-9_]*"
            maxLength={40}
            onChange={(event) => setKind(event.target.value.toLowerCase())}
          />
        </label>
        <label className={cwFieldLabelClass}>
          Counterparty
          <input
            className={cwInputClass}
            value={counterparty}
            required
            maxLength={300}
            onChange={(event) => setCounterparty(event.target.value)}
          />
        </label>
        <label className={cwFieldLabelClass}>
          Currency
          <input
            className={cwInputClass}
            value={currency}
            required
            minLength={3}
            maxLength={3}
            onChange={(event) => setCurrency(event.target.value.toUpperCase())}
          />
        </label>
        <label className={cwFieldLabelClass}>
          Optional transaction expiry
          <input
            className={cwInputClass}
            type="datetime-local"
            value={transactionExpiry}
            onChange={(event) => setTransactionExpiry(event.target.value)}
          />
        </label>
        <Button
          className={cwPrimaryCompactClass}
          type="submit"
          disabled={Boolean(busy)}
        >
          Create review record
        </Button>
        <p className={cwFineprintClass}>
          This creates an internal review record only. It cannot select a
          connected provider or create an external action.
        </p>
      </form>

      {transactions.length > 0 && (
        <label className={cwFieldLabelClass}>
          Saved transactions
          <select
            className={cwInputClass}
            value={selected?.id ?? ""}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            {transactions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.counterparty ?? item.transaction_kind} · {item.state} · r
                {item.revision}
              </option>
            ))}
          </select>
        </label>
      )}

      {surface && (
        <div className="gap-4 pt-4 grid border-t border-border">
          <h3 className="m-0 font-semibold text-[15px] text-foreground">
            Current scope
          </h3>
          <dl
            className={`${cwActionDetailsClass} [&>dt]:font-medium [&>dd]:m-0 [&>dd]:[overflow-wrap:anywhere] [&>dd]:whitespace-pre-wrap [&>dt]:text-muted-foreground`}
          >
            <dt>Type</dt>
            <dd>{surface.transaction.transaction_kind}</dd>
            <dt>Counterparty</dt>
            <dd>{surface.transaction.counterparty}</dd>
            <dt>State</dt>
            <dd>{surface.transaction.state}</dd>
            <dt>Revision</dt>
            <dd>{surface.transaction.revision}</dd>
            <dt>Currency</dt>
            <dd>{surface.transaction.currency ?? "Not set"}</dd>
            <dt>Execution</dt>
            <dd>
              {surface.transaction.provider === "opentable"
                ? "Separate OpenTable ExternalAction approval required"
                : "Not available in this review surface"}
            </dd>
          </dl>

          {editable && (
            <form
              className="gap-3.5 pt-4 grid border-t border-border"
              onSubmit={replaceTerms}
            >
              <h3 className="m-0 font-semibold text-[15px] text-foreground">
                Exact final terms
              </h3>
              <label className={cwFieldLabelClass}>
                Terms
                <textarea
                  className={cwTextareaClass}
                  rows={5}
                  required
                  value={termsText}
                  onChange={(event) => setTermsText(event.target.value)}
                  placeholder={
                    "Room=Deluxe room\nCancellation=Free until 24 hours before arrival"
                  }
                />
                <small className="font-normal text-muted-foreground">
                  One exact term per line as Name=Value.
                </small>
              </label>
              <p className={cwFineprintClass}>
                Money is entered as integer minor units to avoid floating-point
                ambiguity. For USD, 12500 means USD 125.00.
              </p>
              <label className={cwFieldLabelClass}>
                Subtotal (minor units)
                <input
                  className={cwInputClass}
                  inputMode="numeric"
                  value={subtotal}
                  onChange={(event) => setSubtotal(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Tax (minor units)
                <input
                  className={cwInputClass}
                  inputMode="numeric"
                  value={tax}
                  onChange={(event) => setTax(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Fees (minor units)
                <input
                  className={cwInputClass}
                  inputMode="numeric"
                  value={fees}
                  onChange={(event) => setFees(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Shipping (minor units)
                <input
                  className={cwInputClass}
                  inputMode="numeric"
                  value={shipping}
                  onChange={(event) => setShipping(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Discount (minor units)
                <input
                  className={cwInputClass}
                  inputMode="numeric"
                  value={discount}
                  onChange={(event) => setDiscount(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Provider quote ID (optional)
                <input
                  className={cwInputClass}
                  value={providerQuoteId}
                  maxLength={255}
                  onChange={(event) => setProviderQuoteId(event.target.value)}
                />
              </label>
              <label className={cwFieldLabelClass}>
                Quote expires
                <input
                  className={cwInputClass}
                  type="datetime-local"
                  required
                  value={quoteExpiry}
                  onChange={(event) => setQuoteExpiry(event.target.value)}
                />
              </label>
              <Button
                className={cwSecondaryBtnClass}
                type="submit"
                disabled={Boolean(busy)}
              >
                Save exact terms
              </Button>
            </form>
          )}

          {surface.terms && (
            <div className="gap-2.5 pt-4 grid border-t border-border">
              <h3 className="m-0 font-semibold text-[15px] text-foreground">
                Review binding
              </h3>
              <dl
                className={`${cwActionDetailsClass} [&>dt]:font-medium [&>dd]:m-0 [&>dd]:[overflow-wrap:anywhere] [&>dd]:whitespace-pre-wrap [&>dt]:text-muted-foreground`}
              >
                <dt>Total</dt>
                <dd>
                  {surface.terms.total_minor} {surface.terms.currency} minor
                  units
                </dd>
                <dt>Quote expires</dt>
                <dd>
                  {new Date(surface.terms.quote_expires_at).toLocaleString()}
                </dd>
                <dt>Terms revision</dt>
                <dd>{surface.terms.revision}</dd>
                <dt>Terms SHA-256</dt>
                <dd>
                  <code className="rounded px-1.5 py-0.5 bg-muted font-mono text-[11px]">
                    {surface.terms.terms_sha256}
                  </code>
                </dd>
              </dl>
              <ul className="m-0 gap-1 pl-5 grid text-[12px] text-foreground">
                {surface.terms.terms.map((term) => (
                  <li key={term.name}>
                    <strong>{term.name}:</strong> {term.value}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="gap-2.5 flex flex-wrap items-center">
            {surface.transaction.state === "terms_ready" && (
              <Button
                className={cwSecondaryBtnClass}
                type="button"
                disabled={Boolean(busy)}
                onClick={startReview}
              >
                Start review
              </Button>
            )}
            {surface.transaction.state === "awaiting_review" &&
              surface.terms && (
                <Button
                  className={cwPrimaryCompactClass}
                  type="button"
                  disabled={Boolean(busy)}
                  onClick={confirmReview}
                >
                  Confirm this exact hash
                </Button>
              )}
            {cancellable && (
              <Button
                className={cwTextBtnClass}
                type="button"
                disabled={Boolean(busy)}
                onClick={cancelTransaction}
              >
                Cancel transaction review
              </Button>
            )}
          </div>
          {surface.transaction.state === "awaiting_approval" &&
            surface.transaction.provider === "opentable" &&
            !execution?.link && (
              <div className="gap-2.5 grid">
                <p className={cwNoticeClass}>
                  Human review is confirmed. Preparing the reservation creates
                  one immutable OpenTable ExternalAction; it still will not book
                  until you approve that action separately.
                </p>
                <Button
                  className={cwPrimaryCompactClass}
                  type="button"
                  disabled={Boolean(busy) || !surface.terms}
                  onClick={() => void prepareRestaurantAction()}
                >
                  {busy === "prepare-reservation"
                    ? "Preparing…"
                    : "Prepare reservation for final approval"}
                </Button>
              </div>
            )}
          {surface.transaction.state === "awaiting_approval" &&
            surface.transaction.provider !== "opentable" && (
              <p className={cwNoticeClass}>
                Human review is confirmed. Provider execution requires a
                separately reviewed ExternalAction.
              </p>
            )}

          <TransactionExecutionEvidence
            provider={surface.transaction.provider}
            execution={execution}
            busy={busy}
            syncExecution={syncExecution}
            reconcileExecution={reconcileExecution}
          />

          <h3 className="m-0 font-semibold text-[15px] text-foreground">
            History
          </h3>
          {surface.events.length === 0 ? (
            <p className="m-0 text-[12px] text-muted-foreground">
              No events recorded.
            </p>
          ) : (
            <ol className="m-0 gap-1 pl-5 grid text-[12px] text-muted-foreground">
              {surface.events.map((event) => (
                <li key={event.sequence}>
                  #{event.sequence} · {event.event_type} · {event.state} ·
                  revision {event.revision}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </section>
  );
}
