import type { FormEvent, MouseEvent } from "react";
import type { BrowserSession } from "@rukh/coworker-client";
import { Button } from "@rukh/design-system";
import {
  cwFieldLabelClass,
  cwFineprintClass,
  cwInputClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "../../uiClasses";
export type FrameKey =
  "Tab" | "Escape" | "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";
export type TakeoverReason = NonNullable<BrowserSession["takeover_reason"]>;

export function BrowserTakeoverControls({
  selected,
  takeoverFrameUrl,
  takeoverReason,
  setTakeoverReason,
  busy,
  startTakeover,
  refreshTakeoverFrame,
  interactTakeoverClick,
  interactTakeoverKey,
  submitTakeoverInput,
  resume,
  cancel,
  fields: {
    takeoverBy,
    setTakeoverBy,
    takeoverField,
    setTakeoverField,
    takeoverValue,
    setTakeoverValue,
    takeoverSubmit,
    setTakeoverSubmit,
  },
}: {
  selected: BrowserSession;
  takeoverFrameUrl: string;
  takeoverReason: TakeoverReason;
  setTakeoverReason(reason: TakeoverReason): void;
  busy: string;
  startTakeover(): Promise<void>;
  refreshTakeoverFrame(): Promise<void>;
  interactTakeoverClick(event: MouseEvent<HTMLButtonElement>): Promise<void>;
  interactTakeoverKey(key: FrameKey): Promise<void>;
  submitTakeoverInput(event: FormEvent): Promise<void>;
  resume(): void;
  cancel(): void;
  fields: {
    takeoverBy: "label" | "name";
    setTakeoverBy(value: "label" | "name"): void;
    takeoverField: string;
    setTakeoverField(value: string): void;
    takeoverValue: string;
    setTakeoverValue(value: string): void;
    takeoverSubmit: boolean;
    setTakeoverSubmit(value: boolean): void;
  };
}) {
  return selected.takeover_required ? (
    <div className="gap-3 grid">
      <p className={cwFineprintClass}>
        Takeover reason: {selected.takeover_reason || "sensitive input"}.{" "}
        {selected.takeover_reason === "webauthn"
          ? "This takeover is read-only: passkey/security-key credentials are not accepted by Shuddho."
          : "Secrets entered below are sent only to the authenticated backend, encrypted at rest, delivered to the isolated browser worker, and omitted from browser history."}
      </p>
      <div className="cw-browser-frame gap-2.5 p-3 grid rounded-xl border border-border bg-card">
        {takeoverFrameUrl ? (
          selected.takeover_reason === "webauthn" ? (
            <div
              className="cw-browser-frame-surface block w-full overflow-hidden rounded-lg border border-border bg-surface-raised [&_img]:block [&_img]:h-auto [&_img]:w-full"
              aria-label="Read-only WebAuthn takeover frame"
            >
              <img
                src={takeoverFrameUrl}
                alt="Current browser page for read-only WebAuthn takeover inspection"
              />
            </div>
          ) : (
            <Button
              type="button"
              className="cw-browser-frame-surface p-0 block w-full cursor-crosshair overflow-hidden rounded-lg border border-border bg-surface-raised [&_img]:block [&_img]:h-auto [&_img]:w-full"
              disabled={Boolean(busy)}
              onClick={(event) => void interactTakeoverClick(event)}
              aria-label="Human-only supervised browser frame. Click a visible control at this exact location."
            >
              <img
                src={takeoverFrameUrl}
                alt="Current supervised browser page for human-only takeover"
              />
            </Button>
          )
        ) : (
          <div className="cw-browser-frame-empty p-6 rounded-lg border border-dashed border-border text-center text-[12px] text-muted-foreground">
            Visual takeover frame is being prepared.
          </div>
        )}
        {selected.takeover_reason !== "webauthn" && (
          <div
            className="cw-browser-frame-keyboard gap-2 flex flex-wrap items-center"
            aria-label="Human-only takeover navigation keys"
          >
            {(
              [
                "Tab",
                "Escape",
                "ArrowUp",
                "ArrowDown",
                "ArrowLeft",
                "ArrowRight",
              ] as const
            ).map((key) => (
              <Button
                key={key}
                type="button"
                className={cwTextBtnClass}
                disabled={Boolean(busy) || !takeoverFrameUrl}
                onClick={() => void interactTakeoverKey(key)}
              >
                {key}
              </Button>
            ))}
          </div>
        )}
        <div className="cw-browser-frame-actions gap-2.5 leading-relaxed flex flex-wrap items-center text-[11px] text-muted-foreground">
          <Button
            type="button"
            className={cwSecondaryBtnClass}
            disabled={Boolean(busy)}
            onClick={() => void refreshTakeoverFrame()}
          >
            {busy === "takeover-frame" ? "Refreshing…" : "Refresh visual frame"}
          </Button>
          <span>
            {selected.takeover_reason === "webauthn"
              ? "Read-only WebAuthn boundary. Shuddho does not inject, emulate, export, or expose passkey/security-key credentials to the browser worker or DeepSeek."
              : "Human-only control. Every click/key is bound to this exact frame and the same short-lived isolated browser context. If that worker context expires, Shuddho fails closed and requires a fresh frame. DeepSeek never receives the frame or interaction authority."}
          </span>
        </div>
      </div>
      {selected.takeover_reason === "captcha" ? (
        <p className={cwFineprintClass}>
          Use the visual frame yourself for CAPTCHA or other challenge
          interaction. Text/secret injection stays unavailable for CAPTCHA, and
          the agent/model cannot issue these clicks or keys.
        </p>
      ) : selected.takeover_reason === "webauthn" ? (
        <p className={cwFineprintClass}>
          Passkeys and hardware security keys are intentionally fail-closed
          here. Shuddho can show the current page, but this worker cannot
          receive raw WebAuthn credentials, emulate an authenticator, or
          continue authentication through secret injection/click takeover. Use a
          future qualified authenticator handoff rather than bypassing this
          boundary.
        </p>
      ) : (
        <form className="gap-3 grid" onSubmit={submitTakeoverInput}>
          <label className={cwFieldLabelClass}>
            Find sensitive field by
            <select
              className={cwInputClass}
              value={takeoverBy}
              onChange={(event) =>
                setTakeoverBy(event.target.value as "label" | "name")
              }
            >
              <option value="label">Exact label</option>
              <option value="name">Exact name attribute</option>
            </select>
          </label>
          <label className={cwFieldLabelClass}>
            Field identifier
            <input
              className={cwInputClass}
              maxLength={160}
              required
              value={takeoverField}
              onChange={(event) => setTakeoverField(event.target.value)}
            />
          </label>
          <label className={cwFieldLabelClass}>
            Sensitive value
            <input
              className={cwInputClass}
              type="password"
              autoComplete="off"
              maxLength={1000}
              required
              value={takeoverValue}
              onChange={(event) => setTakeoverValue(event.target.value)}
            />
          </label>
          <label className="gap-2 flex items-center text-[12px] text-foreground">
            <input
              type="checkbox"
              checked={takeoverSubmit}
              onChange={(event) => setTakeoverSubmit(event.target.checked)}
            />{" "}
            Submit authentication form after filling
          </label>
          <Button
            className={cwSecondaryBtnClass}
            type="submit"
            disabled={Boolean(busy)}
          >
            {busy === "takeover-input"
              ? "Sending securely…"
              : "Send sensitive input"}
          </Button>
        </form>
      )}
      <div className="gap-2.5 flex flex-wrap items-center">
        <Button
          className={cwSecondaryBtnClass}
          disabled={Boolean(busy)}
          onClick={resume}
        >
          Resume without input
        </Button>
        <Button
          className={cwTextBtnClass}
          disabled={Boolean(busy)}
          onClick={cancel}
        >
          Cancel session
        </Button>
      </div>
    </div>
  ) : (
    !["cancelled", "completed", "expired", "failed"].includes(
      selected.state,
    ) && (
      <div className="gap-3 grid">
        <label className={cwFieldLabelClass}>
          Takeover reason
          <select
            className={cwInputClass}
            value={takeoverReason}
            onChange={(event) =>
              setTakeoverReason(event.target.value as typeof takeoverReason)
            }
          >
            <option value="login">Login / password</option>
            <option value="mfa">MFA / OTP</option>
            <option value="webauthn">Passkey / security key (WebAuthn)</option>
            <option value="sensitive_input">Other sensitive input</option>
            <option value="captcha">CAPTCHA</option>
          </select>
        </label>
        <div className="gap-2.5 flex flex-wrap items-center">
          <Button
            className={cwSecondaryBtnClass}
            disabled={Boolean(busy)}
            onClick={() => void startTakeover()}
          >
            Request takeover
          </Button>
          <Button
            className={cwTextBtnClass}
            disabled={Boolean(busy)}
            onClick={cancel}
          >
            Cancel session
          </Button>
        </div>
      </div>
    )
  );
}
