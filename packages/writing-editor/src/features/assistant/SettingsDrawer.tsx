import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { ShuddhoPreferences } from "../../lib/preferences";
import { upsertUnique } from "./useEditorPreferences";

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
      className="drawer-backdrop"
      role="presentation"
      onClick={() => close()}
    >
      <aside
        className="settings-drawer bg-card text-foreground border-l border-border"
        role="dialog"
        aria-modal="true"
        aria-label="Settings"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <div className="review-panel__header flex items-center justify-between gap-2">
          <h2>Settings</h2>
          <button
            type="button"
            className="review-close"
            aria-label="Close settings"
            onClick={() => close()}
          >
            ×
          </button>
        </div>
        <label>
          Writing goal
          <select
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
        <label>
          Tone
          <select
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
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={autoAiReview}
            onChange={(event) => setAutoAiReview(event.target.checked)}
          />
          <span>Auto AI review</span>
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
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
        <label>
          Personal dictionary
          <input
            value={dictionaryDraft}
            placeholder="নতুন শব্দ"
            onChange={(event) => setDictionaryDraft(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="button-secondary"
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
          className="button-primary"
          onClick={() => void savePreferences()}
        >
          Save settings
        </button>

        {diagnostics}
      </aside>
    </div>
  );
}
