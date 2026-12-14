import { transportKey, type EndpointContext } from "../transport";
import { identifier, digestIdentifier } from "../validation";
import type {
  PersonalGoal,
  PersonalGoalCreate,
  PersonalSuggestionPreferences,
  PersonalSuggestion,
  AgentRun,
} from "../agent-types";

export const goalsEndpoints = {
  goals(signal?: AbortSignal) {
    return this[transportKey].json<{ enabled: boolean; goals: PersonalGoal[] }>(
      "/api/v1/goals",
      { signal },
    );
  },

  personalSuggestionPreferences(signal?: AbortSignal) {
    return this[transportKey].json<PersonalSuggestionPreferences>(
      "/api/v1/personal-suggestion-preferences",
      { signal },
    );
  },

  savePersonalSuggestionPreferences(
    enabled: boolean,
    deliveryEnabled = false,
    eventDeliveryEnabled = false,
    eventTimezone = "UTC",
  ) {
    return this[transportKey].json<PersonalSuggestionPreferences>(
      "/api/v1/personal-suggestion-preferences",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          delivery_enabled: deliveryEnabled,
          event_delivery_enabled: eventDeliveryEnabled,
          event_timezone: eventTimezone,
        }),
      },
    );
  },

  personalSuggestions(signal?: AbortSignal) {
    return this[transportKey].json<{
      available: boolean;
      enabled: boolean;
      suggestions: PersonalSuggestion[];
    }>("/api/v1/personal-suggestions", { signal });
  },

  rankPersonalSuggestions() {
    return this[transportKey].json<{
      available: boolean;
      enabled: boolean;
      mode: "deterministic" | "model";
      model: string | null;
      prompt_sha256: string | null;
      latency_ms: number;
      suggestions: PersonalSuggestion[];
    }>("/api/v1/personal-suggestions/rank", { method: "POST" });
  },

  dismissPersonalSuggestion(id: string) {
    return this[transportKey].json<{ id: string; state: "dismissed" }>(
      `/api/v1/personal-suggestions/${digestIdentifier(id)}/dismiss`,
      { method: "POST" },
    );
  },

  goal(id: string, signal?: AbortSignal) {
    return this[transportKey].json<PersonalGoal>(
      `/api/v1/goals/${identifier(id)}`,
      { signal },
    );
  },

  createGoal(input: PersonalGoalCreate, key: string) {
    return this[transportKey].json<PersonalGoal>("/api/v1/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  updateGoal(
    id: string,
    revision: number,
    input: Partial<
      Pick<
        PersonalGoalCreate,
        | "objective"
        | "success_criteria"
        | "constraints"
        | "deadline_at"
        | "timezone"
        | "milestones"
        | "budget"
        | "next_review_at"
      >
    >,
  ) {
    return this[transportKey].json<PersonalGoal>(
      `/api/v1/goals/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, ...input }),
      },
    );
  },

  transitionGoal(
    id: string,
    revision: number,
    action: "pause" | "resume" | "cancel",
  ) {
    return this[transportKey].json<PersonalGoal>(
      `/api/v1/goals/${identifier(id)}/${action}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision }),
      },
    );
  },

  runGoal(id: string, revision: number, outputLanguage: string, key: string) {
    return this[transportKey].json<AgentRun>(
      `/api/v1/goals/${identifier(id)}/run`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
        body: JSON.stringify({
          expected_revision: revision,
          output_language: outputLanguage,
        }),
      },
    );
  },
} satisfies ThisType<EndpointContext>;
