import type { ExternalAction } from "@rukh/coworker-client";
import {
  isCalendar,
  isDocumentShare,
  isEmail,
  isNegotiation,
  isReservation,
  isSocial,
  labels,
  title,
} from "./actionLabels";
import { Button } from "@rukh/design-system";
import {
  cwActionDetailsClass,
  cwCardClass,
  cwEyebrowClass,
  cwFineprintClass,
  cwPrimaryBtnClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "../../uiClasses";
const reminderLabel = (minutes: number) =>
  minutes === 1440
    ? "1 day before start"
    : minutes >= 60
      ? `${minutes / 60} ${minutes === 60 ? "hour" : "hours"} before start`
      : `${minutes} minutes before start`;

function ActionPreviewFields({ action }: { action: ExternalAction }) {
  const payload = action.preview.payload;
  if (!payload) return null;
  if (payload.kind === "social_publish_linkedin")
    return (
      <>
        <dt>Provider</dt>
        <dd>LinkedIn</dd>
        <dt>Author</dt>
        <dd>Connected personal member</dd>
        <dt>Visibility</dt>
        <dd>Public</dd>
        <dt>Media</dt>
        <dd>None</dd>
        <dt>Timing</dt>
        <dd>Publish immediately after approval</dd>
      </>
    );
  if (payload.kind === "document_share")
    return (
      <>
        <dt>Document</dt>
        <dd>{action.preview.shared_artifact?.filename}</dd>
        <dt>Artifact SHA-256</dt>
        <dd>
          <code>{action.preview.shared_artifact?.sha256}</code>
        </dd>
        <dt>Recipient</dt>
        <dd>{payload.recipients[0]}</dd>
        <dt>Access</dt>
        <dd>Reader only</dd>
        <dt>Notification</dt>
        <dd>Notify the recipient</dd>
        <dt>Timing</dt>
        <dd>Share immediately after approval</dd>
      </>
    );
  if (payload.kind === "negotiation_commitment_email")
    return (
      <>
        <dt>Transaction class</dt>
        <dd>Binding negotiation commitment</dd>
        <dt>Counterparty</dt>
        <dd>{payload.counterparty}</dd>
        <dt>Primary recipient</dt>
        <dd>{payload.to[0]}</dd>
        <dt>Cc</dt>
        <dd>{payload.cc.join(", ") || "None"}</dd>
        <dt>Commitment</dt>
        <dd dir="auto">{payload.commitment_summary}</dd>
        <dt>Final terms</dt>
        <dd>
          <ul>
            {payload.terms.map((term) => (
              <li key={term.name}>
                <strong>{term.name}:</strong>{" "}
                <span dir="auto">{term.value}</span>
              </li>
            ))}
          </ul>
        </dd>
        <dt>Change policy</dt>
        <dd>Any change requires a fresh preview and approval</dd>
        <dt>Uncertain provider result</dt>
        <dd>Never resend blindly</dd>
        <dt>Timing</dt>
        <dd>Send immediately after approval</dd>
      </>
    );
  if (payload.kind === "restaurant_reservation_create")
    return (
      <>
        <dt>Transaction class</dt>
        <dd>Restaurant reservation</dd>
        <dt>Restaurant</dt>
        <dd>
          {payload.restaurant_name} · ID {payload.restaurant_id}
        </dd>
        <dt>Date & time</dt>
        <dd>
          {payload.date_time.replace("T", " ")} · {payload.time_zone}
        </dd>
        <dt>Party size</dt>
        <dd>{payload.party_size}</dd>
        <dt>Seating</dt>
        <dd>{payload.reservation_attribute}</dd>
        <dt>Dining area</dt>
        <dd>{payload.dining_area_id ?? "Any approved area"}</dd>
        <dt>Environment</dt>
        <dd>{payload.environment ?? "Any approved environment"}</dd>
        <dt>Guest</dt>
        <dd>
          {payload.guest_first_name} {payload.guest_last_name}
        </dd>
        <dt>Guest email</dt>
        <dd>{payload.guest_email}</dd>
        <dt>Guest phone</dt>
        <dd>
          {payload.guest_phone_country_code} {payload.guest_phone_number}
        </dd>
        <dt>Special request</dt>
        <dd>{payload.special_request || "None"}</dd>
        <dt>OpenTable Terms</dt>
        <dd>Accepted version {payload.opentable_terms_version}</dd>
        <dt>Guest contact sharing</dt>
        <dd>Approved for this reservation</dd>
        <dt>Payment</dt>
        <dd>No payment or card authorization permitted</dd>
        <dt>Availability SHA-256</dt>
        <dd>
          <code>{payload.availability_sha256}</code>
        </dd>
        <dt>Change policy</dt>
        <dd>Cancel and create a fresh reservation review for any change</dd>
        <dt>Uncertain provider result</dt>
        <dd>Never retry automatically; check OpenTable manually</dd>
      </>
    );
  if ("title" in payload)
    return (
      <>
        <dt>Calendar</dt>
        <dd>Primary calendar</dd>
        <dt>Starts</dt>
        <dd>{payload.start_at.replace("T", " ")}</dd>
        <dt>Ends</dt>
        <dd>{payload.end_at.replace("T", " ")}</dd>
        <dt>Time zone</dt>
        <dd>{payload.time_zone}</dd>
        <dt>Guests</dt>
        <dd>{payload.attendees.join(", ") || "None"}</dd>
        <dt>Invitations</dt>
        <dd>Notify all listed guests; guests can see each other</dd>
        <dt>Location</dt>
        <dd dir="auto">{payload.location || "None"}</dd>
        <dt>Reminder</dt>
        <dd>
          {payload.kind === "calendar_create_with_reminder"
            ? reminderLabel(payload.reminder_minutes_before_start)
            : "None"}
        </dd>
        <dt>Video</dt>
        <dd>None added</dd>
      </>
    );
  return (
    <>
      <dt>To</dt>
      <dd>{payload.to.join(", ")}</dd>
      <dt>Cc</dt>
      <dd>{payload.cc.join(", ") || "None"}</dd>
      <dt>Bcc</dt>
      <dd>{payload.bcc.join(", ") || "None"}</dd>
      <dt>Attachments</dt>
      <dd>
        {(action.preview.attachments ?? []).length
          ? (action.preview.attachments ?? [])
              .map((item) => item.filename)
              .join(", ")
          : "None"}
      </dd>
      <dt>Timing</dt>
      <dd>Send immediately after approval</dd>
    </>
  );
}

export function ActionPreview({
  action,
  busy,
  edit,
}: {
  action: ExternalAction;
  busy: string;
  edit(): Promise<void>;
}) {
  const payload = action.preview.payload;
  return (
    <>
      <dl
        className={`${cwActionDetailsClass} [&_dd]:m-0 [&_dd]:break-words [&_dd]:whitespace-pre-wrap [&_dt]:text-muted-foreground`}
      >
        <dt>Account</dt>
        <dd>
          <bdi>{action.preview.account}</bdi>
        </dd>
        <ActionPreviewFields action={action} />
      </dl>
      <div
        className="cw-action-content p-5 my-[25px] rounded-lg border border-border bg-surface-raised break-words"
        dir="auto"
      >
        <h3 className="m-0 mb-3.5 text-[15px] leading-[1.7]">
          {title(action)}
        </h3>
        {payload?.kind !== "document_share" &&
          payload?.kind !== "restaurant_reservation_create" && (
            <p className="m-0 text-[14px] leading-[1.9] whitespace-pre-wrap">
              {payload?.kind === "social_publish_linkedin"
                ? payload.text
                : payload && "title" in payload
                  ? payload.description
                  : payload?.body}
            </p>
          )}
        {payload?.kind === "restaurant_reservation_create" && (
          <p className="m-0 text-[14px] leading-[1.9] whitespace-pre-wrap">
            One standard no-payment OpenTable reservation. The exact reviewed
            details cannot be edited from this action.
          </p>
        )}
      </div>
      {action.state === "awaiting_approval" && !isReservation(action.kind) && (
        <Button
          type="button"
          className={cwSecondaryBtnClass}
          disabled={Boolean(busy)}
          onClick={() => void edit()}
        >
          Edit details
        </Button>
      )}
    </>
  );
}

interface ReviewProps {
  action: ExternalAction | null;
  composing: boolean;
  busy: string;
  checked: boolean;
  setChecked(checked: boolean): void;
  enabled: boolean;
  personalTransactionsEnabled: boolean;
  threadingEnabled: boolean;
  approve(action: ExternalAction): void;
  cancel(id: string): void;
  reconcile(id: string): void;
  startThreadReply(action: ExternalAction): void;
}

export function ActionReview({
  action,
  composing,
  busy,
  checked,
  setChecked,
  enabled,
  personalTransactionsEnabled,
  threadingEnabled,
  approve,
  cancel,
  reconcile,
  startThreadReply,
}: ReviewProps) {
  return (
    <section className={`${cwCardClass} cw-result`} aria-label="Action review">
      <span className={cwEyebrowClass}>02 · Review and approve</span>
      <h2 className="mb-2 font-semibold mt-[15px] text-[21px]">
        {action ? labels[action.state] : "You stay in control."}
      </h2>
      {composing || !action ? (
        <p className="m-0 text-[13px] leading-[1.8] text-muted-foreground">
          Your preview will appear here. Check the full message or event details
          before approving.
        </p>
      ) : (
        <>
          <p
            className="m-0 text-[13px] leading-[1.8] text-muted-foreground"
            role="status"
          >
            {action.message}
          </p>
          {action.state === "awaiting_approval" && (
            <>
              <p className={cwFineprintClass}>
                Preview expires{" "}
                {new Date(action.preview.expires_at).toLocaleTimeString()}.
                Approval starts execution within{" "}
                {isReservation(action.kind)
                  ? "two"
                  : isNegotiation(action.kind)
                    ? "three"
                    : "five"}{" "}
                minutes.
              </p>
              <label className="my-6 gap-2.5 flex cursor-pointer items-start text-[12px] leading-[1.8]">
                <input
                  className="mt-[3px] size-[17px] shrink-0 accent-primary"
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => setChecked(event.target.checked)}
                />
                {isReservation(action.kind)
                  ? "I reviewed the exact restaurant, date/time, party size, seating, guest contact, OpenTable Terms acceptance, guest-contact sharing consent, and no-payment scope. Any change requires a fresh reservation review."
                  : isSocial(action.kind)
                    ? "I reviewed the connected LinkedIn member, exact post text, public visibility and immediate publish timing."
                    : isDocumentShare(action.kind)
                      ? "I reviewed the account, exact document hash, recipient and reader access."
                      : isNegotiation(action.kind)
                        ? "I reviewed the exact counterparty, complete message, commitment summary and every final term. I understand any change requires a fresh approval."
                        : "I reviewed the account, recipients, content and timing."}
              </label>
              <Button
                className={cwPrimaryBtnClass}
                disabled={
                  !checked ||
                  !enabled ||
                  Boolean(busy) ||
                  ((isNegotiation(action.kind) || isReservation(action.kind)) &&
                    !personalTransactionsEnabled)
                }
                onClick={() => approve(action)}
              >
                {busy === "approve"
                  ? "Approving…"
                  : isReservation(action.kind)
                    ? "Approve & reserve table"
                    : isSocial(action.kind)
                      ? "Approve & publish to LinkedIn"
                      : isNegotiation(action.kind)
                        ? "Approve binding commitment & send"
                        : isEmail(action.kind)
                          ? "Approve & send email"
                          : isDocumentShare(action.kind)
                            ? "Approve & share document"
                            : "Approve & create event"}
              </Button>
            </>
          )}
          {["awaiting_approval", "queued"].includes(action.state) && (
            <Button
              className={`${cwTextBtnClass} ml-1 mt-3 text-muted-foreground`}
              disabled={Boolean(busy)}
              onClick={() => cancel(action.id)}
            >
              Cancel action
            </Button>
          )}
          {action.state === "outcome_unknown" &&
            (isCalendar(action.kind) || isDocumentShare(action.kind)) &&
            action.preview.provider === "google" && (
              <Button
                className={cwSecondaryBtnClass}
                disabled={Boolean(busy) || !enabled}
                onClick={() => reconcile(action.id)}
              >
                {busy === "reconcile"
                  ? isDocumentShare(action.kind)
                    ? "Checking Drive…"
                    : "Checking calendar…"
                  : isDocumentShare(action.kind)
                    ? "Check Drive result"
                    : "Check calendar result"}
              </Button>
            )}
          {threadingEnabled &&
            action.state === "succeeded" &&
            action.preview.provider === "google" &&
            isEmail(action.kind) &&
            !isNegotiation(action.kind) &&
            action.receipt?.thread_id && (
              <Button
                type="button"
                className={cwSecondaryBtnClass}
                disabled={Boolean(busy)}
                onClick={() => startThreadReply(action)}
              >
                Reply in this Gmail thread
              </Button>
            )}
          {action.receipt && (
            <div className="my-5 rounded-lg border border-success-border bg-success-soft p-[17px] text-[12px] leading-[1.8] text-success">
              <strong>
                {isReservation(action.kind)
                  ? "Reservation confirmed by OpenTable"
                  : isSocial(action.kind)
                    ? "Published on LinkedIn"
                    : isDocumentShare(action.kind)
                      ? "Shared in Google Drive"
                      : action.preview.provider === "microsoft"
                        ? isEmail(action.kind)
                          ? "Accepted by Microsoft Graph"
                          : "Created in Microsoft Calendar"
                        : isEmail(action.kind)
                          ? "Accepted by Gmail"
                          : "Created in Google Calendar"}
              </strong>
              <p className="my-1">
                {isReservation(action.kind)
                  ? `OpenTable confirmed reservation ${action.receipt.confirmation_number ?? ""} for ${action.receipt.party_size ?? "the approved party size"}. No payment or card authorization was performed.`
                  : isSocial(action.kind)
                    ? "LinkedIn confirmed creation of the approved public post. Shuddho does not read engagement, comments, reactions, or your feed."
                    : isDocumentShare(action.kind)
                      ? `Google Drive confirmed reader access for ${action.receipt.recipient ?? "the approved recipient"}. This does not mean the recipient opened the document.`
                      : action.preview.provider === "microsoft"
                        ? isEmail(action.kind)
                          ? "This confirms Microsoft Graph accepted the send request. It does not confirm delivery or reading."
                          : "Microsoft Graph confirmed the event. Guest attendance is not yet confirmed."
                        : isEmail(action.kind)
                          ? "This confirms Gmail accepted the message. It does not confirm delivery or that it was read."
                          : "Google confirmed the event. Guest attendance is not yet confirmed."}
              </p>
              <small>
                {new Date(action.receipt.confirmed_at).toLocaleString()}
              </small>
              {isReservation(action.kind) &&
                action.receipt.confirmation_number && (
                  <code className="mt-2.5 block text-[10px] break-words">
                    Confirmation: {action.receipt.confirmation_number}
                  </code>
                )}
              {action.receipt.provider_id && (
                <code className="mt-2.5 block text-[10px] break-words">
                  Receipt: {action.receipt.provider_id}
                </code>
              )}
            </div>
          )}
          {action.audit && (
            <details className="mt-4 text-[11px] leading-[1.8] text-muted-foreground">
              <summary className="cursor-pointer">Action history</summary>
              <ol>
                {action.audit.map((item, index) => (
                  <li key={index}>
                    {item.action.replace("action.", "").replaceAll("_", " ")} ·{" "}
                    {new Date(item.created_at).toLocaleString()}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </>
      )}
    </section>
  );
}
