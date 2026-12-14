import type { MemoryPin } from "./agent-types";

export type WorkspaceManifest = {
  schema_version: number;
  workspace_id: string;
  workspace_name: string;
  revision_sha256: string;
  documents: Array<{
    document_id: string;
    version_id: string;
    name: string;
    version: number;
    sha256: string;
    available: boolean;
    trust: "untrusted_source";
  }>;
  artifacts: Array<{
    artifact_id: string;
    name: string;
    sha256: string;
    available: boolean;
    trust: "untrusted_source";
  }>;
  memory: Array<{
    fact_id: string;
    namespace: string;
    key: string;
    version: number;
    active: boolean;
  }>;
  truncated: { documents: boolean; artifacts: boolean; memory: boolean };
};

export type ConversationRecord = {
  id: string;
  title: string;
  message_sequence: number;
  created_at: string;
  updated_at: string;
};
export type GroundedReplySource = {
  source_id: string;
  label: string;
  resource_type: "document_version" | "artifact";
};
export type AssistantReply = {
  state: "generating" | "completed" | "failed" | "interrupted";
  text: string;
  error?: string | null;
  context_truncated?: boolean;
  started_at?: string;
  completed_at?: string;
  sources?: GroundedReplySource[];
};
export type TaskBrief = {
  objective: string;
  constraints: string[];
  deliverables: string[];
  source_ids: string[];
  output_language: string;
  relevant_message_ids?: string[] | null;
};
export type TaskBriefPreview = {
  state: "ready" | "needs_input";
  brief: TaskBrief | null;
  canonical_digest: string | null;
  question?: string | null;
  selected_sources?: Array<Record<string, unknown>>;
  project_context?: Record<string, unknown>;
  memory_pins?: MemoryPin[];
};
export type ConversationMessageRecord = {
  assistant_reply?: AssistantReply | null;
  id: string;
  conversation_id: string;
  sequence: number;
  text: string;
  selected_sources: Array<Record<string, unknown>>;
  resource_links: Array<{ resource_type: string; resource_id: string }>;
  created_at: string;
};
export type ConversationActivityRecord = {
  message_id: string;
  sequence: number;
  run_id: string;
  state: string;
  phase: string;
  cancel_requested: boolean;
  event_sequence: number;
  steering_revision: number;
  runtime_version: number;
  updated_at: string;
  detail: string;
};
