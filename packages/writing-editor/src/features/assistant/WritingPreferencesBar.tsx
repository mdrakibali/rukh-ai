import type { RefObject } from "react";
import type { ShuddhoPreferences } from "../../lib/preferences";
import { Button } from "@rukh/design-system";

const SELECT_CLASSES =
  "w-auto min-w-[130px] min-h-[36px] pl-[11px] pr-8 border border-border rounded-[9px] bg-card text-foreground text-[11px] font-semibold hover:border-border-strong";

export function WritingPreferencesBar({
  preferences,
  onGoal,
  onTone,
  reviewToggleRef,
  mobileReviewOpen,
  onReview,
  suggestionCount,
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
      className="context-bar rukh-writing-context p-0 max-[640px]:pb-1 flex min-h-[42px] flex-wrap items-center gap-[9px] max-[640px]:flex-nowrap max-[640px]:overflow-x-auto"
      aria-label="Writing preferences"
    >
      <label className="context-item gap-2 font-semibold flex items-center text-[11px] text-muted-foreground max-[640px]:min-w-max">
        <span>Writing goal</span>
        <select
          className={SELECT_CLASSES}
          value={preferences.writing_goal}
          onChange={({ target }) =>
            onGoal(target.value as ShuddhoPreferences["writing_goal"])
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
      <label className="context-item gap-2 font-semibold flex items-center text-[11px] text-muted-foreground max-[640px]:min-w-max">
        <span>Tone</span>
        <select
          className={SELECT_CLASSES}
          value={preferences.tone_goal}
          onChange={({ target }) =>
            onTone(target.value as ShuddhoPreferences["tone_goal"])
          }
        >
          <option value="neutral">Neutral</option>
          <option value="friendly">Friendly</option>
          <option value="professional">Professional</option>
          <option value="concise">Concise</option>
          <option value="confident">Confident</option>
        </select>
      </label>
      <Button
        type="button"
        className="review-toggle px-3 font-semibold hidden min-h-[38px] cursor-pointer items-center justify-center rounded-[9px] border border-border bg-card text-[10px] text-foreground hover:border-border-strong hover:bg-muted max-[900px]:inline-flex max-[640px]:min-h-[44px]"
        ref={reviewToggleRef}
        aria-controls="writing-review-panel"
        aria-expanded={mobileReviewOpen}
        onClick={onReview}
      >
        Review · {suggestionCount}
      </Button>
    </div>
  );
}
