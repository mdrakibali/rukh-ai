import { transportKey, type EndpointContext } from "../transport";
import type { WorkSkill, Workspace } from "../work-types";
import type { WorkspaceManifest } from "../conversation-types";

export const workspaceEndpoints = {
  runtimeManifest(signal?: AbortSignal) {
    return this[transportKey].json<{
      capabilities: {
        conversation_replies?: boolean;
        grounded_conversation_replies?: boolean;
        projects?: boolean;
        fly_github?: boolean;
      };
    }>("/api/v1/runtime-manifest", { signal });
  },

  workspaceManifest(signal?: AbortSignal) {
    return this[transportKey].json<WorkspaceManifest>(
      "/api/v1/workspace-manifest",
      { signal },
    );
  },

  savePreferences(value: {
    language: string;
    writing_goal: string;
    tone_goal: string;
    personal_dictionary: string[];
  }) {
    return this[transportKey].json<{
      language: string;
      writing_goal: string;
      tone_goal: string;
      personal_dictionary: string[];
    }>("/api/v1/preferences", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });
  },

  me(signal?: AbortSignal) {
    return this[transportKey].json<Workspace>("/api/v1/me", { signal });
  },

  skills(signal?: AbortSignal) {
    return this[transportKey].json<{
      skills: WorkSkill[];
      upload_formats?: string[];
    }>("/api/v1/skills", { signal });
  },
} satisfies ThisType<EndpointContext>;
