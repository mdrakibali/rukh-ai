import type { RefObject } from "react";
import type { ShuddhoPreferences } from "../../lib/preferences";

const SELECT_CLASSES =
  "w-auto min-w-[130px] min-h-[36px] pl-[11px] pr-8 border border-border rounded-[9px] bg-card text-foreground text-[11px] font-semibold hover:border-border-strong";

export function WritingPreferencesBar({
  preferences, onGoal, onTone, reviewToggleRef, mobileReviewOpen, onReview, suggestionCount,
}: {
  preferences: ShuddhoPreferences;
  onGoal: (goal: ShuddhoPreferences["writing_goal"]) => void;
  onTone: (goal: ShuddhoPreferences["tone_goal"]) => void;
  reviewToggleRef: RefObject<HTMLButtonElement>;
  mobileReviewOpen: boolean;
  onReview: () => void;
  suggestionCount: number;
}) {
  return (
    <div
      className="context-bar rukh-writing-context flex items-center flex-wrap gap-[9px] min-h-[42px] p-0 max-[640px]:overflow-x-auto max-[640px]:flex-nowrap max-[640px]:pb-1"
      aria-label="Writing preferences"
    >
      <label className="context-item flex items-center gap-2 text-muted-foreground text-[11px] font-semibold max-[640px]:min-w-max">
        <span>Writing goal</span>
        <select
          className={SELECT_CLASSES}
          value={preferences.writing_goal}
          onChange={({ target }) => onGoal(target.value as ShuddhoPreferences["writing_goal"])}
        >
          <option value="general">General</option>
          <option value="formal">Formal</option>
          <option value="academic">Academic</option>
          <option value="business">Business</option>
          <option value="casual">Casual</option>
          <option value="social">Social</option>
        </select>
      </label>
      <label className="context-item flex items-center gap-2 text-muted-foreground text-[11px] font-semibold max-[640px]:min-w-max">
        <span>Tone</span>
        <select
          className={SELECT_CLASSES}
          value={preferences.tone_goal}
          onChange={({ target }) => onTone(target.value as ShuddhoPreferences["tone_goal"])}
        >
          <option value="neutral">Neutral</option>
          <option value="friendly">Friendly</option>
          <option value="professional">Professional</option>
          <option value="concise">Concise</option>
          <option value="confident">Confident</option>
        </select>
      </label>
      <button
        type="button"
        className="review-toggle hidden max-[900px]:inline-flex items-center justify-center min-h-[38px] px-3 border border-border rounded-[9px] bg-card text-foreground text-[10px] font-semibold cursor-pointer hover:border-border-strong hover:bg-muted max-[640px]:min-h-[44px]"
        ref={reviewToggleRef}
        aria-controls="writing-review-panel"
        aria-expanded={mobileReviewOpen}
        onClick={onReview}
      >
        Review · {suggestionCount}
      </button>
    </div>
  );
}
