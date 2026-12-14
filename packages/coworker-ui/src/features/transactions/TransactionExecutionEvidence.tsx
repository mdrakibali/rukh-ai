import { Button } from "@rukh/design-system";
import type {
  TransactionExecutionSurface,
  TransactionRecord,
} from "@rukh/coworker-client";
import {
  cwActionDetailsClass,
  cwFineprintClass,
  cwSecondaryBtnClass,
} from "../../uiClasses";

export function TransactionExecutionEvidence({
  provider,
  execution,
  busy,
  syncExecution,
  reconcileExecution,
}: {
  provider: TransactionRecord["provider"];
  execution: TransactionExecutionSurface | null;
  busy: string;
  syncExecution(): Promise<void>;
  reconcileExecution(): Promise<void>;
}) {
  return (
    <>
      <h3 className="m-0 font-semibold text-[15px] text-foreground">
        Execution evidence
      </h3>
      {!execution?.link ? (
        <p className="m-0 text-[12px] text-muted-foreground">
          No ExternalAction execution attempt is linked to this transaction.
        </p>
      ) : (
        <div className="gap-3 grid">
          <dl
            className={`${cwActionDetailsClass} [&>dt]:font-medium [&>dd]:m-0 [&>dd]:[overflow-wrap:anywhere] [&>dd]:whitespace-pre-wrap [&>dt]:text-muted-foreground`}
          >
            <dt>Provider</dt>
            <dd>{execution.link.provider}</dd>
            <dt>Action kind</dt>
            <dd>{execution.link.action_kind}</dd>
            <dt>ExternalAction</dt>
            <dd>
              <code className="rounded px-1.5 py-0.5 bg-muted font-mono text-[11px]">
                {execution.link.external_action_id}
              </code>
            </dd>
            <dt>Bound transaction revision</dt>
            <dd>{execution.link.transaction_revision}</dd>
            <dt>Bound terms revision</dt>
            <dd>{execution.link.terms_revision}</dd>
            <dt>Terms SHA-256</dt>
            <dd>
              <code className="rounded px-1.5 py-0.5 bg-muted font-mono text-[11px]">
                {execution.link.terms_sha256}
              </code>
            </dd>
            <dt>Preview SHA-256</dt>
            <dd>
              <code className="rounded px-1.5 py-0.5 bg-muted font-mono text-[11px]">
                {execution.link.preview_hash}
              </code>
            </dd>
          </dl>
          <div className="gap-2.5 flex flex-wrap items-center">
            <Button
              className={cwSecondaryBtnClass}
              type="button"
              disabled={Boolean(busy)}
              onClick={syncExecution}
            >
              Sync linked status
            </Button>
            {execution.reconciliation.available && (
              <Button
                className={cwSecondaryBtnClass}
                type="button"
                disabled={Boolean(busy)}
                onClick={reconcileExecution}
              >
                Check provider receipt
              </Button>
            )}
          </div>
          <p className={cwFineprintClass}>
            {provider === "opentable"
              ? "Sync reads Shuddho's existing ExternalAction ledger. If an OpenTable booking result is uncertain, TX-06 does not retry or automatically reconcile it; verify the provider manually."
              : "Sync reads Shuddho's existing ExternalAction ledger. Provider reconciliation, when available, is read-only and never resends the mutation."}
          </p>
          {execution.evidence.length === 0 ? (
            <p className="m-0 text-[12px] text-muted-foreground">
              No execution observations recorded yet.
            </p>
          ) : (
            <ol className="m-0 gap-1 pl-5 grid text-[12px] text-muted-foreground">
              {execution.evidence.map((item) => (
                <li key={item.id}>
                  #{item.sequence} · {item.action_state} · transaction r
                  {item.transaction_revision}
                  {item.receipt_sha256 ? (
                    <>
                      {" "}
                      · receipt{" "}
                      <code className="rounded px-1.5 py-0.5 bg-muted font-mono text-[11px]">
                        {item.receipt_sha256}
                      </code>
                    </>
                  ) : null}
                  {item.error_code ? <> · {item.error_code}</> : null}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </>
  );
}
