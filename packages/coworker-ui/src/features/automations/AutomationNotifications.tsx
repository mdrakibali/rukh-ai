import type {
  AgentNotification,
  BrowserPushConfig,
  NotificationDigest,
  NotificationPreferences,
} from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwAgentRunClass,
  cwFineprintClass,
  cwHistoryItemBtnClass,
  cwHistoryListClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "../../uiClasses";
export function AutomationNotifications({
  notificationPreferences,
  browserPushDeviceActive,
  browserPushConfig,
  busy,
  saveNotificationPreference,
  setBrowserPush,
  groupNotices,
  setGroupNotices,
  digests,
  notifications,
  markRead,
  markDigestRead,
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
  return (
    <>
      <div className="cw-history-title gap-3 flex items-center justify-between">
        <h2 className="m-0 font-semibold text-[14px] text-foreground">
          Notifications
        </h2>
      </div>
      {notificationPreferences && (
        <div className={`${cwAgentRunClass} gap-2.5 grid`}>
          <strong className="text-[13px] text-foreground">
            In-app notification controls
          </strong>
          <label className="gap-2 flex items-start text-[12px] text-foreground">
            <input
              className="mt-0.5"
              type="checkbox"
              checked={notificationPreferences.in_app_enabled}
              disabled={Boolean(busy)}
              onChange={(event) =>
                saveNotificationPreference({
                  ...notificationPreferences,
                  in_app_enabled: event.target.checked,
                  browser_push_enabled: event.target.checked
                    ? notificationPreferences.browser_push_enabled
                    : false,
                })
              }
            />{" "}
            Show personal-agent notifications in Shuddho
          </label>
          <label className="gap-2 flex items-start text-[12px] text-foreground">
            <input
              className="mt-0.5"
              type="checkbox"
              checked={notificationPreferences.automation_updates_enabled}
              disabled={
                Boolean(busy) || !notificationPreferences.in_app_enabled
              }
              onChange={(event) =>
                saveNotificationPreference({
                  ...notificationPreferences,
                  automation_updates_enabled: event.target.checked,
                })
              }
            />{" "}
            Scheduled-work updates
          </label>
          <label className="gap-2 flex items-start text-[12px] text-foreground">
            <input
              className="mt-0.5"
              type="checkbox"
              checked={
                notificationPreferences.browser_push_enabled &&
                browserPushDeviceActive
              }
              disabled={
                Boolean(busy) ||
                !notificationPreferences.in_app_enabled ||
                (!browserPushConfig?.enabled && !browserPushDeviceActive)
              }
              onChange={(event) => setBrowserPush(event.target.checked)}
            />{" "}
            Browser notifications on this account and device
          </label>
          {!browserPushConfig?.enabled && (
            <p className={cwFineprintClass}>
              Browser Push delivery is currently disabled by deployment policy.
              Existing consent can still be revoked.
            </p>
          )}
          {notificationPreferences.browser_push_enabled &&
            !browserPushConfig?.enabled &&
            !browserPushDeviceActive && (
              <Button
                className={cwTextBtnClass}
                type="button"
                disabled={Boolean(busy)}
                onClick={() =>
                  saveNotificationPreference({
                    ...notificationPreferences,
                    browser_push_enabled: false,
                  })
                }
              >
                Turn off Browser Push for this account
              </Button>
            )}
          {notificationPreferences.browser_push_enabled &&
            browserPushConfig?.enabled &&
            !browserPushDeviceActive && (
              <p className={cwFineprintClass}>
                Browser Push is allowed for this account, but this browser is
                not registered yet. Enable the checkbox to add this device.
              </p>
            )}
          <p className={cwFineprintClass}>
            Browser Push requires separate account consent plus browser
            permission. Push messages use generic text; open Shuddho to review
            the actual notice. Turning notifications off never pauses goals or
            automations.
          </p>
        </div>
      )}
      <label className="cw-digest-toggle gap-2 flex items-center text-[12px] text-foreground">
        <input
          type="checkbox"
          checked={groupNotices}
          onChange={(event) => setGroupNotices(event.target.checked)}
        />{" "}
        Group suggestion notices into digests
      </label>
      <p className={cwFineprintClass}>
        Groups contain up to ten delivered notices from the same six-hour
        period. Expand a group to review each notice.
      </p>
      {groupNotices ? (
        digests.length === 0 ? (
          <p className={cwFineprintClass}>
            No available digests. Notices may have expired or their source
            access may have changed.
          </p>
        ) : (
          <div className="cw-history">
            <ul className={cwHistoryListClass}>
              {digests.map((item) => (
                <li
                  className="p-3 border-b border-border last:border-b-0"
                  key={item.id}
                >
                  <div
                    className={`${cwAgentRunClass} cw-notification-digest gap-2.5 p-1 grid border-0 shadow-none`}
                  >
                    <details>
                      <summary className="gap-2 flex cursor-pointer items-center justify-between text-[13px]">
                        <strong>{item.title}</strong>
                        <small className="text-[11px] text-muted-foreground">
                          {item.unread_count} unread ·{" "}
                          {new Date(item.latest_at).toLocaleString()}
                        </small>
                      </summary>
                      <ul className="cw-digest-members m-0 mt-2.5 gap-2 p-0 grid list-none">
                        {item.notifications.map((member) => (
                          <li
                            className="gap-1 p-2.5 grid rounded-lg border border-border bg-surface-raised text-[12px]"
                            key={member.id}
                          >
                            <strong>{member.title}</strong>
                            <p className="m-0 text-muted-foreground">
                              {member.message}
                            </p>
                            <small className="text-[11px] text-muted-foreground">
                              {new Date(member.visible_at).toLocaleString()} ·{" "}
                              {member.state}
                            </small>
                            {member.state !== "read" && (
                              <Button
                                className={cwTextBtnClass}
                                disabled={Boolean(busy)}
                                onClick={() =>
                                  markRead(member, member.read_digest_id)
                                }
                              >
                                Mark as read
                              </Button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </details>
                    <Button
                      className={cwSecondaryBtnClass}
                      disabled={Boolean(busy) || item.unread_count === 0}
                      onClick={() => markDigestRead(item)}
                    >
                      {item.unread_count === 0
                        ? "All read"
                        : "Mark digest as read"}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )
      ) : notifications.length === 0 ? (
        <p className={cwFineprintClass}>
          No delivered in-app notifications yet.
        </p>
      ) : (
        <div className="cw-history">
          <ul className={cwHistoryListClass}>
            {notifications.map((item) => (
              <li
                className="border-b border-border last:border-b-0"
                key={item.id}
              >
                <Button
                  className={cwHistoryItemBtnClass}
                  type="button"
                  disabled={Boolean(busy)}
                  onClick={() => markRead(item)}
                >
                  <div className="min-w-0 gap-0.5 grid">
                    <strong className="text-[13px] text-foreground">
                      {item.title}
                    </strong>
                    <small className="text-[11px] text-muted-foreground">
                      {item.message} ·{" "}
                      {new Date(item.created_at).toLocaleString()} ·{" "}
                      {item.state}
                    </small>
                  </div>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
