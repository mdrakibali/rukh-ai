import type { ConnectedAccount, ConnectorReadGrant } from "@rukh/coworker-client";
import { cwFieldsetClass, cwFineprintClass, cwSecondaryBtnClass, cwTextBtnClass } from "../../uiClasses";

export function AgentReadGrants({
  connections, readGrants, selectedReadGrants, selectGrant, busy, authorizeRead, syncRead, enableReadUpdates, revokeRead,
}: {
  connections: ConnectedAccount[];
  readGrants: ConnectorReadGrant[];
  selectedReadGrants: string[];
  selectGrant(id: string, checked: boolean): void;
  busy: string;
  authorizeRead(connection: ConnectedAccount): Promise<void>;
  syncRead(grant: ConnectorReadGrant): Promise<void>;
  enableReadUpdates(grant: ConnectorReadGrant): Promise<void>;
  revokeRead(grant: ConnectorReadGrant): Promise<void>;
}) {
  return connections.some(item => (item.provider === "google" || item.provider === "microsoft") && (item.capability === "email_read" || item.capability === "calendar_read")) || readGrants.length > 0 ? <fieldset className={cwFieldsetClass}><legend className="px-1 font-semibold text-foreground">Connected read context (optional)</legend>
            {connections.filter(item => (item.provider === "google" || item.provider === "microsoft") && (item.capability === "email_read" || item.capability === "calendar_read")).map(connection => {
              const grant = readGrants.find(item => item.connection_id === connection.id);
              const label = connection.capability === "email_read"
                ? (connection.provider === "google" ? "Gmail read context" : "Outlook read context")
                : (connection.provider === "google" ? "Google Calendar read context" : "Microsoft Calendar read context");
              return <div className="cw-connection grid gap-2 rounded-lg border border-border bg-surface-raised p-2.5" key={connection.id}><div className="grid gap-0.5"><strong>{label}</strong><small className="text-[11px] text-muted-foreground">{connection.email} · provider content is untrusted data</small></div>
                {grant ? <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-1.5 font-normal"><input type="checkbox" checked={selectedReadGrants.includes(grant.id)} disabled={!selectedReadGrants.includes(grant.id) && selectedReadGrants.length >= 4} onChange={event => selectGrant(grant.id, event.target.checked)} /> Use in this run</label>
                  <button type="button" className={cwTextBtnClass} disabled={Boolean(busy)} onClick={() => void syncRead(grant)}>Sync</button>
                  <button type="button" className={cwTextBtnClass} disabled={Boolean(busy)} onClick={() => void enableReadUpdates(grant)}>Enable automatic updates</button>
                  <button type="button" className={cwTextBtnClass} disabled={Boolean(busy)} onClick={() => void revokeRead(grant)}>Revoke Agent access</button>
                </div> : <button type="button" className={cwSecondaryBtnClass} disabled={Boolean(busy)} onClick={() => void authorizeRead(connection)}>Allow Agent context for 7 days</button>}
              </div>;
            })}
            <small className="text-[11px] leading-relaxed text-muted-foreground">OAuth consent connects the account. A separate, revocable read grant controls whether synchronized data may enter Agent context.</small>
          </fieldset> : <p className={cwFineprintClass}>To use connected email or calendar context, connect a Google or Microsoft read source in Actions first.</p>;
}
