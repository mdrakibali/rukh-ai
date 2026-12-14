import type { PersonalGoal, PersonalSuggestion, PersonalSuggestionPreferences } from "@rukh/coworker-client";
import { cwAgentRunClass, cwEyebrowClass, cwFineprintClass, cwSecondaryBtnClass, cwTextBtnClass } from "../../uiClasses";

export function GoalSuggestions({
  suggestionPreferences, busy, setSuggestionsEnabled, setSuggestionDeliveryEnabled, setSuggestionEventDeliveryEnabled,
  eventTimezone, suggestionRankingMode, suggestions, goals, rankSuggestions, reviewSuggestion, dismissSuggestion,
}: {
  suggestionPreferences: PersonalSuggestionPreferences;
  busy: string;
  setSuggestionsEnabled(enabled: boolean): Promise<void>;
  setSuggestionDeliveryEnabled(enabled: boolean): Promise<void>;
  setSuggestionEventDeliveryEnabled(enabled: boolean): Promise<void>;
  eventTimezone: string;
  suggestionRankingMode: "deterministic" | "model";
  suggestions: PersonalSuggestion[];
  goals: PersonalGoal[];
  rankSuggestions(): Promise<void>;
  reviewSuggestion(item: PersonalSuggestion): void;
  dismissSuggestion(item: PersonalSuggestion): Promise<void>;
}) {
  return <section className={`${cwAgentRunClass} grid gap-2.5`} aria-label="Goal suggestions">
    <span className={cwEyebrowClass}>Personal agent · PA-10 preview</span>
    <h2 className="m-0 text-[16px] font-semibold text-foreground">Quiet goal suggestions</h2>
    <label className="flex items-start gap-2 text-[12px] text-foreground"><input className="mt-0.5" type="checkbox" checked={suggestionPreferences.enabled} disabled={Boolean(busy)}
      onChange={event => void setSuggestionsEnabled(event.target.checked)} /> Show deterministic suggestions from my owned goal timing and authorized-resource metadata</label>
    <p className={cwFineprintClass}>Off by default. Previewing a suggestion does not start runs, create automations, contact providers, or grant delivery authority. No model call is used.</p>
    <label className="flex items-start gap-2 text-[12px] text-foreground"><input className="mt-0.5" type="checkbox"
      checked={suggestionPreferences.delivery_enabled}
      disabled={Boolean(busy) || !suggestionPreferences.enabled || !suggestionPreferences.delivery_available}
      onChange={event => void setSuggestionDeliveryEnabled(event.target.checked)} /> Deliver eligible deterministic suggestions to my existing in-app Notifications inbox</label>
    <p className={cwFineprintClass}>{suggestionPreferences.delivery_available
      ? "Delivery has a separate opt-in, uses the goal timezone with 22:00–07:00 quiet hours, and never starts work by itself."
      : "In-app suggestion delivery is unavailable until the existing Automations/Notifications capability is enabled."}</p>
    <label className="flex items-start gap-2 text-[12px] text-foreground"><input className="mt-0.5" type="checkbox"
      checked={suggestionPreferences.event_delivery_enabled}
      disabled={Boolean(busy) || !suggestionPreferences.enabled || !suggestionPreferences.delivery_enabled || !suggestionPreferences.event_delivery_available}
      onChange={event => void setSuggestionEventDeliveryEnabled(event.target.checked)} /> Notify me in Shuddho when a subscribed connected email or calendar source reports an update</label>
    <p className={cwFineprintClass}>{suggestionPreferences.event_delivery_available
      ? `Separate opt-in. Update notices are coalesced, use 22:00–07:00 quiet hours in ${suggestionPreferences.event_timezone || eventTimezone}, and never inspect connected message/calendar bodies for relevance or start work.`
      : "Connected-context update notices require the existing connected-reads capability."}</p>
    {suggestionPreferences.enabled && suggestions.length > 1 && <div className="cw-proposal-controls"><div className="flex flex-wrap items-center gap-2.5">
      <button type="button" className={cwSecondaryBtnClass}
        disabled={Boolean(busy) || !suggestionPreferences.model_relevance_available}
        onClick={() => void rankSuggestions()}>
        {busy === "suggestion-ranking" ? "Ranking…" : "Rank these suggestions with AI"}
      </button>
      <span className={cwFineprintClass}>{suggestionPreferences.model_relevance_available
        ? `Explicit review only · current order: ${suggestionRankingMode === "model" ? "AI-ranked" : "deterministic"} · the candidate set and delivery state cannot change.`
        : "AI ranking is unavailable until its separately reviewed model-relevance gate is enabled."}</span>
    </div></div>}
    {suggestionPreferences.enabled && (suggestions.length === 0
      ? <p className={cwFineprintClass}>No relevant bounded suggestion right now.</p>
      : <div className="cw-proposals grid gap-2.5">{suggestions.map(item => <div key={item.id} className="cw-agent-run grid gap-2 rounded-xl border border-border bg-surface-raised p-4">
          <strong className="text-[13px] text-foreground">{goals.find(goal => goal.id === item.goal_id)?.objective ?? "Owned goal"}</strong>
          <p className="m-0 text-[12px] text-muted-foreground">{item.reason}</p>
          <div className="cw-agent-meta flex flex-wrap gap-x-3.5 gap-y-1 text-[11px] text-muted-foreground"><span>Goal revision {item.goal_revision}</span>{item.due_at && <span>Due {new Date(item.due_at).toLocaleString()}</span>}{item.context_resource_count > 0 && <span>{item.context_resource_count} authorized resource{item.context_resource_count === 1 ? "" : "s"}</span>}</div>
          <div className="cw-proposal-controls"><div className="flex flex-wrap items-center gap-2.5">
            <button type="button" className={cwSecondaryBtnClass} disabled={Boolean(busy)} onClick={() => reviewSuggestion(item)}>{item.action === "open_automations" ? "Review automations" : "Review goal"}</button>
            <button type="button" className={cwTextBtnClass} disabled={Boolean(busy)} onClick={() => void dismissSuggestion(item)}>{busy === "dismiss:" + item.id ? "Dismissing…" : "Dismiss"}</button>
          </div></div>
        </div>)}</div>)}
  </section>;
}
