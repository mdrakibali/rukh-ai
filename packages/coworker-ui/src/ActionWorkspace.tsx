import { useEffect, useRef, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  WorkspaceError,
  type ActionInput,
  type ActionRecipient,
  type Artifact,
  type ConnectedAccount,
  type EmailDraft,
  type ExternalAction,
} from "@rukh/coworker-client";
import { beginGoogleConnection, finishGoogleCallback } from "./googleCallback";
import {
  beginMicrosoftConnection,
  finishMicrosoftCallback,
} from "./microsoftCallback";
import {
  beginLinkedInConnection,
  finishLinkedInCallback,
} from "./linkedinCallback";
import { ActionPreview, ActionReview } from "./features/actions/ActionReview";
import {
  isDocumentShare,
  isEmail,
  isNegotiation,
  isReservation,
  isSocial,
  labels,
  title,
} from "./features/actions/actionLabels";
import { Button } from "@rukh/design-system";
import {
  cwComposeClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFieldLabelClass,
  cwFieldsetClass,
  cwFineprintClass,
  cwHistoryItemBtnClass,
  cwHistoryListClass,
  cwInputClass,
  cwLayoutClass,
  cwNoticeClass,
  cwPrimaryBtnClass,
  cwSecondaryBtnClass,
  cwStatusClass,
  cwTextareaClass,
  cwTextBtnClass,
} from "./uiClasses";
const message = (error: unknown) =>
  error instanceof Error
    ? error.message
    : "This action could not finish. Please try again.";
const recipients = (text: string) =>
  text
    .split(/[;,\n]/)
    .map((value) => value.trim())
    .filter(Boolean);
export default function ActionWorkspace({
  client,
  account,
  emailDraft,
  socialDraft,
  focusActionId,
  onFocused,
  onConnectionsChanged,
}: {
  client: CoworkerClient;
  account: string;
  emailDraft: EmailDraft | null;
  socialDraft: string | null;
  focusActionId?: string | null;
  onFocused?: () => void;
  onConnectionsChanged?: (connections: ConnectedAccount[]) => void;
}) {
  const [enabled, setEnabled] = useState(false);
  const [connections, setConnections] = useState<ConnectedAccount[]>([]);
  const [history, setHistory] = useState<ExternalAction[]>([]);
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [attachmentsEnabled, setAttachmentsEnabled] = useState(false);
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [recipientDirectoryEnabled, setRecipientDirectoryEnabled] =
    useState(false);
  const [documentSharingEnabled, setDocumentSharingEnabled] = useState(false);
  const [threadingEnabled, setThreadingEnabled] = useState(false);
  const [socialPublishingEnabled, setSocialPublishingEnabled] = useState(false);
  const [personalTransactionsEnabled, setPersonalTransactionsEnabled] =
    useState(false);
  const [transactionOperations, setTransactionOperations] = useState<string[]>(
    [],
  );
  const [readsEnabled, setReadsEnabled] = useState(false);
  const [replyParentId, setReplyParentId] = useState<string | null>(null);
  const [savedRecipients, setSavedRecipients] = useState<ActionRecipient[]>([]);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [selectedAttachments, setSelectedAttachments] = useState<string[]>([]);
  const [selectedSharedArtifact, setSelectedSharedArtifact] = useState("");
  const [shareRecipient, setShareRecipient] = useState("");
  const selectedAttachmentsRef = useRef<string[]>([]);
  const [action, setAction] = useState<ExternalAction | null>(null);
  const [mode, setMode] = useState<
    "email" | "negotiation" | "calendar" | "drive" | "social"
  >("email");
  const microsoftEnabled =
    import.meta.env.VITE_MICROSOFT_ACTIONS_ENABLED === "true";
  const [provider, setProvider] = useState<"google" | "microsoft" | "linkedin">(
    "google",
  );
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [bcc, setBcc] = useState("");
  const [subject, setSubject] = useState(emailDraft?.subject ?? "");
  const [body, setBody] = useState(emailDraft?.body ?? "");
  const [socialText, setSocialText] = useState(socialDraft ?? "");
  const [counterparty, setCounterparty] = useState("");
  const [commitmentSummary, setCommitmentSummary] = useState("");
  const [negotiationTerms, setNegotiationTerms] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [attendees, setAttendees] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [timeZone, setTimeZone] = useState(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  );
  const [reminderMinutes, setReminderMinutes] = useState<
    0 | 5 | 10 | 15 | 30 | 60 | 120 | 1440
  >(0);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState("");
  const [composing, setComposing] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [reload, setReload] = useState(0);
  const submission = useRef<{ fingerprint: string; key: string }>();
  const negotiationEnabled =
    personalTransactionsEnabled &&
    transactionOperations.includes(`${provider}:negotiation_commitment_email`);
  const currentCapability = mode === "negotiation" ? "email" : mode;
  const currentConnection = connections.find(
    (value) =>
      value.provider === provider && value.capability === currentCapability,
  );
  const pending = action?.state === "queued" || action?.state === "executing";
  useEffect(() => {
    let alive = true;
    const controller = new AbortController();
    (async () => {
      const result = await finishGoogleCallback(client, account);
      const microsoftResult = microsoftEnabled
        ? await finishMicrosoftCallback(client, account)
        : null;
      const linkedInResult = await finishLinkedInCallback(client, account);
      if (alive && (result || microsoftResult || linkedInResult))
        setNotice(linkedInResult ?? microsoftResult ?? result ?? "");
    })()
      .catch((failure) => {
        if (alive) setError(message(failure));
      })
      .finally(() => {
        if (!alive) return;
        const directory = client
          .actionRecipients(controller.signal)
          .catch((failure) => {
            if (failure instanceof WorkspaceError && failure.status === 404)
              return { enabled: false, recipients: [] as ActionRecipient[] };
            throw failure;
          });
        Promise.all([
          client.connections(controller.signal),
          client.actions(controller.signal),
          client.actionArtifacts(controller.signal),
          directory,
        ])
          .then(([value, recent, available, recipientDirectory]) => {
            if (!alive) return;
            setEnabled(value.enabled);
            setReadsEnabled(value.reads_enabled);
            setRemindersEnabled(value.reminders_enabled);
            setDocumentSharingEnabled(value.document_sharing_enabled);
            setThreadingEnabled(value.threading_enabled);
            setSocialPublishingEnabled(value.social_publishing_enabled);
            setPersonalTransactionsEnabled(value.personal_transactions_enabled);
            setTransactionOperations(value.transaction_operations ?? []);
            setConnections(value.connections);
            onConnectionsChanged?.(value.connections);
            setHistory(recent.actions);
            setAttachmentsEnabled(available.attachments_enabled);
            setDocumentSharingEnabled(
              (current) => current || available.document_sharing_enabled,
            );
            setArtifacts(available.artifacts);
            setRecipientDirectoryEnabled(recipientDirectory.enabled);
            setSavedRecipients(recipientDirectory.recipients);
            setLoaded(true);
          })
          .catch((failure) => {
            if (alive) {
              setError(message(failure));
              setLoaded(true);
            }
          });
      });
    return () => {
      alive = false;
      controller.abort();
    };
  }, [client, account, reload, onConnectionsChanged]);

  useEffect(() => {
    if (mode === "negotiation" && !negotiationEnabled) {
      setMode("email");
      setChecked(false);
      submission.current = undefined;
    }
  }, [mode, negotiationEnabled]);

  useEffect(() => {
    if (socialDraft === null) return;
    setProvider("linkedin");
    setMode("social");
    setSocialText(socialDraft);
    setReplyParentId(null);
    setComposing(true);
    setAction(null);
    setChecked(false);
    setError("");
    submission.current = undefined;
  }, [socialDraft]);

  useEffect(() => {
    if (!focusActionId) return;
    let alive = true;
    client
      .action(focusActionId)
      .then((value) => {
        if (!alive) return;
        openAction(value);
        onFocused?.();
      })
      .catch((failure) => {
        if (alive) setError(message(failure));
      });
    return () => {
      alive = false;
    };
  }, [client, focusActionId]);

  useEffect(() => {
    if (!action || !pending) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      try {
        const result = await client.action(action.id, controller.signal);
        if (controller.signal.aborted) return;
        setAction(result);
        setHistory((previous) => [
          result,
          ...previous.filter((item) => item.id !== result.id),
        ]);
      } catch (failure) {
        if (!controller.signal.aborted) setError(message(failure));
      }
      if (!controller.signal.aborted) timer = setTimeout(poll, 2500);
    };
    timer = setTimeout(poll, 700);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [client, action?.id, pending]);

  async function run(name: string, operation: () => Promise<void>) {
    if (busy) return;
    setBusy(name);
    setError("");
    try {
      await operation();
    } catch (failure) {
      setError(message(failure));
    } finally {
      setBusy("");
    }
  }

  function updateAction(value: ExternalAction) {
    setAction(value);
    setChecked(false);
    setHistory((previous) => [
      value,
      ...previous.filter((item) => item.id !== value.id),
    ]);
  }

  function openAction(value: ExternalAction) {
    setComposing(false);
    updateAction(value);
  }

  function setAttachmentSelection(ids: string[]) {
    selectedAttachmentsRef.current = ids;
    setSelectedAttachments(ids);
  }

  function startNewAction(clearAttachments = true, clearReplyParent = true) {
    setComposing(true);
    setAction(null);
    setChecked(false);
    setError("");
    submission.current = undefined;
    if (clearReplyParent) setReplyParentId(null);
    if (clearAttachments) {
      setAttachmentSelection([]);
      setReminderMinutes(0);
    }
  }

  function addSavedRecipient(value: ActionRecipient) {
    const current = recipients(
      mode === "email" || mode === "negotiation"
        ? to
        : mode === "calendar"
          ? attendees
          : shareRecipient,
    );
    if (
      current.some((item) => item.toLowerCase() === value.email.toLowerCase())
    )
      return;
    if (current.length >= 20) {
      setError("Remove a recipient before adding another one.");
      return;
    }
    const next = [...current, value.email].join(", ");
    if (mode === "email" || mode === "negotiation") setTo(next);
    else if (mode === "calendar") setAttendees(next);
    else setShareRecipient(value.email);
  }

  async function saveRecipient() {
    if (!recipientName.trim() || !recipientEmail.trim()) {
      setError("Enter a recipient name and complete email address.");
      return;
    }
    await run("save-recipient", async () => {
      const value = await client.createActionRecipient(
        recipientName,
        recipientEmail,
      );
      setSavedRecipients((previous) =>
        [...previous, value].sort((a, b) => a.name.localeCompare(b.name)),
      );
      setRecipientName("");
      setRecipientEmail("");
      setNotice(
        `Saved ${value.name}. The exact address is still shown in every action preview.`,
      );
    });
  }

  async function removeSavedRecipient(value: ActionRecipient) {
    if (
      !window.confirm(
        `Remove saved recipient "${value.name}"? Existing action previews will not change.`,
      )
    )
      return;
    await run("delete-recipient", async () => {
      await client.deleteActionRecipient(value.id);
      setSavedRecipients((previous) =>
        previous.filter((item) => item.id !== value.id),
      );
      setNotice(`Removed ${value.name} from saved recipients.`);
    });
  }

  function startThreadReply(parent: ExternalAction) {
    const payload = parent.preview.payload;
    if (
      !threadingEnabled ||
      parent.state !== "succeeded" ||
      parent.preview.provider !== "google" ||
      !isEmail(parent.kind) ||
      !parent.receipt?.thread_id ||
      !("to" in payload)
    )
      return;
    setProvider("google");
    setMode("email");
    setReplyParentId(parent.id);
    setTo(payload.to.join(", "));
    setCc(payload.cc.join(", "));
    setBcc("");
    setSubject(payload.subject);
    setBody("");
    setAttachmentSelection([]);
    setSelectedSharedArtifact("");
    setReminderMinutes(0);
    setNotice(
      "Replying inside a Shuddho-owned Gmail thread. No mailbox-read permission is used.",
    );
    setComposing(true);
    setAction(null);
    setChecked(false);
    setError("");
    submission.current = undefined;
  }

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!currentConnection) return;
    // React may defer the state commit after a checkbox event. Keep a synchronous
    // selection mirror so an immediate submit cannot silently downgrade an
    // attachment email into a legacy plain email.
    const attachmentIds =
      mode === "email" ? [...selectedAttachmentsRef.current] : [];
    const artifactIds =
      mode === "drive" && selectedSharedArtifact
        ? [selectedSharedArtifact]
        : [];
    const terms = negotiationTerms
      .split(/\n/)
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => {
        const index = value.indexOf("=");
        return index > 0
          ? {
              name: value.slice(0, index).trim(),
              value: value.slice(index + 1).trim(),
            }
          : { name: value, value: "" };
      });
    const input: ActionInput = {
      connection_id: currentConnection.id,
      attachment_ids: attachmentIds,
      artifact_ids: artifactIds,
      payload:
        mode === "email"
          ? replyParentId
            ? {
                kind: "email_thread_reply",
                parent_action_id: replyParentId,
                to: recipients(to),
                cc: recipients(cc),
                bcc: [],
                subject,
                body,
              }
            : {
                kind: attachmentIds.length
                  ? "email_send_with_attachments"
                  : "email_send",
                to: recipients(to),
                cc: recipients(cc),
                bcc: recipients(bcc),
                subject,
                body,
              }
          : mode === "negotiation"
            ? {
                kind: "negotiation_commitment_email",
                to: recipients(to),
                cc: recipients(cc),
                bcc: [],
                subject,
                body,
                counterparty,
                commitment_summary: commitmentSummary,
                terms,
              }
            : mode === "calendar"
              ? reminderMinutes !== 0
                ? {
                    kind: "calendar_create_with_reminder",
                    title: eventTitle,
                    description,
                    location,
                    start_at: start,
                    end_at: end,
                    time_zone: timeZone,
                    attendees: recipients(attendees),
                    reminder_minutes_before_start: reminderMinutes,
                  }
                : {
                    kind: "calendar_create",
                    title: eventTitle,
                    description,
                    location,
                    start_at: start,
                    end_at: end,
                    time_zone: timeZone,
                    attendees: recipients(attendees),
                  }
              : mode === "drive"
                ? {
                    kind: "document_share",
                    recipients: recipients(shareRecipient),
                  }
                : { kind: "social_publish_linkedin", text: socialText },
    };
    const fingerprint = JSON.stringify(input);
    if (submission.current?.fingerprint !== fingerprint)
      submission.current = { fingerprint, key: crypto.randomUUID() };
    await run("prepare", async () =>
      openAction(await client.prepareAction(input, submission.current!.key)),
    );
  }

  async function edit() {
    if (!action) return;
    await run("edit", async () => {
      if (action.state === "awaiting_approval")
        await client.cancelAction(action.id);
      const p = action.preview.payload;
      if (
        p.kind === "restaurant_reservation_create" ||
        action.preview.provider === "opentable"
      ) {
        setNotice(
          "Restaurant reservation details are provider-managed. Cancel this action and create a fresh reservation review to change them.",
        );
        return;
      }
      setProvider(action.preview.provider);
      if (p.kind === "social_publish_linkedin") {
        setMode("social");
        setSocialText(p.text);
        setAttachmentSelection([]);
        setSelectedSharedArtifact("");
        setReminderMinutes(0);
        setReplyParentId(null);
      } else if (p.kind === "document_share") {
        setMode("drive");
        setAttachmentSelection([]);
        setSelectedSharedArtifact(action.preview.shared_artifact?.id ?? "");
        setShareRecipient(p.recipients[0] ?? "");
        setReminderMinutes(0);
      } else if (!("title" in p)) {
        const negotiation = p.kind === "negotiation_commitment_email";
        setMode(negotiation ? "negotiation" : "email");
        setTo(p.to.join(", "));
        setCc(p.cc.join(", "));
        setBcc(p.bcc.join(", "));
        setSubject(p.subject);
        setBody(p.body);
        setAttachmentSelection(
          (action.preview.attachments ?? []).map((item) => item.id),
        );
        setSelectedSharedArtifact("");
        setReminderMinutes(0);
        if (negotiation) {
          setCounterparty(p.counterparty);
          setCommitmentSummary(p.commitment_summary);
          setNegotiationTerms(
            p.terms.map((term) => term.name + "=" + term.value).join("\n"),
          );
        }
        setReplyParentId(
          p.kind === "email_thread_reply" ? p.parent_action_id : null,
        );
      } else {
        setMode("calendar");
        setAttachmentSelection([]);
        setSelectedSharedArtifact("");
        setEventTitle(p.title);
        setDescription(p.description);
        setLocation(p.location);
        setAttendees(p.attendees.join(", "));
        setStart(p.start_at.slice(0, 16));
        setEnd(p.end_at.slice(0, 16));
        setTimeZone(p.time_zone);
        setReminderMinutes(
          p.kind === "calendar_create_with_reminder" && remindersEnabled
            ? p.reminder_minutes_before_start
            : 0,
        );
      }
      startNewAction(false, false);
      setReload((x) => x + 1);
    });
  }

  return (
    <section
      className="cw-actions"
      aria-label={
        socialPublishingEnabled
          ? "Approved external actions"
          : documentSharingEnabled
            ? "Email, calendar, and document sharing actions"
            : "Email and calendar actions"
      }
    >
      <div className="mb-4">
        <span className={cwEyebrowClass}>Your final say</span>
        <h2 className="my-3 font-semibold text-[25px] tracking-[-0.04em]">
          From a good draft to done.
        </h2>
        <p className="m-0 text-[13px] leading-[1.8] text-muted-foreground">
          Prepare an external action, review every detail, then approve it.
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
      {!loaded ? (
        <p role="status">Loading connections…</p>
      ) : (
        !enabled && (
          <p className={cwNoticeClass}>
            New actions are not enabled in this workspace. Saved previews and
            receipts remain available.
          </p>
        )
      )}
      {(microsoftEnabled || socialPublishingEnabled) && (
        <label className={cwFieldLabelClass}>
          Provider
          <select
            className={cwInputClass}
            aria-label="Action provider"
            value={provider}
            onChange={(event) => {
              const next = event.target.value as
                "google" | "microsoft" | "linkedin";
              setProvider(next);
              setReplyParentId(null);
              if (next === "linkedin") setMode("social");
              else if (
                mode === "social" ||
                (next === "microsoft" && mode === "drive")
              )
                setMode("email");
            }}
            disabled={Boolean(busy) || Boolean(replyParentId)}
          >
            <option value="google">Google</option>
            {microsoftEnabled && <option value="microsoft">Microsoft</option>}
            {socialPublishingEnabled && (
              <option value="linkedin">LinkedIn</option>
            )}
          </select>
        </label>
      )}
      <div className="my-6 mb-2.5 gap-4 grid grid-cols-2 max-[680px]:grid-cols-1">
        {(provider === "google"
          ? readsEnabled
            ? ([
                "email",
                "calendar",
                "drive",
                "email_read",
                "calendar_read",
              ] as const)
            : (["email", "calendar", "drive"] as const)
          : provider === "microsoft"
            ? readsEnabled
              ? (["email", "calendar", "email_read", "calendar_read"] as const)
              : (["email", "calendar"] as const)
            : (["social"] as const)
        ).map((capability) => {
          const connected = connections.find(
            (value) =>
              value.provider === provider && value.capability === capability,
          );
          const label =
            provider === "linkedin"
              ? "LinkedIn"
              : capability === "email"
                ? provider === "google"
                  ? "Gmail"
                  : "Outlook / Microsoft Mail"
                : capability === "calendar"
                  ? provider === "google"
                    ? "Google Calendar"
                    : "Microsoft Calendar"
                  : capability === "email_read"
                    ? provider === "google"
                      ? "Gmail read context"
                      : "Outlook read context"
                    : capability === "calendar_read"
                      ? provider === "google"
                        ? "Google Calendar read context"
                        : "Microsoft Calendar read context"
                      : "Google Drive";
          const google = provider === "google";
          const controlLabel =
            provider === "linkedin"
              ? "LinkedIn"
              : microsoftEnabled
                ? label
                : capability === "email"
                  ? "Gmail"
                  : capability === "calendar"
                    ? "Calendar"
                    : capability === "email_read"
                      ? "Gmail read"
                      : capability === "calendar_read"
                        ? "Calendar read"
                        : "Google Drive";
          const accountLabel =
            provider === "linkedin"
              ? "Connected personal member"
              : connected?.email;
          const description =
            capability === "social"
              ? "Publish public text posts only after explicit approval"
              : capability === "email"
                ? "Send emails you approve"
                : capability === "calendar"
                  ? "Create events in your primary calendar"
                  : capability === "email_read"
                    ? provider === "google"
                      ? "Read bounded Gmail metadata/snippets only after a separate Agent read grant"
                      : "Read bounded Outlook mail metadata only after a separate Agent read grant"
                    : capability === "calendar_read"
                      ? "Read bounded calendar events only after a separate Agent read grant"
                      : "Share one approved Shuddho artifact";
          return (
            <div
              className="min-w-0 gap-3 flex flex-wrap items-center justify-between rounded-xl border border-border bg-card p-[18px]"
              key={provider + capability}
            >
              <div>
                <strong className="text-[13px]">{label}</strong>
                <small className="mt-[7px] block text-[11px] break-words text-muted-foreground">
                  {connected ? accountLabel : description}
                </small>
              </div>
              {connected ? (
                <Button
                  className={cwTextBtnClass}
                  disabled={Boolean(busy)}
                  onClick={() => {
                    const confirmation =
                      provider === "linkedin"
                        ? `Disconnect LinkedIn? Pending actions will be cancelled. An action already executing may still finish.`
                        : `Disconnect ${connected.email} for ${capability}? Pending actions will be cancelled. An action already executing may still finish.`;
                    if (!window.confirm(confirmation)) return;
                    void run("disconnect", async () => {
                      const result = await client.disconnect(connected.id);
                      setNotice(result.message);
                      setReload((x) => x + 1);
                      if (action) updateAction(await client.action(action.id));
                    });
                  }}
                >
                  Disconnect {controlLabel}
                </Button>
              ) : (
                <Button
                  className={cwSecondaryBtnClass}
                  disabled={!enabled || Boolean(busy)}
                  onClick={() =>
                    void run("connect", () =>
                      google
                        ? beginGoogleConnection(
                            client,
                            account,
                            capability as
                              | "email"
                              | "calendar"
                              | "drive"
                              | "email_read"
                              | "calendar_read",
                          )
                        : provider === "microsoft"
                          ? beginMicrosoftConnection(
                              client,
                              account,
                              capability as
                                | "email"
                                | "calendar"
                                | "email_read"
                                | "calendar_read",
                            )
                          : beginLinkedInConnection(client, account),
                    )
                  }
                >
                  Connect {controlLabel}
                </Button>
              )}
            </div>
          );
        })}
      </div>
      <p className={cwFineprintClass}>
        {provider === "google" ? (
          <>
            Google permissions can also be removed in your{" "}
            <a
              href="https://myaccount.google.com/connections"
              target="_blank"
              rel="noreferrer"
            >
              Google Account
            </a>
            .
          </>
        ) : provider === "microsoft" ? (
          <>
            Microsoft permissions can also be reviewed in your Microsoft
            account's app permissions.
          </>
        ) : (
          <>
            LinkedIn publishing uses only your connected personal member and the
            post text you explicitly approve. No feed-read, company-page, media,
            comments, likes, scheduling, edit, or delete permission is used.
          </>
        )}
      </p>
      <div
        className={`${cwLayoutClass} mt-6 max-[680px]:flex max-[680px]:flex-col`}
      >
        <div className={cwComposeClass}>
          <div className="mb-[27px] flex items-start gap-[13px]">
            <span className="font-semibold rounded-lg bg-primary-soft p-[9px] text-[11px] text-primary">
              01
            </span>
            <div>
              <h2 className="font-semibold mt-px mb-[5px] text-[16px] tracking-[-0.025em]">
                {composing ? "Prepare an action" : "Action details"}
              </h2>
              <p className="m-0 text-[11px] text-muted-foreground">
                {composing
                  ? "Nothing is sent when you prepare a preview."
                  : "This preview is saved exactly as shown."}
              </p>
            </div>
          </div>
          {composing ? (
            <form className="grid gap-[19px]" onSubmit={prepare}>
              <label className={cwFieldLabelClass}>
                Action type
                <select
                  className={cwInputClass}
                  aria-label="Action type"
                  value={mode}
                  onChange={(event) =>
                    setMode(
                      event.target.value as
                        | "email"
                        | "negotiation"
                        | "calendar"
                        | "drive"
                        | "social",
                    )
                  }
                  disabled={Boolean(busy) || Boolean(replyParentId)}
                >
                  {provider === "linkedin" ? (
                    <option value="social">Publish a LinkedIn post</option>
                  ) : (
                    <>
                      <option value="email">Send an email</option>
                      {negotiationEnabled && (
                        <option value="negotiation">
                          Commit negotiated terms by email
                        </option>
                      )}
                      <option value="calendar">Create a calendar event</option>
                      {provider === "google" && documentSharingEnabled && (
                        <option value="drive">Share a document</option>
                      )}
                    </>
                  )}
                </select>
              </label>
              <p className="m-0 p-3 rounded-[7px] bg-primary-soft text-[12px] break-words text-muted-foreground">
                {currentConnection ? (
                  <>
                    {mode === "social" ? (
                      <strong>Connected LinkedIn personal member</strong>
                    ) : (
                      <>
                        From <strong>{currentConnection.email}</strong>
                      </>
                    )}
                    {mode === "calendar" && " · Primary calendar"}
                    {mode === "drive" && " · Google Drive"}
                  </>
                ) : (
                  `Connect ${provider === "linkedin" ? "LinkedIn" : provider === "google" ? (mode === "email" || mode === "negotiation" ? "Gmail" : mode === "calendar" ? "Google Calendar" : "Google Drive") : mode === "email" || mode === "negotiation" ? "Microsoft Mail" : "Microsoft Calendar"} above to continue.`
                )}
              </p>
              {mode !== "social" &&
                !replyParentId &&
                (recipientDirectoryEnabled || savedRecipients.length > 0) && (
                  <fieldset className={cwFieldsetClass}>
                    <legend className="px-1.5 text-[12px] text-muted-foreground">
                      Saved recipients
                    </legend>
                    {recipientDirectoryEnabled && (
                      <>
                        <div className="gap-3 grid grid-cols-2 max-[680px]:grid-cols-1">
                          <label className={cwFieldLabelClass}>
                            Name
                            <input
                              className={cwInputClass}
                              dir="auto"
                              value={recipientName}
                              onChange={(event) =>
                                setRecipientName(event.target.value)
                              }
                              maxLength={80}
                              placeholder="e.g. Finance team"
                            />
                          </label>
                          <label className={cwFieldLabelClass}>
                            Email
                            <input
                              className={cwInputClass}
                              dir="ltr"
                              type="email"
                              value={recipientEmail}
                              onChange={(event) =>
                                setRecipientEmail(event.target.value)
                              }
                              maxLength={254}
                              placeholder="name@example.com"
                            />
                          </label>
                        </div>
                        <Button
                          type="button"
                          className={cwSecondaryBtnClass}
                          disabled={
                            Boolean(busy) ||
                            !recipientName.trim() ||
                            !recipientEmail.trim()
                          }
                          onClick={() => void saveRecipient()}
                        >
                          {busy === "save-recipient"
                            ? "Saving…"
                            : "Save recipient"}
                        </Button>
                      </>
                    )}
                    {savedRecipients.length > 0 ? (
                      <div className="gap-4 grid grid-cols-2 max-[680px]:grid-cols-1">
                        {savedRecipients.map((item) => (
                          <div
                            className="min-w-0 gap-3 flex flex-wrap items-center justify-between rounded-xl border border-border bg-card p-[18px]"
                            key={item.id}
                          >
                            <div>
                              <strong className="text-[13px]" dir="auto">
                                {item.name}
                              </strong>
                              <small
                                className="mt-[7px] block text-[11px] break-words text-muted-foreground"
                                dir="ltr"
                              >
                                {item.email}
                              </small>
                            </div>
                            <div>
                              <Button
                                type="button"
                                className={cwTextBtnClass}
                                disabled={
                                  Boolean(busy) || !recipientDirectoryEnabled
                                }
                                onClick={() => addSavedRecipient(item)}
                              >
                                {mode === "email" || mode === "negotiation"
                                  ? "Add to To"
                                  : mode === "calendar"
                                    ? "Add guest"
                                    : "Use recipient"}
                              </Button>
                              <Button
                                type="button"
                                className={cwTextBtnClass}
                                disabled={Boolean(busy)}
                                onClick={() => void removeSavedRecipient(item)}
                              >
                                Remove
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      recipientDirectoryEnabled && (
                        <small className="text-[11px] leading-[1.7] text-muted-foreground">
                          No saved recipients yet.
                        </small>
                      )
                    )}
                    <small className="text-[11px] leading-[1.7] text-muted-foreground">
                      Saved recipients are private Shuddho shortcuts. Selecting
                      one only copies its exact email address into this draft;
                      the final immutable preview is still what you approve.
                      Agents cannot resolve or select saved recipients.
                    </small>
                  </fieldset>
                )}
              {mode === "email" ? (
                <>
                  {replyParentId && (
                    <p className={cwNoticeClass}>
                      This reply keeps the original To/Cc recipients and
                      subject. Bcc and attachments are disabled so the approved
                      Gmail thread cannot be widened.
                    </p>
                  )}
                  <label className={cwFieldLabelClass}>
                    To
                    <input
                      className={cwInputClass}
                      dir="ltr"
                      value={to}
                      onChange={(event) => setTo(event.target.value)}
                      required
                      readOnly={Boolean(replyParentId)}
                      maxLength={5100}
                      placeholder="name@example.com"
                    />
                  </label>
                  <div className="gap-3 grid grid-cols-2 max-[680px]:grid-cols-1">
                    <label className={cwFieldLabelClass}>
                      Cc
                      <input
                        className={cwInputClass}
                        dir="ltr"
                        value={cc}
                        onChange={(event) => setCc(event.target.value)}
                        readOnly={Boolean(replyParentId)}
                        maxLength={5100}
                      />
                    </label>
                    <label className={cwFieldLabelClass}>
                      Bcc
                      <input
                        className={cwInputClass}
                        dir="ltr"
                        value={bcc}
                        onChange={(event) => setBcc(event.target.value)}
                        readOnly={Boolean(replyParentId)}
                        maxLength={5100}
                      />
                    </label>
                  </div>
                  <small className="text-[11px] leading-[1.7] text-muted-foreground">
                    {replyParentId
                      ? "Thread authority comes only from the confirmed Shuddho parent email; Shuddho does not read your mailbox."
                      : "Use full email addresses, separated by commas. Up to 20 recipients in total."}
                  </small>
                  <label className={cwFieldLabelClass}>
                    Subject
                    <input
                      className={cwInputClass}
                      dir="auto"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      required
                      readOnly={Boolean(replyParentId)}
                      maxLength={300}
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Message
                    <textarea
                      className={cwTextareaClass}
                      dir="auto"
                      rows={9}
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      required
                      maxLength={20000}
                    />
                  </label>
                  {!replyParentId &&
                    attachmentsEnabled &&
                    artifacts.length > 0 && (
                      <fieldset className={cwFieldsetClass}>
                        <legend className="px-1.5 text-[12px] text-muted-foreground">
                          Attach Shuddho artifacts (optional)
                        </legend>
                        {artifacts
                          .filter((item) => {
                            const type = item.content_type
                              .split(";", 1)[0]
                              .toLowerCase();
                            return [
                              "application/pdf",
                              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                              "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                              "text/plain",
                            ].includes(type);
                          })
                          .slice(0, 30)
                          .map((item) => {
                            const selected = selectedAttachments.includes(
                              item.id,
                            );
                            const selectedBytes = artifacts
                              .filter((value) =>
                                selectedAttachments.includes(value.id),
                              )
                              .reduce((sum, value) => sum + value.byte_size, 0);
                            const unavailable =
                              !selected &&
                              (selectedAttachments.length >= 3 ||
                                selectedBytes + item.byte_size >
                                  2 * 1024 * 1024);
                            return (
                              <label
                                className="gap-2 flex items-center text-[12px]"
                                key={item.id}
                              >
                                <input
                                  type="checkbox"
                                  name="attachment_id"
                                  value={item.id}
                                  checked={selected}
                                  disabled={Boolean(busy) || unavailable}
                                  onChange={(event) => {
                                    const next = event.target.checked
                                      ? [
                                          ...selectedAttachmentsRef.current,
                                          item.id,
                                        ]
                                      : selectedAttachmentsRef.current.filter(
                                          (id) => id !== item.id,
                                        );
                                    setAttachmentSelection([...new Set(next)]);
                                  }}
                                />
                                <span>
                                  {item.filename} ·{" "}
                                  {(item.byte_size / 1024).toFixed(0)} KB · SHA{" "}
                                  {item.sha256.slice(0, 8)}
                                  {item.created_at
                                    ? ` · ${new Date(item.created_at).toLocaleDateString()}`
                                    : ""}
                                </span>
                              </label>
                            );
                          })}
                        <small className="text-[11px] leading-[1.7] text-muted-foreground">
                          Up to 3 existing Shuddho artifacts, 2 MB total. The
                          exact artifact hashes are bound to approval.
                        </small>
                      </fieldset>
                    )}
                  <p className={cwFineprintClass}>
                    Plain-text email, sent immediately after approval.
                    {attachmentsEnabled
                      ? " Attachments must already exist in this Shuddho workspace."
                      : " Attachments are disabled in this deployment."}
                  </p>
                </>
              ) : mode === "negotiation" ? (
                <>
                  <p className={cwNoticeClass}>
                    This is a binding commitment action. A changed recipient,
                    message, summary, or term requires a completely fresh
                    approval preview.
                  </p>
                  <label className={cwFieldLabelClass}>
                    Primary counterparty email
                    <input
                      className={cwInputClass}
                      dir="ltr"
                      value={to}
                      onChange={(event) => setTo(event.target.value)}
                      required
                      maxLength={254}
                      placeholder="counterparty@example.com"
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Cc
                    <input
                      className={cwInputClass}
                      dir="ltr"
                      value={cc}
                      onChange={(event) => setCc(event.target.value)}
                      maxLength={5100}
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Counterparty name or organization
                    <input
                      className={cwInputClass}
                      dir="auto"
                      value={counterparty}
                      onChange={(event) => setCounterparty(event.target.value)}
                      required
                      maxLength={300}
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Subject
                    <input
                      className={cwInputClass}
                      dir="auto"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      required
                      maxLength={300}
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Commitment summary
                    <textarea
                      className={cwTextareaClass}
                      dir="auto"
                      rows={4}
                      value={commitmentSummary}
                      onChange={(event) =>
                        setCommitmentSummary(event.target.value)
                      }
                      required
                      maxLength={2000}
                      placeholder="Exact binding commitment being made"
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Final terms
                    <textarea
                      className={cwTextareaClass}
                      dir="auto"
                      rows={6}
                      value={negotiationTerms}
                      onChange={(event) =>
                        setNegotiationTerms(event.target.value)
                      }
                      required
                      maxLength={12000}
                      placeholder={
                        "Price=USD 5,000\nDelivery=30 days\nCancellation=Non-refundable after acceptance"
                      }
                    />
                    <small className="font-normal text-[10px] text-muted-foreground">
                      One exact term per line as Name=Value. Each name must be
                      unique.
                    </small>
                  </label>
                  <label className={cwFieldLabelClass}>
                    Message
                    <textarea
                      className={cwTextareaClass}
                      dir="auto"
                      rows={9}
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      required
                      maxLength={20000}
                    />
                  </label>
                  <p className={cwFineprintClass}>
                    Exactly one primary counterparty; Bcc and attachments are
                    disabled. The immutable approval binds the full message and
                    every final term. If provider acceptance becomes uncertain,
                    Shuddho will not resend blindly.
                  </p>
                </>
              ) : mode === "calendar" ? (
                <>
                  <label className={cwFieldLabelClass}>
                    Event title
                    <input
                      className={cwInputClass}
                      dir="auto"
                      required
                      maxLength={300}
                      value={eventTitle}
                      onChange={(event) => setEventTitle(event.target.value)}
                    />
                  </label>
                  <div className="gap-3 grid grid-cols-2 max-[680px]:grid-cols-1">
                    <label className={cwFieldLabelClass}>
                      Starts
                      <input
                        className={cwInputClass}
                        type="datetime-local"
                        required
                        value={start}
                        onChange={(event) => setStart(event.target.value)}
                      />
                    </label>
                    <label className={cwFieldLabelClass}>
                      Ends
                      <input
                        className={cwInputClass}
                        type="datetime-local"
                        required
                        value={end}
                        onChange={(event) => setEnd(event.target.value)}
                      />
                    </label>
                  </div>
                  <label className={cwFieldLabelClass}>
                    Time zone
                    <input
                      className={cwInputClass}
                      required
                      maxLength={80}
                      value={timeZone}
                      onChange={(event) => setTimeZone(event.target.value)}
                      placeholder="Asia/Dhaka"
                    />
                  </label>
                  <small className="text-[11px] leading-[1.7] text-muted-foreground">
                    Use an IANA time zone such as Asia/Dhaka, Asia/Kolkata or
                    America/New_York.
                  </small>
                  <label className={cwFieldLabelClass}>
                    Guests
                    <input
                      className={cwInputClass}
                      dir="ltr"
                      value={attendees}
                      onChange={(event) => setAttendees(event.target.value)}
                      maxLength={5100}
                      placeholder="Optional email addresses, separated by commas"
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Location
                    <input
                      className={cwInputClass}
                      dir="auto"
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      maxLength={500}
                    />
                  </label>
                  <label className={cwFieldLabelClass}>
                    Event description
                    <textarea
                      className={cwTextareaClass}
                      dir="auto"
                      rows={4}
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      maxLength={20000}
                    />
                  </label>
                  {remindersEnabled && (
                    <label className={cwFieldLabelClass}>
                      Reminder
                      <select
                        className={cwInputClass}
                        aria-label="Reminder"
                        value={reminderMinutes}
                        onChange={(event) =>
                          setReminderMinutes(
                            Number(event.target.value) as
                              0 | 5 | 10 | 15 | 30 | 60 | 120 | 1440,
                          )
                        }
                        disabled={Boolean(busy)}
                      >
                        <option value={0}>None</option>
                        <option value={5}>5 minutes before</option>
                        <option value={10}>10 minutes before</option>
                        <option value={15}>15 minutes before</option>
                        <option value={30}>30 minutes before</option>
                        <option value={60}>1 hour before</option>
                        <option value={120}>2 hours before</option>
                        <option value={1440}>1 day before</option>
                      </select>
                    </label>
                  )}
                  <p className={cwFineprintClass}>
                    A single event in your primary calendar. Invitations are
                    sent to all listed guests, who can see each other.
                    {remindersEnabled
                      ? " You may add one explicit reminder."
                      : " Reminders are disabled in this deployment."}{" "}
                    No video link is requested.
                  </p>
                </>
              ) : mode === "drive" ? (
                <>
                  <label className={cwFieldLabelClass}>
                    Recipient
                    <input
                      className={cwInputClass}
                      dir="ltr"
                      type="email"
                      value={shareRecipient}
                      onChange={(event) =>
                        setShareRecipient(event.target.value)
                      }
                      required
                      maxLength={254}
                      placeholder="name@example.com"
                    />
                  </label>
                  <fieldset className={cwFieldsetClass}>
                    <legend className="px-1.5 text-[12px] text-muted-foreground">
                      Document to share
                    </legend>
                    {artifacts
                      .filter((item) => {
                        const type = item.content_type
                          .split(";", 1)[0]
                          .toLowerCase();
                        return (
                          item.byte_size <= 8 * 1024 * 1024 &&
                          [
                            "application/pdf",
                            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                            "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                            "text/plain",
                          ].includes(type)
                        );
                      })
                      .slice(0, 30)
                      .map((item) => (
                        <label
                          className="gap-2 flex items-center text-[12px]"
                          key={item.id}
                        >
                          <input
                            type="radio"
                            name="shared_artifact_id"
                            value={item.id}
                            checked={selectedSharedArtifact === item.id}
                            disabled={Boolean(busy)}
                            onChange={() => setSelectedSharedArtifact(item.id)}
                          />
                          <span>
                            {item.filename} ·{" "}
                            {(item.byte_size / 1024).toFixed(0)} KB · SHA{" "}
                            {item.sha256.slice(0, 8)}
                          </span>
                        </label>
                      ))}
                    <small className="text-[11px] leading-[1.7] text-muted-foreground">
                      Exactly one existing Shuddho artifact, up to 8 MB. Its
                      full SHA-256 is bound to your approval.
                    </small>
                  </fieldset>
                  <p className={cwFineprintClass}>
                    Google Drive only. Shuddho uploads this exact artifact and
                    grants this exact recipient reader access. No public link,
                    folder browsing, writer access, or contact lookup.
                  </p>
                </>
              ) : (
                <>
                  <label className={cwFieldLabelClass}>
                    LinkedIn post
                    <textarea
                      className={cwTextareaClass}
                      dir="auto"
                      rows={10}
                      value={socialText}
                      onChange={(event) => setSocialText(event.target.value)}
                      required
                      minLength={1}
                      maxLength={3000}
                    />
                  </label>
                  <span className="font-normal text-right text-[10px] text-muted-foreground">
                    {socialText.length.toLocaleString()} / 3,000 characters
                  </span>
                  <p className={cwFineprintClass}>
                    Personal LinkedIn profile only. Public text post only. The
                    exact text and connected member are bound to your immutable
                    approval preview. No media, organization page, feed read,
                    scheduling, comments, reactions, edit, delete, or Agent
                    publishing authority.
                  </p>
                </>
              )}
              <Button
                type="submit"
                className={cwPrimaryBtnClass}
                disabled={
                  !enabled ||
                  !currentConnection ||
                  Boolean(busy) ||
                  (mode === "drive" &&
                    (!selectedSharedArtifact ||
                      recipients(shareRecipient).length !== 1)) ||
                  (mode === "negotiation" &&
                    (!personalTransactionsEnabled ||
                      recipients(to).length !== 1 ||
                      !counterparty.trim() ||
                      !commitmentSummary.trim() ||
                      !negotiationTerms.trim()))
                }
              >
                {busy === "prepare" ? "Preparing…" : "Review action"}
                <span aria-hidden="true">→</span>
              </Button>
            </form>
          ) : action ? (
            <ActionPreview action={action} busy={busy} edit={edit} />
          ) : null}
        </div>
        <div className="min-w-0 scroll-mt-[18px]">
          <ActionReview
            action={action}
            composing={composing}
            busy={busy}
            checked={checked}
            setChecked={setChecked}
            enabled={enabled}
            personalTransactionsEnabled={personalTransactionsEnabled}
            threadingEnabled={threadingEnabled}
            startThreadReply={startThreadReply}
            approve={(reviewed) =>
              void run("approve", async () =>
                updateAction(await client.approveAction(reviewed)),
              )
            }
            cancel={(id) =>
              void run("cancel", async () =>
                updateAction(await client.cancelAction(id)),
              )
            }
            reconcile={(id) =>
              void run("reconcile", async () =>
                updateAction(await client.reconcileAction(id)),
              )
            }
          />
          <section className="cw-history mt-7">
            <div className="px-0.5 flex items-center justify-between pb-[13px]">
              <h2 className="m-0 font-semibold text-[13px] text-muted-foreground">
                Recent actions
              </h2>
              <Button
                className={cwTextBtnClass}
                onClick={() => {
                  setReload((x) => x + 1);
                  if (action)
                    void run("refresh", async () =>
                      updateAction(await client.action(action.id)),
                    );
                }}
              >
                Refresh actions
              </Button>
            </div>
            {history.length ? (
              <ul className={cwHistoryListClass}>
                {history.map((item, idx) => (
                  <li
                    className={idx > 0 ? "border-t border-border" : ""}
                    key={item.id}
                  >
                    <Button
                      className={cwHistoryItemBtnClass}
                      aria-pressed={action?.id === item.id}
                      disabled={Boolean(busy)}
                      onClick={() =>
                        void run("open", async () =>
                          openAction(await client.action(item.id)),
                        )
                      }
                    >
                      <div className="min-w-0">
                        <strong
                          className="font-medium block truncate text-[11px] text-muted-foreground"
                          dir="auto"
                        >
                          {title(item)}
                        </strong>
                        <small className="mt-1.5 block text-[9px] text-subtle">
                          {isReservation(item.kind)
                            ? "Restaurant reservation"
                            : isSocial(item.kind)
                              ? "LinkedIn post"
                              : isNegotiation(item.kind)
                                ? "Negotiation commitment"
                                : isEmail(item.kind)
                                  ? "Email"
                                  : isDocumentShare(item.kind)
                                    ? "Document"
                                    : "Calendar"}{" "}
                          ·{" "}
                          {isReservation(item.kind)
                            ? "OpenTable"
                            : isSocial(item.kind)
                              ? "personal member"
                              : item.preview.account}
                        </small>
                      </div>
                      <span className={cwStatusClass(item.state)}>
                        {labels[item.state]}
                      </span>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={cwFineprintClass}>
                Your approved actions and receipts will appear here.
              </p>
            )}
            {!composing && action && (
              <Button
                type="button"
                className={`${cwSecondaryBtnClass} mt-[18px]`}
                disabled={Boolean(busy)}
                onClick={() => startNewAction()}
              >
                Prepare another action
              </Button>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
