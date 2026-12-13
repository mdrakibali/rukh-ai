import type { AgentNotification, BrowserPushConfig, NotificationDigest, NotificationPreferences } from "@rukh/coworker-client";

export function AutomationNotifications({
  notificationPreferences, browserPushDeviceActive, browserPushConfig, busy, saveNotificationPreference, setBrowserPush,
  groupNotices, setGroupNotices, digests, notifications, markRead, markDigestRead,
}: {
  notificationPreferences: NotificationPreferences | null;
  browserPushDeviceActive: boolean;
  browserPushConfig: BrowserPushConfig | null;
  busy: string;
  saveNotificationPreference(value: NotificationPreferences): Promise<void>;
  setBrowserPush(enabled: boolean): Promise<void>;
  groupNotices: boolean;
  setGroupNotices(enabled: boolean): void;
  digests: NotificationDigest[];
  notifications: AgentNotification[];
  markRead(item: AgentNotification, digestId?: string): Promise<void>;
  markDigestRead(item: NotificationDigest): Promise<void>;
}) {
  return <>
    <div className="cw-history-title"><h2>Notifications</h2></div>
    {notificationPreferences && <div className="cw-agent-run">
      <strong>In-app notification controls</strong>
      <label><input type="checkbox"
        checked={notificationPreferences.in_app_enabled}
        disabled={Boolean(busy)}
        onChange={event => saveNotificationPreference({
          ...notificationPreferences,
          in_app_enabled: event.target.checked,
          browser_push_enabled: event.target.checked ? notificationPreferences.browser_push_enabled : false,
        })} /> Show personal-agent notifications in Shuddho</label>
      <label><input type="checkbox"
        checked={notificationPreferences.automation_updates_enabled}
        disabled={Boolean(busy) || !notificationPreferences.in_app_enabled}
        onChange={event => saveNotificationPreference({
          ...notificationPreferences,
          automation_updates_enabled: event.target.checked,
        })} /> Scheduled-work updates</label>
      <label><input type="checkbox"
        checked={notificationPreferences.browser_push_enabled && browserPushDeviceActive}
        disabled={Boolean(busy) || !notificationPreferences.in_app_enabled || (!browserPushConfig?.enabled && !browserPushDeviceActive)}
        onChange={event => setBrowserPush(event.target.checked)} /> Browser notifications on this account and device</label>
      {!browserPushConfig?.enabled && <p className="cw-fineprint">Browser Push delivery is currently disabled by deployment policy. Existing consent can still be revoked.</p>}
      {notificationPreferences.browser_push_enabled && !browserPushConfig?.enabled && !browserPushDeviceActive &&
        <button className="cw-text-button" type="button" disabled={Boolean(busy)} onClick={() => saveNotificationPreference({
          ...notificationPreferences,
          browser_push_enabled: false,
        })}>Turn off Browser Push for this account</button>}
      {notificationPreferences.browser_push_enabled && browserPushConfig?.enabled && !browserPushDeviceActive &&
        <p className="cw-fineprint">Browser Push is allowed for this account, but this browser is not registered yet. Enable the checkbox to add this device.</p>}
      <p className="cw-fineprint">Browser Push requires separate account consent plus browser permission. Push messages use generic text; open Shuddho to review the actual notice. Turning notifications off never pauses goals or automations.</p>
    </div>}
    <label className="cw-digest-toggle"><input type="checkbox" checked={groupNotices} onChange={event => setGroupNotices(event.target.checked)} /> Group suggestion notices into digests</label>
    <p className="cw-fineprint">Groups contain up to ten delivered notices from the same six-hour period. Expand a group to review each notice.</p>
    {groupNotices ? (digests.length === 0 ? <p className="cw-fineprint">No available digests. Notices may have expired or their source access may have changed.</p> :
      <div className="cw-history"><ul>{digests.map(item => <li key={item.id}><div className="cw-agent-run cw-notification-digest">
        <details><summary><strong>{item.title}</strong><small>{item.unread_count} unread · {new Date(item.latest_at).toLocaleString()}</small></summary>
          <ul className="cw-digest-members">{item.notifications.map(member => <li key={member.id}>
            <strong>{member.title}</strong><p>{member.message}</p>
            <small>{new Date(member.visible_at).toLocaleString()} · {member.state}</small>
            {member.state !== "read" && <button className="cw-text-button" disabled={Boolean(busy)} onClick={() => markRead(member, member.read_digest_id)}>Mark as read</button>}
          </li>)}</ul>
        </details>
        <button className="cw-secondary" disabled={Boolean(busy) || item.unread_count === 0} onClick={() => markDigestRead(item)}>{item.unread_count === 0 ? "All read" : "Mark digest as read"}</button>
      </div></li>)}</ul></div>) : (notifications.length === 0 ? <p className="cw-fineprint">No delivered in-app notifications yet.</p> :
    <div className="cw-history"><ul>{notifications.map(item => <li key={item.id}><button type="button" disabled={Boolean(busy)} onClick={() => markRead(item)}><div><strong>{item.title}</strong><small>{item.message} · {new Date(item.created_at).toLocaleString()} · {item.state}</small></div></button></li>)}</ul></div>)}
  </>;
}
