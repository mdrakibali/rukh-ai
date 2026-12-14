import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { ShuddhoPreferences } from "../../lib/preferences";
import { upsertUnique } from "./useEditorPreferences";

const FIELD_LABEL_CLASSES =
  "grid gap-[7px] text-muted-foreground text-[12px] font-semibold";
const FIELD_CONTROL_CLASSES =
  "w-full border border-border rounded-[var(--rukh-radius-sm)] px-3 py-[11px] bg-card dark:bg-surface-raised text-foreground text-[13px] font-normal";

export function SettingsDrawer({
  open,
  close,
  preferences,
  setPreferences,
  autoAiReview,
  setAutoAiReview,
  dictionaryDraft,
  setDictionaryDraft,
  savePreferences,
  diagnostics,
}: {
  open: boolean;
  close: () => void;
  preferences: ShuddhoPreferences;
  setPreferences: Dispatch<SetStateAction<ShuddhoPreferences>>;
  autoAiReview: boolean;
  setAutoAiReview: (value: boolean) => void;
  dictionaryDraft: string;
  setDictionaryDraft: (value: string) => void;
  savePreferences: () => Promise<void>;
  diagnostics: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="drawer-backdrop inset-0 fixed z-[80] flex justify-end bg-scrim"
      role="presentation"
      onClick={() => close()}
    >
      <aside
        className="settings-drawer gap-4 grid h-full w-[min(440px,100%)] content-start overflow-auto border-l border-border bg-card p-[22px] text-foreground shadow-md"
        role="dialog"
        aria-modal="true"
        aria-label="Settings"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <div className="review-panel__header gap-2 pb-3 flex items-center justify-between border-b border-border">
          <h2 className="m-0 font-bold text-[16px] text-foreground">
            Settings
          </h2>
          <button
            type="button"
            className="review-close w-9 h-9 inline-grid cursor-pointer place-items-center rounded-full border border-border bg-muted text-[18px] text-foreground hover:bg-border"
            aria-label="Close settings"
            onClick={() => close()}
          >
            ×
          </button>
        </div>
        <label className={FIELD_LABEL_CLASSES}>
          Writing goal
          <select
            className={FIELD_CONTROL_CLASSES}
            value={preferences.writing_goal}
            onChange={(event) =>
              setPreferences((current) => ({
                ...current,
                writing_goal: event.target
                  .value as ShuddhoPreferences["writing_goal"],
              }))
            }
          >
            <option value="general">General</option>
            <option value="formal">Formal</option>
            <option value="academic">Academic</option>
            <option value="business">Business</option>
            <option value="casual">Casual</option>
            <option value="social">Social</option>
          </select>
        </label>
        <label className={FIELD_LABEL_CLASSES}>
          Tone
          <select
            className={FIELD_CONTROL_CLASSES}
            value={preferences.tone_goal}
            onChange={(event) =>
              setPreferences((current) => ({
                ...current,
                tone_goal: event.target
                  .value as ShuddhoPreferences["tone_goal"],
              }))
            }
          >
            <option value="neutral">Neutral</option>
            <option value="friendly">Friendly</option>
            <option value="professional">Professional</option>
            <option value="concise">Concise</option>
            <option value="confident">Confident</option>
          </select>
        </label>
        <label className="checkbox-row gap-2.5 font-semibold flex cursor-pointer items-center text-[13px] text-foreground">
          <input
            type="checkbox"
            className="m-0 w-auto accent-[var(--rukh-accent)]"
            checked={autoAiReview}
            onChange={(event) => setAutoAiReview(event.target.checked)}
          />
          <span>Auto AI review</span>
        </label>
        <label className="checkbox-row gap-2.5 font-semibold flex cursor-pointer items-center text-[13px] text-foreground">
          <input
            type="checkbox"
            className="m-0 w-auto accent-[var(--rukh-accent)]"
            checked={preferences.enable_rewrites}
            onChange={(event) =>
              setPreferences((current) => ({
                ...current,
                enable_rewrites: event.target.checked,
              }))
            }
          />
          <span>Rewrite suggestions</span>
        </label>
        <label className={FIELD_LABEL_CLASSES}>
          Personal dictionary
          <input
            className={FIELD_CONTROL_CLASSES}
            value={dictionaryDraft}
            placeholder="নতুন শব্দ"
            onChange={(event) => setDictionaryDraft(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="button-secondary px-4 font-bold inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border border-border bg-card text-[13px] text-foreground hover:border-border-strong hover:bg-muted"
          onClick={() => {
            setPreferences((current) => ({
              ...current,
              personal_dictionary: upsertUnique(
                current.personal_dictionary,
                dictionaryDraft,
              ),
            }));
            setDictionaryDraft("");
          }}
        >
          Add word
        </button>
        <button
          type="button"
          className="button-primary px-4 font-bold inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border-0 bg-primary text-[13px] text-primary-foreground hover:bg-primary-hover"
          onClick={() => void savePreferences()}
        >
          Save settings
        </button>

        {diagnostics}
      </aside>
    </div>
  );
}
