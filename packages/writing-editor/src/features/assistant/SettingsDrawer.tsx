import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { ShuddhoPreferences } from "../../lib/preferences";
import { upsertUnique } from "./useEditorPreferences";

const FIELD_LABEL_CLASSES = "grid gap-[7px] text-muted-foreground text-[12px] font-semibold";
const FIELD_CONTROL_CLASSES =
  "w-full border border-border rounded-[var(--rukh-radius-sm)] px-3 py-[11px] bg-card dark:bg-surface-raised text-foreground text-[13px] font-normal";

export function SettingsDrawer({
  open, close, preferences, setPreferences, autoAiReview, setAutoAiReview,
  dictionaryDraft, setDictionaryDraft, savePreferences, diagnostics,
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
      className="drawer-backdrop fixed inset-0 z-[80] flex justify-end bg-scrim"
      role="presentation"
      onClick={() => close()}
    >
      <aside
        className="settings-drawer w-[min(440px,100%)] h-full overflow-auto bg-card text-foreground border-l border-border p-[22px] grid content-start gap-4 shadow-md"
        role="dialog"
        aria-modal="true"
        aria-label="Settings"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <div className="review-panel__header flex items-center justify-between gap-2 pb-3 border-b border-border">
          <h2 className="m-0 text-foreground text-[16px] font-bold">Settings</h2>
          <button
            type="button"
            className="review-close inline-grid place-items-center w-9 h-9 border border-border rounded-full bg-muted text-foreground text-[18px] cursor-pointer hover:bg-border"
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
        <label className="checkbox-row flex items-center gap-2.5 text-foreground text-[13px] font-semibold cursor-pointer">
          <input
            type="checkbox"
            className="w-auto m-0 accent-[var(--rukh-accent)]"
            checked={autoAiReview}
            onChange={(event) => setAutoAiReview(event.target.checked)}
          />
          <span>Auto AI review</span>
        </label>
        <label className="checkbox-row flex items-center gap-2.5 text-foreground text-[13px] font-semibold cursor-pointer">
          <input
            type="checkbox"
            className="w-auto m-0 accent-[var(--rukh-accent)]"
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
          className="button-secondary inline-flex items-center justify-center min-h-[40px] px-4 border border-border rounded-full bg-card text-foreground text-[13px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted"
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
          className="button-primary inline-flex items-center justify-center min-h-[40px] px-4 border-0 rounded-full bg-primary text-primary-foreground text-[13px] font-bold cursor-pointer hover:bg-primary-hover"
          onClick={() => void savePreferences()}
        >
          Save settings
        </button>

        {diagnostics}
      </aside>
    </div>
  );
}
