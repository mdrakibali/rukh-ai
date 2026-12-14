import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type {
  AutomationSchedule,
  PersonalAutomation,
  AutomationHistoryItem,
} from "../agent-types";

export const automationsEndpoints = {
  automations(signal?: AbortSignal) {
    return this[transportKey].json<{
      enabled: boolean;
      automations: PersonalAutomation[];
    }>("/api/v1/automations", { signal });
  },

  createAutomation(
    input: {
      goal_id: string;
      goal_revision: number;
      timezone: string;
      schedule: AutomationSchedule;
      run_profile:
        | "goal"
        | "reminder"
        | "briefing"
        | "meeting"
        | "email"
        | "deadline"
        | "proactive";
      connector_read_grant_ids: string[];
      tool_allowlist: PersonalAutomation["tool_allowlist"];
      output_language: string;
      overlap_policy: "skip" | "buffer_one";
      catchup_window_seconds: number;
      quiet_hours: { start: string; end: string } | null;
      expires_at: string | null;
    },
    key: string,
  ) {
    return this[transportKey].json<PersonalAutomation>("/api/v1/automations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify(input),
    });
  },

  updateAutomation(
    id: string,
    revision: number,
    input: {
      schedule?: AutomationSchedule;
      quiet_hours?: { start: string; end: string } | null;
      timezone?: string;
      tool_allowlist?: PersonalAutomation["tool_allowlist"];
      connector_read_grant_ids?: string[];
    },
  ) {
    return this[transportKey].json<PersonalAutomation>(
      `/api/v1/automations/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision, ...input }),
      },
    );
  },

  automationHistory(id: string, signal?: AbortSignal) {
    return this[transportKey].json<{ history: AutomationHistoryItem[] }>(
      `/api/v1/automations/${identifier(id)}/history`,
      { signal },
    );
  },

  transitionAutomation(
    id: string,
    revision: number,
    action: "pause" | "resume" | "cancel",
  ) {
    return this[transportKey].json<PersonalAutomation>(
      `/api/v1/automations/${identifier(id)}/${action}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision }),
      },
    );
  },
} satisfies ThisType<EndpointContext>;
