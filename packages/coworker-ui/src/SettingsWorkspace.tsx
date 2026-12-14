import { useEffect, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import { ThemeToggle, Button } from "@rukh/design-system";
import {
  cwDesignedPageClass,
  cwErrorClass,
  cwFieldLabelClass,
  cwInputClass,
  cwNoticeClass,
  cwPageHeadingClass,
  cwPrimaryCompactClass,
} from "./uiClasses";
export default function SettingsWorkspace({
  client,
  email,
}: {
  client: CoworkerClient;
  email: string;
}) {
  const [preferences, setPreferences] = useState<{
    language: string;
    writing_goal: string;
    tone_goal: string;
    personal_dictionary: string[];
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    client
      .me(controller.signal)
      .then((profile) => {
        if (!controller.signal.aborted)
          setPreferences({
            language: "bn",
            writing_goal: "general",
            tone_goal: "neutral",
            personal_dictionary: [],
            ...profile.preferences,
          });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Settings could not be loaded.",
          );
      });
    return () => controller.abort();
  }, [client]);
  async function save(event: FormEvent) {
    event.preventDefault();
    if (!preferences || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await client.savePreferences(preferences);
      setNotice("Preferences saved.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Preferences could not be saved.",
      );
    } finally {
      setBusy(false);
    }
  }
  const cardClass =
    "mb-6 max-w-[720px] rounded-[14px] border border-border bg-card p-7 max-[900px]:p-5";
  return (
    <section className={cwDesignedPageClass} aria-label="Settings">
      <header className={cwPageHeadingClass}>
        <div>
          <h1 className="m-0 mb-3 font-semibold text-[28px] tracking-[-0.5px] max-[900px]:text-[25px]">
            Make Rukh work for you.
          </h1>
          <p className="m-0 max-w-[630px] text-[14px] leading-[1.7] whitespace-pre-wrap text-muted-foreground">
            Manage your account preferences and appearance.
          </p>
        </div>
      </header>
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
      <section className={cardClass}>
        <h2 className="m-0 mb-5 font-semibold text-[18px]">Account</h2>
        <p className="m-0 mb-5 text-[14px] text-muted-foreground">{email}</p>
        <h2 className="m-0 mb-5 font-semibold text-[18px]">Appearance</h2>
        <ThemeToggle />
      </section>
      <form className={cardClass} onSubmit={save}>
        <h2 className="m-0 mb-5 font-semibold text-[18px]">
          Writing preferences
        </h2>
        {preferences ? (
          <>
            <label className={`${cwFieldLabelClass} my-[18px]`}>
              Preferred language
              <select
                className={`${cwInputClass} bg-background`}
                aria-label="Preferred language"
                disabled={busy}
                value={preferences.language}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    language: event.target.value,
                  })
                }
              >
                <option value="bn">বাংলা</option>
                <option value="en">English</option>
                <option value="ar">العربية</option>
                {!["bn", "en", "ar"].includes(preferences.language) && (
                  <option value={preferences.language}>
                    {preferences.language}
                  </option>
                )}
              </select>
            </label>
            <label className={`${cwFieldLabelClass} my-[18px]`}>
              Writing goal
              <select
                className={`${cwInputClass} bg-background`}
                aria-label="Writing goal"
                disabled={busy}
                value={preferences.writing_goal}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    writing_goal: event.target.value,
                  })
                }
              >
                {[
                  "general",
                  "formal",
                  "academic",
                  "business",
                  "casual",
                  "social",
                ].map((value) => (
                  <option value={value} key={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <Button
              type="submit"
              className={cwPrimaryCompactClass}
              disabled={busy}
            >
              {busy ? "Saving…" : "Save preferences"}
            </Button>
          </>
        ) : (
          <p role="status">
            {error ? "Preferences unavailable." : "Loading preferences…"}
          </p>
        )}
      </form>
    </section>
  );
}
