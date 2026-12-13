import type { RefObject } from "react";
import type { ShuddhoPreferences } from "../../lib/preferences";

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
    <div className="context-bar rukh-writing-context" aria-label="Writing preferences">
      <label className="context-item">
        <span>Writing goal</span>
        <select value={preferences.writing_goal} onChange={({ target }) => onGoal(target.value as ShuddhoPreferences["writing_goal"])}>
          <option value="general">General</option>
          <option value="formal">Formal</option>
          <option value="academic">Academic</option>
          <option value="business">Business</option>
          <option value="casual">Casual</option>
          <option value="social">Social</option>
        </select>
      </label>
      <label className="context-item">
        <span>Tone</span>
        <select value={preferences.tone_goal} onChange={({ target }) => onTone(target.value as ShuddhoPreferences["tone_goal"])}>
          <option value="neutral">Neutral</option>
          <option value="friendly">Friendly</option>
          <option value="professional">Professional</option>
          <option value="concise">Concise</option>
          <option value="confident">Confident</option>
        </select>
      </label>
      <button
        type="button"
        className="review-toggle"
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
