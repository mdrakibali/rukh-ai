import type { TransactionExecutionSurface, TransactionRecord } from "@rukh/coworker-client";
import { cwActionDetailsClass, cwFineprintClass, cwSecondaryBtnClass } from "../../uiClasses";

export function TransactionExecutionEvidence({ provider, execution, busy, syncExecution, reconcileExecution }: {
  provider: TransactionRecord["provider"];
  execution: TransactionExecutionSurface | null;
  busy: string;
  syncExecution(): Promise<void>;
  reconcileExecution(): Promise<void>;
}) {
  return <>
    <h3 className="m-0 text-[15px] font-semibold text-foreground">Execution evidence</h3>
    {!execution?.link ? <p className="m-0 text-[12px] text-muted-foreground">No ExternalAction execution attempt is linked to this transaction.</p> : <div className="grid gap-3">
      <dl className={`${cwActionDetailsClass} [&>dt]:font-medium [&>dt]:text-muted-foreground [&>dd]:m-0 [&>dd]:whitespace-pre-wrap [&>dd]:[overflow-wrap:anywhere]`}>
        <dt>Provider</dt><dd>{execution.link.provider}</dd>
        <dt>Action kind</dt><dd>{execution.link.action_kind}</dd>
        <dt>ExternalAction</dt><dd><code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px]">{execution.link.external_action_id}</code></dd>
        <dt>Bound transaction revision</dt><dd>{execution.link.transaction_revision}</dd>
        <dt>Bound terms revision</dt><dd>{execution.link.terms_revision}</dd>
        <dt>Terms SHA-256</dt><dd><code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px]">{execution.link.terms_sha256}</code></dd>
        <dt>Preview SHA-256</dt><dd><code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px]">{execution.link.preview_hash}</code></dd>
      </dl>
      <div className="flex flex-wrap items-center gap-2.5">
        <button className={cwSecondaryBtnClass} type="button" disabled={Boolean(busy)} onClick={syncExecution}>Sync linked status</button>
        {execution.reconciliation.available && <button className={cwSecondaryBtnClass} type="button" disabled={Boolean(busy)} onClick={reconcileExecution}>Check provider receipt</button>}
      </div>
      <p className={cwFineprintClass}>{provider === "opentable" ? "Sync reads Shuddho's existing ExternalAction ledger. If an OpenTable booking result is uncertain, TX-06 does not retry or automatically reconcile it; verify the provider manually." : "Sync reads Shuddho's existing ExternalAction ledger. Provider reconciliation, when available, is read-only and never resends the mutation."}</p>
      {execution.evidence.length === 0 ? <p className="m-0 text-[12px] text-muted-foreground">No execution observations recorded yet.</p> : <ol className="m-0 grid gap-1 pl-5 text-[12px] text-muted-foreground">
        {execution.evidence.map(item => <li key={item.id}>
          #{item.sequence} · {item.action_state} · transaction r{item.transaction_revision}
          {item.receipt_sha256 ? <> · receipt <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px]">{item.receipt_sha256}</code></> : null}
          {item.error_code ? <> · {item.error_code}</> : null}
        </li>)}
      </ol>}
    </div>}

  </>;
}
