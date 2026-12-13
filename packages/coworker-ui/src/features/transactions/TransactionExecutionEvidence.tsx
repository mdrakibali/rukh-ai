import type { TransactionExecutionSurface, TransactionRecord } from "@rukh/coworker-client";

export function TransactionExecutionEvidence({ provider, execution, busy, syncExecution, reconcileExecution }: {
  provider: TransactionRecord["provider"];
  execution: TransactionExecutionSurface | null;
  busy: string;
  syncExecution(): Promise<void>;
  reconcileExecution(): Promise<void>;
}) {
  return <>
    <h3>Execution evidence</h3>
    {!execution?.link ? <p>No ExternalAction execution attempt is linked to this transaction.</p> : <div>
      <dl className="cw-action-details">
        <dt>Provider</dt><dd>{execution.link.provider}</dd>
        <dt>Action kind</dt><dd>{execution.link.action_kind}</dd>
        <dt>ExternalAction</dt><dd><code>{execution.link.external_action_id}</code></dd>
        <dt>Bound transaction revision</dt><dd>{execution.link.transaction_revision}</dd>
        <dt>Bound terms revision</dt><dd>{execution.link.terms_revision}</dd>
        <dt>Terms SHA-256</dt><dd><code>{execution.link.terms_sha256}</code></dd>
        <dt>Preview SHA-256</dt><dd><code>{execution.link.preview_hash}</code></dd>
      </dl>
      <button className="cw-secondary" type="button" disabled={Boolean(busy)} onClick={syncExecution}>Sync linked status</button>
      {execution.reconciliation.available && <button className="cw-secondary" type="button" disabled={Boolean(busy)} onClick={reconcileExecution}>Check provider receipt</button>}
      <p className="cw-fineprint">{provider === "opentable" ? "Sync reads Shuddho's existing ExternalAction ledger. If an OpenTable booking result is uncertain, TX-06 does not retry or automatically reconcile it; verify the provider manually." : "Sync reads Shuddho's existing ExternalAction ledger. Provider reconciliation, when available, is read-only and never resends the mutation."}</p>
      {execution.evidence.length === 0 ? <p>No execution observations recorded yet.</p> : <ol>
        {execution.evidence.map(item => <li key={item.id}>
          #{item.sequence} · {item.action_state} · transaction r{item.transaction_revision}
          {item.receipt_sha256 ? <> · receipt <code>{item.receipt_sha256}</code></> : null}
          {item.error_code ? <> · {item.error_code}</> : null}
        </li>)}
      </ol>}
    </div>}

  </>;
}
