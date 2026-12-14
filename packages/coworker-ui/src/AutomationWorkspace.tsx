import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  type AgentNotification,
  type AutomationHistoryItem,
  type BrowserPushConfig,
  type ConnectorReadGrant,
  type NotificationDigest,
  type NotificationPreferences,
  type PersonalAutomation,
  type PersonalGoal,
} from "@rukh/coworker-client";
import OutputLanguagePicker, {
  outputLanguages,
  validCustomLanguageTag,
} from "./OutputLanguagePicker";

import { AutomationNotifications } from "./features/automations/AutomationNotifications";
import { Button } from "@rukh/design-system";
import {
  cwAgentRunClass,
  cwComposeClass,
  cwEmptyClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFieldLabelClass,
  cwFieldsetClass,
  cwFineprintClass,
  cwHistoryListClass,
  cwInputClass,
  cwLayoutClass,
  cwNoticeClass,
  cwPrimaryBtnClass,
  cwPrimaryCompactClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "./uiClasses";
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const PROACTIVE_TOOLS: {
  id: PersonalAutomation["tool_allowlist"][number];
  label: string;
}[] = [
  { id: "daily_plan.create", label: "Plans" },
  { id: "report.create", label: "Reports" },
  { id: "email.draft", label: "Email drafts" },
  { id: "meeting.prepare", label: "Meeting prep" },
  { id: "document.create", label: "Documents" },
  { id: "career.create", label: "Career documents" },
  { id: "social.draft", label: "Social drafts" },
  { id: "personal_plan.create", label: "Personal plans" },
];
const message = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "This automation action could not finish.";

function futureOneTimeInstant(value: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/.test(
      value,
    ) && Date.parse(value) > Date.now()
  );
}

function applicationServerKey(value: string): ArrayBuffer {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const decoded = atob(
    normalized + "=".repeat((4 - (normalized.length % 4)) % 4),
  );
  const bytes = Uint8Array.from(decoded, (char) => char.charCodeAt(0));
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
}

export default function AutomationWorkspace({
  client,
}: {
  client: CoworkerClient;
}) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [goals, setGoals] = useState<PersonalGoal[]>([]);
  const [automations, setAutomations] = useState<PersonalAutomation[]>([]);
  const [connectorGrants, setConnectorGrants] = useState<ConnectorReadGrant[]>(
    [],
  );
  const [notifications, setNotifications] = useState<AgentNotification[]>([]);
  const [digests, setDigests] = useState<NotificationDigest[]>([]);
  const [groupNotices, setGroupNotices] = useState(false);
  const [notificationPreferences, setNotificationPreferences] =
    useState<NotificationPreferences | null>(null);
  const [browserPushConfig, setBrowserPushConfig] =
    useState<BrowserPushConfig | null>(null);
  const [browserPushDeviceActive, setBrowserPushDeviceActive] = useState(false);
  const [goalId, setGoalId] = useState("");
  const [kind, setKind] = useState<
    | "daily"
    | "weekly"
    | "reminder"
    | "once"
    | "event"
    | "meeting"
    | "email"
    | "deadline"
    | "proactive"
  >("daily");
  const [eventGrantId, setEventGrantId] = useState("");
  const [emailGrantId, setEmailGrantId] = useState("");
  const [meetingGrantId, setMeetingGrantId] = useState("");
  const [meetingEmailGrantIds, setMeetingEmailGrantIds] = useState<string[]>(
    [],
  );
  const [meetingPreparationMinutes, setMeetingPreparationMinutes] =
    useState(30);
  const [briefing, setBriefing] = useState(false);
  const [briefingGrantIds, setBriefingGrantIds] = useState<string[]>([]);
  const [proactiveGrantIds, setProactiveGrantIds] = useState<string[]>([]);
  const [proactiveTools, setProactiveTools] = useState<
    PersonalAutomation["tool_allowlist"]
  >(["daily_plan.create"]);
  const [weekdays, setWeekdays] = useState<string[]>([
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
  ]);
  const [at, setAt] = useState("08:00");
  const [onceAt, setOnceAt] = useState("");
  const [editOnceAt, setEditOnceAt] = useState("");
  const [timezone, setTimezone] = useState(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  );
  const [languageChoice, setLanguageChoice] = useState("en");
  const [customLanguage, setCustomLanguage] = useState("");
  const outputLanguage =
    languageChoice === "custom" ? customLanguage : languageChoice;
  const languageValid =
    languageChoice !== "custom" || validCustomLanguageTag(customLanguage);
  const languageLabel =
    outputLanguages.find(([code]) => code === outputLanguage)?.[1] ??
    outputLanguage;
  const [quiet, setQuiet] = useState(true);
  const [expiresAtLocal, setExpiresAtLocal] = useState(() => {
    const value = new Date(Date.now() + 8 * 24 * 60 * 60 * 1000);
    value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
    return value.toISOString().slice(0, 16);
  });
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [automationHistory, setAutomationHistory] = useState<
    Record<string, AutomationHistoryItem[]>
  >({});
  const [historyOpen, setHistoryOpen] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTime, setEditTime] = useState("08:00");
  const [editPreparationMinutes, setEditPreparationMinutes] = useState(30);
  const createKey = useRef("");
  const [acceptedBriefingSchedule, setAcceptedBriefingSchedule] = useState<
    string | null
  >(null);

  const selectedGoal = useMemo(
    () => goals.find((item) => item.id === goalId) ?? null,
    [goals, goalId],
  );
  const selectedGoalDocumentCount =
    selectedGoal?.authorized_resources.filter(
      (source) => source.kind === "document",
    ).length ?? 0;
  const briefingScopeReady = Boolean(
    selectedGoal?.project_id &&
    selectedGoalDocumentCount >= 1 &&
    selectedGoalDocumentCount <= 5,
  );
  const briefingExpiryTimestamp = expiresAtLocal
    ? new Date(expiresAtLocal).getTime()
    : Number.NaN;
  const briefingExpiryReady =
    Number.isFinite(briefingExpiryTimestamp) &&
    briefingExpiryTimestamp > Date.now();
  const briefingScheduleSnapshot = JSON.stringify([
    selectedGoal?.id,
    selectedGoal?.revision,
    selectedGoal?.project_id,
    selectedGoal?.authorized_resources,
    kind,
    briefing,
    at,
    timezone,
    outputLanguage,
    quiet,
    expiresAtLocal,
    kind === "weekly" ? weekdays : [],
    briefingGrantIds,
  ]);
  const briefingScheduleApproved =
    acceptedBriefingSchedule === briefingScheduleSnapshot;
  const activeConnectorGrants = useMemo(
    () => connectorGrants.filter((item) => item.state === "active"),
    [connectorGrants],
  );
  const activeCalendarGrants = useMemo(
    () =>
      activeConnectorGrants.filter(
        (item) => item.capability === "calendar_read",
      ),
    [activeConnectorGrants],
  );
  const activeEmailGrants = useMemo(
    () =>
      activeConnectorGrants.filter((item) => item.capability === "email_read"),
    [activeConnectorGrants],
  );

  async function currentBrowserPushDevice(signal?: AbortSignal) {
    if (!("serviceWorker" in navigator)) return false;
    const registration = await navigator.serviceWorker.getRegistration("/");
    const subscription = registration
      ? await registration.pushManager.getSubscription()
      : null;
    if (!subscription) return false;
    return (
      await client.browserPushSubscriptionStatus(subscription.endpoint, signal)
    ).active;
  }

  async function reload(signal?: AbortSignal) {
    const [
      goalResult,
      automationResult,
      grantResult,
      notificationResult,
      notificationPreferenceResult,
      digestResult,
      pushConfigResult,
    ] = await Promise.all([
      client.goals(signal),
      client.automations(signal),
      client.connectorReadGrants(signal),
      client.notifications(signal),
      client.notificationPreferences(signal),
      client.notificationDigests(signal),
      client.browserPushConfig(signal),
    ]);
    const activeGoals = goalResult.goals.filter(
      (item) => item.state === "active",
    );
    setGoals(activeGoals);
    setGoalId((value) =>
      activeGoals.some((item) => item.id === value)
        ? value
        : (activeGoals[0]?.id ?? ""),
    );
    setEnabled(automationResult.enabled);
    setAutomations(automationResult.automations);
    const activeGrants = grantResult.enabled
      ? grantResult.grants.filter((item) => item.state === "active")
      : [];
    setConnectorGrants(activeGrants);
    setEventGrantId((value) =>
      activeGrants.some((item) => item.id === value)
        ? value
        : (activeGrants[0]?.id ?? ""),
    );
    const emailGrant = activeGrants.find(
      (item) => item.capability === "email_read",
    );
    setEmailGrantId((value) =>
      activeGrants.some(
        (item) => item.id === value && item.capability === "email_read",
      )
        ? value
        : (emailGrant?.id ?? ""),
    );
    const calendarGrant = activeGrants.find(
      (item) => item.capability === "calendar_read",
    );
    setMeetingGrantId((value) =>
      activeGrants.some(
        (item) => item.id === value && item.capability === "calendar_read",
      )
        ? value
        : (calendarGrant?.id ?? ""),
    );
    setMeetingEmailGrantIds((values) =>
      values.filter((id) =>
        activeGrants.some(
          (item) => item.id === id && item.capability === "email_read",
        ),
      ),
    );
    setBriefingGrantIds((values) =>
      values.filter((id) => activeGrants.some((item) => item.id === id)),
    );
    setProactiveGrantIds((values) =>
      values.filter((id) => activeGrants.some((item) => item.id === id)),
    );
    setNotifications(notificationResult.notifications);
    setDigests(digestResult.digests);
    setNotificationPreferences(notificationPreferenceResult);
    setBrowserPushConfig(pushConfigResult);
    setBrowserPushDeviceActive(await currentBrowserPushDevice(signal));
  }

  useEffect(() => {
    const controller = new AbortController();
    reload(controller.signal).catch((error) => {
      if (!controller.signal.aborted) setError(message(error));
    });
    return () => controller.abort();
  }, [client]);

  function invalidateLanguageReview() {
    setAcceptedBriefingSchedule(null);
    createKey.current = "";
  }

  async function create(event: FormEvent) {
    event.preventDefault();
    if (!selectedGoal || busy) return;
    if (!languageValid) {
      setError("Enter a language code such as pt-BR or zh-Hant.");
      return;
    }
    if (
      (kind === "daily" || kind === "weekly") &&
      briefing &&
      !briefingScopeReady
    ) {
      setError(
        "A project briefing requires an owned project and one to five approved current project documents on the selected goal.",
      );
      return;
    }
    if (
      (kind === "daily" || kind === "weekly") &&
      briefing &&
      !briefingExpiryReady
    ) {
      setError("Choose an explicit future expiry for the recurring briefing.");
      return;
    }
    if (
      (kind === "daily" || kind === "weekly") &&
      briefing &&
      (!briefingScopeReady || !briefingExpiryReady || !briefingScheduleApproved)
    ) {
      setError(
        "Review and approve the exact recurring briefing schedule before saving.",
      );
      return;
    }
    if (kind === "once" && !futureOneTimeInstant(onceAt)) {
      setError(
        "Choose a future ISO timestamp with an explicit UTC offset, for example 2027-01-15T09:00:00+06:00.",
      );
      return;
    }
    if (!createKey.current) createKey.current = crypto.randomUUID();
    const [hour, minute] = at.split(":").map(Number);
    setBusy("create");
    setError("");
    setNotice("");
    try {
      if (kind === "event" && !eventGrantId)
        throw new Error("Choose an active connected read authorization.");
      if (kind === "email" && !emailGrantId)
        throw new Error("Choose an active email read authorization.");
      if (kind === "meeting" && !meetingGrantId)
        throw new Error("Choose an active calendar read authorization.");
      await client.createAutomation(
        {
          goal_id: selectedGoal.id,
          goal_revision: selectedGoal.revision,
          timezone,
          schedule:
            kind === "once"
              ? { kind: "once", run_at: onceAt }
              : kind === "event"
                ? { kind: "event", grant_id: eventGrantId }
                : kind === "email"
                  ? { kind: "event", grant_id: emailGrantId }
                  : kind === "meeting"
                    ? {
                        kind: "meeting",
                        grant_id: meetingGrantId,
                        preparation_minutes: meetingPreparationMinutes,
                        scan_interval_minutes: 15,
                      }
                    : kind === "deadline" ||
                        kind === "proactive" ||
                        kind === "reminder"
                      ? { kind: "daily", hour, minute, weekdays: [] }
                      : {
                          kind,
                          hour,
                          minute,
                          weekdays: kind === "weekly" ? weekdays : [],
                        },
          run_profile:
            kind === "reminder" || kind === "once"
              ? "reminder"
              : kind === "email"
                ? "email"
                : kind === "meeting"
                  ? "meeting"
                  : kind === "deadline"
                    ? "deadline"
                    : kind === "proactive"
                      ? "proactive"
                      : briefing && kind !== "event"
                        ? "briefing"
                        : "goal",
          connector_read_grant_ids:
            kind === "meeting"
              ? meetingEmailGrantIds
              : kind === "proactive"
                ? proactiveGrantIds
                : briefing && (kind === "daily" || kind === "weekly")
                  ? briefingGrantIds
                  : [],
          tool_allowlist: kind === "proactive" ? proactiveTools : [],
          output_language: outputLanguage,
          overlap_policy: "skip",
          catchup_window_seconds: 3600,
          quiet_hours: quiet ? { start: "22:00", end: "07:00" } : null,
          expires_at:
            briefing && (kind === "daily" || kind === "weekly")
              ? new Date(expiresAtLocal).toISOString()
              : null,
        },
        createKey.current,
      );
      createKey.current = "";
      setAcceptedBriefingSchedule(null);
      await reload();
      setNotice(
        kind === "event"
          ? "Automation saved. An authorized connected update can wake one bounded Agent run."
          : kind === "email"
            ? "Email Coworker saved. Authenticated email updates can start one bounded private review; sending still requires explicit approval."
            : kind === "meeting"
              ? "Meeting Coworker saved. Temporal will scan the authorized calendar and prepare upcoming meetings inside the selected window."
              : kind === "deadline"
                ? "Deadline Coworker saved. Temporal will check the reviewed goal at this time and start a recovery plan only when urgency meaningfully changes."
                : kind === "proactive"
                  ? "Goal-driven coworker saved. Each reviewed wake-up is finite and can use only the tools and context you selected."
                  : kind === "once"
                    ? "One-time reminder saved for the reviewed instant. No Agent run will be started."
                    : kind === "reminder"
                      ? "Reminder saved. Temporal will emit exactly one in-app reminder for each admitted due occurrence without starting an Agent run."
                      : briefing
                        ? "Briefing saved. Temporal will start one private bounded briefing at each due time."
                        : "Automation saved. Temporal will reconcile the durable schedule before it can fire.",
      );
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  function triggerSummary(item: PersonalAutomation) {
    const schedule = item.schedule;
    if (schedule.kind === "once") {
      return `one-time reminder · ${new Date(schedule.run_at).toLocaleString(undefined, { timeZone: item.timezone, timeZoneName: "short" })}`;
    }
    if (schedule.kind === "event") {
      const grant = connectorGrants.find(
        (value) => value.id === schedule.grant_id,
      );
      return `connected update · ${grant?.capability ?? "authorized read"} · ${item.timezone}`;
    }
    if (schedule.kind === "meeting") {
      return `meeting preparation · ${schedule.preparation_minutes} min before · ${item.timezone}`;
    }
    return `${schedule.kind} · ${String(schedule.hour).padStart(2, "0")}:${String(schedule.minute).padStart(2, "0")} · ${item.timezone}`;
  }

  async function showHistory(item: PersonalAutomation) {
    if (busy) return;
    if (historyOpen === item.id) {
      setHistoryOpen(null);
      return;
    }
    setBusy("history-" + item.id);
    setError("");
    try {
      const result = await client.automationHistory(item.id);
      setAutomationHistory((previous) => ({
        ...previous,
        [item.id]: result.history,
      }));
      setHistoryOpen(item.id);
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  function beginEdit(item: PersonalAutomation) {
    const schedule = item.schedule;
    if (schedule.kind === "daily" || schedule.kind === "weekly") {
      setEditTime(
        `${String(schedule.hour).padStart(2, "0")}:${String(schedule.minute).padStart(2, "0")}`,
      );
    } else if (schedule.kind === "once") {
      setEditOnceAt(schedule.run_at);
    } else if (schedule.kind === "meeting") {
      setEditPreparationMinutes(schedule.preparation_minutes);
    }
    setEditingId(item.id);
    setError("");
    setNotice("");
  }

  async function saveEdit(item: PersonalAutomation) {
    if (busy) return;
    const schedule = item.schedule;
    let nextSchedule = schedule;
    if (schedule.kind === "daily" || schedule.kind === "weekly") {
      const [hour, minute] = editTime.split(":").map(Number);
      nextSchedule = { ...schedule, hour, minute };
    } else if (schedule.kind === "once") {
      if (!futureOneTimeInstant(editOnceAt)) {
        setError("Choose a future ISO timestamp with an explicit UTC offset.");
        return;
      }
      nextSchedule = { ...schedule, run_at: editOnceAt };
    } else if (schedule.kind === "meeting") {
      nextSchedule = {
        ...schedule,
        preparation_minutes: editPreparationMinutes,
      };
    } else {
      setError(
        "Connected-event source changes require cancelling and creating a newly reviewed automation.",
      );
      return;
    }
    setBusy("edit-" + item.id);
    setError("");
    setNotice("");
    try {
      await client.updateAutomation(item.id, item.revision, {
        schedule: nextSchedule,
      });
      setEditingId(null);
      await reload();
      setNotice("Automation settings updated and queued for reconciliation.");
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  async function toggleQuietHours(item: PersonalAutomation) {
    if (busy) return;
    setBusy("quiet-" + item.id);
    setError("");
    setNotice("");
    try {
      await client.updateAutomation(item.id, item.revision, {
        quiet_hours: item.quiet_hours ? null : { start: "22:00", end: "07:00" },
      });
      await reload();
      setNotice(
        item.quiet_hours
          ? "Quiet hours disabled for this automation."
          : "Quiet hours enabled for this automation.",
      );
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  async function transition(
    item: PersonalAutomation,
    action: "pause" | "resume" | "cancel",
  ) {
    if (busy) return;
    setBusy(item.id);
    setError("");
    setNotice("");
    try {
      await client.transitionAutomation(item.id, item.revision, action);
      await reload();
      setNotice(
        `Automation ${action === "cancel" ? "cancelled" : action + "d"}.`,
      );
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  async function markRead(item: AgentNotification, digestId?: string) {
    if (item.state === "read" || busy) return;
    setBusy(item.id);
    setError("");
    try {
      if (digestId) await client.readNotificationDigest(digestId, [item.id]);
      else await client.readNotification(item.id);
      await reload();
    } catch (error) {
      setError(message(error));
      if (digestId) {
        try {
          await reload();
        } catch {
          /* Keep the action error. */
        }
      }
    } finally {
      setBusy("");
    }
  }

  async function markDigestRead(item: NotificationDigest) {
    if (!item.unread_count || busy) return;
    setBusy(item.id);
    setError("");
    setNotice("");
    try {
      await client.readNotificationDigest(
        item.id,
        item.notifications.map((value) => value.id),
      );
      await reload();
      setNotice("The notices in this digest are marked as read.");
    } catch (error) {
      setError(message(error));
      try {
        await reload();
      } catch {
        /* Keep the original action error visible. */
      }
    } finally {
      setBusy("");
    }
  }

  async function setBrowserPush(nextEnabled: boolean) {
    if (busy || !notificationPreferences) return;
    setBusy("browser-push");
    setError("");
    setNotice("");
    try {
      if (!nextEnabled) {
        const registration =
          "serviceWorker" in navigator
            ? await navigator.serviceWorker.getRegistration("/")
            : undefined;
        const subscription = registration
          ? await registration.pushManager.getSubscription()
          : null;
        if (subscription) {
          await client.deactivateBrowserPushSubscription(subscription.endpoint);
          await subscription.unsubscribe();
        }
        const saved = await client.saveNotificationPreferences({
          ...notificationPreferences,
          browser_push_enabled: false,
        });
        setNotificationPreferences(saved);
        setBrowserPushDeviceActive(false);
        setNotice("Browser notifications are off for this account.");
        return;
      }
      if (
        !browserPushConfig?.enabled ||
        !browserPushConfig.application_server_key
      ) {
        throw new Error(
          "Browser notifications are not enabled in this deployment yet.",
        );
      }
      if (
        !("serviceWorker" in navigator) ||
        !("PushManager" in window) ||
        !("Notification" in window)
      ) {
        throw new Error("This browser does not support Web Push.");
      }
      const permission = await Notification.requestPermission();
      if (permission !== "granted")
        throw new Error("Browser notification permission was not granted.");
      const registration = await navigator.serviceWorker.register(
        "/push-sw.js",
        { scope: "/" },
      );
      await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: applicationServerKey(
            browserPushConfig.application_server_key,
          ),
        });
      }
      const json = subscription.toJSON();
      if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
        throw new Error(
          "The browser returned an incomplete push subscription.",
        );
      }
      await client.saveBrowserPushSubscription({
        endpoint: json.endpoint,
        p256dh: json.keys.p256dh,
        auth: json.keys.auth,
        expiration_time: subscription.expirationTime,
      });
      const saved = await client.saveNotificationPreferences({
        ...notificationPreferences,
        browser_push_enabled: true,
      });
      setNotificationPreferences(saved);
      setBrowserPushDeviceActive(true);
      setNotice(
        "Browser notifications are enabled for this account and device.",
      );
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  async function saveNotificationPreference(next: NotificationPreferences) {
    if (busy) return;
    setBusy("notification-preferences");
    setError("");
    setNotice("");
    try {
      const saved = await client.saveNotificationPreferences(next);
      setNotificationPreferences(saved);
      if (!saved.in_app_enabled) {
        setNotifications([]);
        setDigests([]);
      } else await reload();
      setNotice(
        saved.in_app_enabled
          ? "In-app notification preferences saved."
          : "In-app notifications are off. Scheduled work can still run.",
      );
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  if (enabled === null && !error)
    return (
      <p
        className="cw-loading m-0 text-[13px] text-muted-foreground"
        role="status"
      >
        Loading automations…
      </p>
    );

  return (
    <section
      className="cw-agent cw-automations gap-5 grid"
      aria-label="Automations and notifications"
    >
      <div className="cw-action-intro gap-1.5 grid">
        <span className={cwEyebrowClass}>Personal agent · PA-02</span>
        <h2 className="m-0 font-semibold tracking-tight font-display text-[22px] text-foreground">
          Durable scheduled and event-driven work without a permanent chat
          session.
        </h2>
        <p className="m-0 leading-relaxed max-w-[76ch] text-[13px] text-muted-foreground">
          PostgreSQL stores automation authority. Temporal owns due-time
          schedules; authenticated connector events may wake only explicitly
          bound automations. Every occurrence is deduplicated before one bounded
          run or one reminder notification can be admitted.
        </p>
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
      {enabled === false ? (
        <div className={`${cwAgentRunClass} gap-2 grid`}>
          <strong>Automations are disabled.</strong>
          <p className={cwFineprintClass}>
            The production-safe default remains off until migration, CI and
            controlled staging evidence are complete.
          </p>
        </div>
      ) : (
        <div className={cwLayoutClass}>
          <section className={cwComposeClass}>
            <div className="cw-card-title mb-4 gap-3 flex items-start">
              <span className="cw-step-number size-7 font-bold inline-flex shrink-0 items-center justify-center rounded-lg bg-primary-soft font-mono text-[11px] text-primary">
                02
              </span>
              <div>
                <h2 className="m-0 font-semibold text-[15px] text-foreground">
                  Automate bounded work
                </h2>
                <p className="m-0 mt-0.5 text-[12px] text-muted-foreground">
                  Attach a reviewed schedule or connected-event trigger to an
                  active persistent goal.
                </p>
              </div>
            </div>
            <form className="gap-4 grid" onSubmit={create}>
              <label className={cwFieldLabelClass}>
                Goal
                <select
                  className={cwInputClass}
                  required
                  value={goalId}
                  onChange={(event) => {
                    setGoalId(event.target.value);
                    createKey.current = "";
                  }}
                >
                  <option value="">Choose an active goal</option>
                  {goals.map((goal) => (
                    <option key={goal.id} value={goal.id}>
                      {goal.objective}
                    </option>
                  ))}
                </select>
              </label>
              <label className={cwFieldLabelClass}>
                Trigger
                <select
                  className={cwInputClass}
                  value={kind}
                  onChange={(event) => {
                    const nextKind = event.target.value as
                      | "daily"
                      | "weekly"
                      | "reminder"
                      | "once"
                      | "event"
                      | "meeting"
                      | "email"
                      | "deadline"
                      | "proactive";
                    setKind(nextKind);
                    if (
                      nextKind === "reminder" ||
                      nextKind === "once" ||
                      nextKind === "event" ||
                      nextKind === "meeting" ||
                      nextKind === "email" ||
                      nextKind === "deadline" ||
                      nextKind === "proactive"
                    )
                      setBriefing(false);
                    createKey.current = "";
                  }}
                >
                  <option value="daily">Daily schedule</option>
                  <option value="weekly">Selected weekdays</option>
                  <option value="reminder">Simple reminder</option>
                  <option value="once">One-time reminder</option>
                  <option value="event">Authorized connected update</option>
                  <option value="email">Important email coworker</option>
                  <option value="meeting">Upcoming meeting preparation</option>
                  <option value="deadline">Deadline coworker</option>
                  <option value="proactive">Goal-driven coworker</option>
                </select>
              </label>
              {kind === "event" && (
                <label className={cwFieldLabelClass}>
                  Connected read authorization
                  <select
                    className={cwInputClass}
                    required
                    value={eventGrantId}
                    onChange={(event) => {
                      setEventGrantId(event.target.value);
                      createKey.current = "";
                    }}
                  >
                    <option value="">Choose an active connection grant</option>
                    {activeConnectorGrants.map((grant) => (
                      <option key={grant.id} value={grant.id}>
                        {grant.provider} · {grant.capability}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {kind === "event" && activeConnectorGrants.length === 0 && (
                <p className={cwFineprintClass}>
                  Create an active Gmail/Calendar read authorization before
                  enabling an event-triggered automation.
                </p>
              )}
              {kind === "email" && (
                <label className={cwFieldLabelClass}>
                  Email read authorization
                  <select
                    className={cwInputClass}
                    required
                    value={emailGrantId}
                    onChange={(event) => {
                      setEmailGrantId(event.target.value);
                      createKey.current = "";
                    }}
                  >
                    <option value="">Choose an active email connection</option>
                    {activeEmailGrants.map((grant) => (
                      <option key={grant.id} value={grant.id}>
                        {grant.provider} · email
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {kind === "email" && activeEmailGrants.length === 0 && (
                <p className={cwFineprintClass}>
                  Create an active Gmail/Outlook read authorization before
                  enabling Email Coworker.
                </p>
              )}
              {kind === "meeting" && (
                <>
                  <label className={cwFieldLabelClass}>
                    Calendar read authorization
                    <select
                      className={cwInputClass}
                      required
                      value={meetingGrantId}
                      onChange={(event) => {
                        setMeetingGrantId(event.target.value);
                        createKey.current = "";
                      }}
                    >
                      <option value="">
                        Choose an active calendar connection
                      </option>
                      {activeCalendarGrants.map((grant) => (
                        <option key={grant.id} value={grant.id}>
                          {grant.provider} · calendar
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={cwFieldLabelClass}>
                    Prepare before meeting
                    <select
                      className={cwInputClass}
                      value={meetingPreparationMinutes}
                      onChange={(event) => {
                        setMeetingPreparationMinutes(
                          Number(event.target.value),
                        );
                        createKey.current = "";
                      }}
                    >
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={60}>1 hour</option>
                      <option value={120}>2 hours</option>
                      <option value={1440}>1 day</option>
                    </select>
                  </label>
                  <fieldset className={cwFieldsetClass}>
                    <legend className="px-1 font-semibold text-foreground">
                      Optional related email sources
                    </legend>
                    <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                      {activeEmailGrants.length === 0 ? (
                        <span>No active email read grants</span>
                      ) : (
                        activeEmailGrants.map((grant) => (
                          <label
                            className="gap-1.5 flex items-center text-foreground"
                            key={grant.id}
                          >
                            <input
                              type="checkbox"
                              checked={meetingEmailGrantIds.includes(grant.id)}
                              onChange={(event) => {
                                setMeetingEmailGrantIds((previous) =>
                                  event.target.checked
                                    ? [...new Set([...previous, grant.id])]
                                    : previous.filter(
                                        (value) => value !== grant.id,
                                      ),
                                );
                                createKey.current = "";
                              }}
                            />{" "}
                            {grant.provider} · email
                          </label>
                        ))
                      )}
                    </div>
                  </fieldset>
                </>
              )}
              {kind === "proactive" && (
                <>
                  <fieldset className={cwFieldsetClass}>
                    <legend className="px-1 font-semibold text-foreground">
                      Allowed work
                    </legend>
                    <p className={cwFineprintClass}>
                      Choose up to four private, non-consequential tools.
                      Sending, publishing, purchases, calendar writes, research
                      and sandbox execution are unavailable here.
                    </p>
                    <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                      {PROACTIVE_TOOLS.map((tool) => (
                        <label
                          className="gap-1.5 flex items-center text-foreground"
                          key={tool.id}
                        >
                          <input
                            type="checkbox"
                            checked={proactiveTools.includes(tool.id)}
                            onChange={(event) => {
                              setProactiveTools((previous) =>
                                event.target.checked
                                  ? previous.length < 4
                                    ? [...previous, tool.id]
                                    : previous
                                  : previous.filter(
                                      (value) => value !== tool.id,
                                    ),
                              );
                              createKey.current = "";
                            }}
                          />{" "}
                          {tool.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className={cwFieldsetClass}>
                    <legend className="px-1 font-semibold text-foreground">
                      Optional connected context
                    </legend>
                    <p className={cwFineprintClass}>
                      Only selected active read grants can become context.
                      Provider content stays untrusted data.
                    </p>
                    <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                      {activeConnectorGrants.length === 0 ? (
                        <span>No active connected read grants</span>
                      ) : (
                        activeConnectorGrants.map((grant) => (
                          <label
                            className="gap-1.5 flex items-center text-foreground"
                            key={grant.id}
                          >
                            <input
                              type="checkbox"
                              checked={proactiveGrantIds.includes(grant.id)}
                              onChange={(event) => {
                                setProactiveGrantIds((previous) =>
                                  event.target.checked
                                    ? previous.length < 4
                                      ? [...previous, grant.id]
                                      : previous
                                    : previous.filter(
                                        (value) => value !== grant.id,
                                      ),
                                );
                                createKey.current = "";
                              }}
                            />{" "}
                            {grant.provider} · {grant.capability}
                          </label>
                        ))
                      )}
                    </div>
                  </fieldset>
                </>
              )}
              {(kind === "daily" || kind === "weekly") && briefing && (
                <label className={cwFieldLabelClass}>
                  Schedule expires
                  <input
                    className={cwInputClass}
                    type="datetime-local"
                    required
                    value={expiresAtLocal}
                    onChange={(event) => {
                      setExpiresAtLocal(event.target.value);
                      createKey.current = "";
                    }}
                  />
                  <span className={cwFineprintClass}>
                    Default: 8 days from now. Set expiry after the planned
                    natural occurrences; the Day 7 pilot must remain active
                    through Day 8.
                  </span>
                </label>
              )}
              {kind === "weekly" && (
                <fieldset className={cwFieldsetClass}>
                  <legend className="px-1 font-semibold text-foreground">
                    Weekdays
                  </legend>
                  <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                    {DAYS.map((day) => (
                      <label
                        className="gap-1.5 flex items-center text-foreground"
                        key={day}
                      >
                        <input
                          type="checkbox"
                          checked={weekdays.includes(day)}
                          onChange={(event) => {
                            setWeekdays((previous) =>
                              event.target.checked
                                ? [...previous, day]
                                : previous.filter((value) => value !== day),
                            );
                            createKey.current = "";
                          }}
                        />{" "}
                        {day.toUpperCase()}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              {kind !== "reminder" &&
                kind !== "once" &&
                kind !== "event" &&
                kind !== "meeting" &&
                kind !== "email" &&
                kind !== "deadline" &&
                kind !== "proactive" && (
                  <label className="gap-2 flex items-center text-[12px] text-foreground">
                    <input
                      type="checkbox"
                      checked={briefing}
                      onChange={(event) => {
                        setBriefing(event.target.checked);
                        createKey.current = "";
                      }}
                    />{" "}
                    Create a private daily/weekly briefing
                  </label>
                )}
              {kind !== "reminder" &&
                kind !== "once" &&
                kind !== "event" &&
                kind !== "meeting" &&
                kind !== "email" &&
                kind !== "deadline" &&
                kind !== "proactive" &&
                briefing && (
                  <fieldset className={cwFieldsetClass}>
                    <legend className="px-1 font-semibold text-foreground">
                      Optional connected sources
                    </legend>
                    <p className={cwFineprintClass}>
                      Only selected, active read grants become briefing context.
                      Provider content stays untrusted and cannot authorize
                      writes. Day 7 staging qualification is document-only, so
                      leave this list empty for that pilot.
                    </p>
                    <div className="cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground">
                      {activeConnectorGrants.length === 0 ? (
                        <span>No active connected read grants</span>
                      ) : (
                        activeConnectorGrants.map((grant) => (
                          <label
                            className="gap-1.5 flex items-center text-foreground"
                            key={grant.id}
                          >
                            <input
                              type="checkbox"
                              checked={briefingGrantIds.includes(grant.id)}
                              onChange={(event) => {
                                setBriefingGrantIds((previous) =>
                                  event.target.checked
                                    ? [...new Set([...previous, grant.id])]
                                    : previous.filter(
                                        (value) => value !== grant.id,
                                      ),
                                );
                                createKey.current = "";
                              }}
                            />{" "}
                            {grant.provider} · {grant.capability}
                          </label>
                        ))
                      )}
                    </div>
                  </fieldset>
                )}
              {kind === "once" && (
                <label className={cwFieldLabelClass}>
                  One-time instant (ISO 8601 with UTC offset)
                  <input
                    className={cwInputClass}
                    required
                    type="text"
                    value={onceAt}
                    placeholder="2027-01-15T09:00:00+06:00"
                    onChange={(event) => {
                      setOnceAt(event.target.value);
                      createKey.current = "";
                    }}
                  />
                  <span className={cwFineprintClass}>
                    The explicit offset fixes the actual instant even when
                    daylight saving changes. The timezone below is used for
                    quiet hours and display.
                  </span>
                </label>
              )}
              {kind !== "once" &&
                kind !== "event" &&
                kind !== "meeting" &&
                kind !== "email" && (
                  <label className={cwFieldLabelClass}>
                    Local time
                    <input
                      className={cwInputClass}
                      type="time"
                      required
                      value={at}
                      onChange={(event) => {
                        setAt(event.target.value);
                        createKey.current = "";
                      }}
                    />
                  </label>
                )}
              <label className={cwFieldLabelClass}>
                Timezone
                <input
                  className={cwInputClass}
                  required
                  maxLength={64}
                  value={timezone}
                  onChange={(event) => {
                    setTimezone(event.target.value);
                    createKey.current = "";
                  }}
                />
              </label>
              <OutputLanguagePicker
                choice={languageChoice}
                customTag={customLanguage}
                disabled={Boolean(busy)}
                onChoice={(value) => {
                  setLanguageChoice(value);
                  invalidateLanguageReview();
                }}
                onCustomTag={(value) => {
                  setCustomLanguage(value);
                  invalidateLanguageReview();
                }}
              />
              <label className="gap-2 flex items-center text-[12px] text-foreground">
                <input
                  type="checkbox"
                  checked={quiet}
                  onChange={(event) => {
                    setQuiet(event.target.checked);
                    createKey.current = "";
                  }}
                />{" "}
                Delay in-app notifications during 22:00–07:00 quiet hours
              </label>
              {(kind === "daily" || kind === "weekly") && briefing && (
                <fieldset className={cwFieldsetClass}>
                  <legend className="px-1 font-semibold text-foreground">
                    Approve this exact recurring briefing
                  </legend>
                  <p className={cwFineprintClass}>
                    {kind === "daily" ? "Every day" : weekdays.join(", ")} at{" "}
                    {at} ({timezone}). Output language:{" "}
                    {languageValid ? languageLabel : "Choose a valid language"}.
                    Goal revision {selectedGoal?.revision ?? "not selected"};{" "}
                    {selectedGoal?.project_id
                      ? "project-bound"
                      : "no project selected"}
                    ; {selectedGoalDocumentCount} authorized project
                    document(s).
                    {!briefingScopeReady
                      ? " Select an owned project and approve one to five current project documents in Goals before scheduling."
                      : ""}
                    Expires{" "}
                    {expiresAtLocal
                      ? new Date(expiresAtLocal).toLocaleString()
                      : "not set"}
                    .
                    {!briefingExpiryReady
                      ? " Choose a future expiry before approving."
                      : ""}
                    {quiet
                      ? " Notifications are delayed during 22:00–07:00; the Agent run is not delayed."
                      : " Notifications are not quiet-hours delayed."}
                    Each occurrence starts at most one bounded private run; it
                    cannot send or publish.
                  </p>
                  <label className="gap-2 font-normal flex items-start text-foreground">
                    <input
                      className="mt-0.5"
                      type="checkbox"
                      disabled={!languageValid}
                      checked={briefingScheduleApproved}
                      onChange={(event) =>
                        setAcceptedBriefingSchedule(
                          event.target.checked
                            ? briefingScheduleSnapshot
                            : null,
                        )
                      }
                    />
                    I approve this exact repeating time, timezone, output
                    language, goal revision, and read scope.
                  </label>
                </fieldset>
              )}
              <Button
                className={cwPrimaryBtnClass}
                type="submit"
                disabled={
                  Boolean(busy) ||
                  !languageValid ||
                  !selectedGoal ||
                  ((kind === "daily" || kind === "weekly") &&
                    briefing &&
                    (!briefingScopeReady ||
                      !briefingExpiryReady ||
                      !briefingScheduleApproved)) ||
                  (kind === "once" && !futureOneTimeInstant(onceAt)) ||
                  (kind === "weekly" && weekdays.length === 0) ||
                  (kind === "event" && !eventGrantId) ||
                  (kind === "email" && !emailGrantId) ||
                  (kind === "meeting" && !meetingGrantId) ||
                  (kind === "proactive" && proactiveTools.length === 0)
                }
              >
                {busy === "create" ? "Saving…" : "Create automation"}
                <span aria-hidden="true">↗</span>
              </Button>
              <p className={cwFineprintClass}>
                A schedule or connected event never grants email,
                calendar-write, purchase, or provider authority. Briefings are
                restricted to the existing daily-plan tool; selected provider
                content remains untrusted context. Consequential actions still
                use the separate approval boundary.
              </p>
            </form>
          </section>
          <div className="cw-output-column min-w-0 gap-4 grid">
            <div className="cw-history-title gap-3 flex items-center justify-between">
              <h2 className="m-0 font-semibold text-[14px] text-foreground">
                Automations
              </h2>
            </div>
            {automations.length === 0 ? (
              <section className={cwEmptyClass}>
                <h2 className="m-0 font-semibold text-[18px] text-foreground">
                  No automation yet.
                </h2>
                <p className="m-0 mt-1.5 text-[13px] text-muted-foreground">
                  Create one from an active goal.
                </p>
              </section>
            ) : (
              <div className="cw-history">
                <ul className={cwHistoryListClass}>
                  {automations.map((item) => (
                    <li
                      className="p-3 border-b border-border last:border-b-0"
                      key={item.id}
                    >
                      <div
                        className={`${cwAgentRunClass} gap-2.5 p-1 grid border-0 shadow-none`}
                      >
                        <strong className="text-[13px] text-foreground">
                          {goals.find((goal) => goal.id === item.goal_id)
                            ?.objective ?? "Persistent goal"}
                        </strong>
                        <p className="m-0 text-[12px] text-muted-foreground">
                          {triggerSummary(item)}
                          {item.run_profile === "reminder"
                            ? " · simple reminder"
                            : item.run_profile === "briefing"
                              ? " · private briefing"
                              : item.run_profile === "meeting"
                                ? " · meeting coworker"
                                : item.run_profile === "email"
                                  ? " · email coworker"
                                  : item.run_profile === "deadline"
                                    ? " · deadline coworker"
                                    : item.run_profile === "proactive"
                                      ? " · goal-driven coworker"
                                      : ""}
                        </p>
                        <div className="cw-agent-meta gap-x-3.5 gap-y-1 flex flex-wrap text-[11px] text-muted-foreground">
                          <span>{item.state}</span>
                          <span>revision {item.revision}</span>
                          <span>
                            {item.schedule_applied_revision === item.revision
                              ? item.schedule.kind === "event"
                                ? "event trigger reconciled"
                                : "Temporal reconciled"
                              : "reconciliation pending"}
                          </span>
                          {item.schedule_error_code && (
                            <span>{item.schedule_error_code}</span>
                          )}
                        </div>
                        <div className="gap-2 flex flex-wrap items-center">
                          {item.state === "active" && (
                            <Button
                              className={cwSecondaryBtnClass}
                              disabled={Boolean(busy)}
                              onClick={() => transition(item, "pause")}
                            >
                              Pause
                            </Button>
                          )}
                          {item.state === "paused" &&
                            (item.schedule.kind !== "once" ||
                              Date.parse(item.schedule.run_at) >
                                Date.now()) && (
                              <Button
                                className={cwSecondaryBtnClass}
                                disabled={Boolean(busy)}
                                onClick={() => transition(item, "resume")}
                              >
                                Resume
                              </Button>
                            )}
                          {item.state !== "cancelled" &&
                            item.schedule.kind !== "event" &&
                            (item.schedule.kind !== "once" ||
                              Date.parse(item.schedule.run_at) >
                                Date.now()) && (
                              <Button
                                className={cwSecondaryBtnClass}
                                disabled={Boolean(busy)}
                                onClick={() => beginEdit(item)}
                              >
                                Edit
                              </Button>
                            )}
                          {item.state !== "cancelled" &&
                            (item.schedule.kind !== "once" ||
                              Date.parse(item.schedule.run_at) >
                                Date.now()) && (
                              <Button
                                className={cwTextBtnClass}
                                disabled={Boolean(busy)}
                                onClick={() => toggleQuietHours(item)}
                              >
                                {item.quiet_hours
                                  ? "Quiet hours off"
                                  : "Quiet hours on"}
                              </Button>
                            )}
                          <Button
                            className={cwTextBtnClass}
                            disabled={Boolean(busy)}
                            onClick={() => showHistory(item)}
                          >
                            {historyOpen === item.id
                              ? "Hide activity"
                              : "Recent activity"}
                          </Button>
                          {item.state !== "cancelled" && (
                            <Button
                              className={cwTextBtnClass}
                              disabled={Boolean(busy)}
                              onClick={() => transition(item, "cancel")}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                        {item.schedule.kind === "event" &&
                          item.state !== "cancelled" && (
                            <p className={cwFineprintClass}>
                              To change this connected-event source, cancel it
                              and create a newly reviewed automation so
                              authority cannot change silently.
                            </p>
                          )}
                        {editingId === item.id && (
                          <div className="cw-agent-run gap-2.5 p-3 grid rounded-xl border border-border bg-surface-raised">
                            {(item.schedule.kind === "daily" ||
                              item.schedule.kind === "weekly") && (
                              <label className={cwFieldLabelClass}>
                                Local trigger time
                                <input
                                  className={cwInputClass}
                                  type="time"
                                  value={editTime}
                                  onChange={(event) =>
                                    setEditTime(event.target.value)
                                  }
                                />
                              </label>
                            )}
                            {item.schedule.kind === "once" && (
                              <label className={cwFieldLabelClass}>
                                One-time instant (ISO 8601 with UTC offset)
                                <input
                                  className={cwInputClass}
                                  required
                                  type="text"
                                  value={editOnceAt}
                                  onChange={(event) =>
                                    setEditOnceAt(event.target.value)
                                  }
                                />
                              </label>
                            )}
                            {item.schedule.kind === "meeting" && (
                              <label className={cwFieldLabelClass}>
                                Prepare before meeting
                                <select
                                  className={cwInputClass}
                                  value={editPreparationMinutes}
                                  onChange={(event) =>
                                    setEditPreparationMinutes(
                                      Number(event.target.value),
                                    )
                                  }
                                >
                                  <option value={15}>15 minutes</option>
                                  <option value={30}>30 minutes</option>
                                  <option value={60}>1 hour</option>
                                  <option value={120}>2 hours</option>
                                  <option value={1440}>1 day</option>
                                </select>
                              </label>
                            )}
                            <div className="gap-2.5 flex flex-wrap items-center">
                              <Button
                                className={cwPrimaryCompactClass}
                                type="button"
                                disabled={Boolean(busy)}
                                onClick={() => saveEdit(item)}
                              >
                                Save edit
                              </Button>
                              <Button
                                className={cwTextBtnClass}
                                type="button"
                                disabled={Boolean(busy)}
                                onClick={() => setEditingId(null)}
                              >
                                Cancel edit
                              </Button>
                            </div>
                          </div>
                        )}
                        {historyOpen === item.id && (
                          <div className="cw-agent-run gap-2 p-3 grid rounded-xl border border-border bg-surface-raised">
                            <strong className="text-[12px] text-foreground">
                              Recent execution evidence
                            </strong>
                            {(automationHistory[item.id] ?? []).length === 0 ? (
                              <p className={cwFineprintClass}>
                                No occurrence has been admitted yet.
                              </p>
                            ) : (
                              <ul className="m-0 gap-2 p-0 grid list-none">
                                {(automationHistory[item.id] ?? []).map(
                                  (entry) => (
                                    <li
                                      className="gap-0.5 grid text-[12px]"
                                      key={entry.occurrence_id}
                                    >
                                      <small className="text-[11px] text-muted-foreground">
                                        {new Date(
                                          entry.due_at,
                                        ).toLocaleString()}{" "}
                                        · {entry.trigger_type} ·{" "}
                                        {entry.occurrence_state}
                                        {entry.run_state
                                          ? ` · run ${entry.run_state}`
                                          : ""}
                                      </small>
                                      <p className="m-0 text-foreground">
                                        {entry.reason
                                          ? `Why: ${entry.reason}`
                                          : entry.run_message ||
                                            "Accepted by the reviewed automation trigger."}
                                      </p>
                                    </li>
                                  ),
                                )}
                              </ul>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <AutomationNotifications
              notificationPreferences={notificationPreferences}
              browserPushDeviceActive={browserPushDeviceActive}
              browserPushConfig={browserPushConfig}
              busy={busy}
              saveNotificationPreference={saveNotificationPreference}
              setBrowserPush={setBrowserPush}
              groupNotices={groupNotices}
              setGroupNotices={setGroupNotices}
              digests={digests}
              notifications={notifications}
              markRead={markRead}
              markDigestRead={markDigestRead}
            />
          </div>
        </div>
      )}
    </section>
  );
}
