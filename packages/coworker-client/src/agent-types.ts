import type {
  EmailAction,
  CalendarAction,
  LinkedInSocialPublishAction,
  ActionPayload,
  ActionAttachment,
} from "./work-types";

export type AgentRunState =
  | "queued"
  | "planning"
  | "running"
  | "awaiting_approval"
  | "needs_input"
  | "blocked"
  | "completed"
  | "failed"
  | "cancelled";
export type AgentFinalState =
  | "completed"
  | "partially_completed"
  | "waiting_for_user"
  | "waiting_for_approval"
  | "blocked"
  | "cancelled"
  | "failed";
export type AgentTool = {
  name: string;
  version: string;
  kind: "task" | "approved_action" | "sandbox" | "browser_read";
  capability: string;
  input_schema: Record<string, unknown>;
  output_schema: Record<string, unknown>;
  permissions: string[];
  read_write_classification: "read" | "write" | "read_write" | "compute";
  risk_class: "low" | "medium" | "high" | "critical";
  timeout: number;
  timeout_seconds: number;
  retry_policy: {
    mode: "none" | "bounded";
    max_attempts: number;
    initial_backoff_seconds: number;
    retryable_errors: string[];
  };
  idempotency_policy: {
    mode:
      "server_idempotency_key" | "provider_idempotency_key" | "reconcile_only";
    key_scope: string;
    outcome_unknown_policy: string;
  };
  approval_requirement: "none" | "explicit_user_approval";
  consequential: boolean;
  approval_required: boolean;
  max_result_bytes: number;
  circuit_breaker: { failure_threshold: number; cooldown_seconds: number };
};
export type AgentActionProposal = {
  id: string;
  kind:
    | EmailAction["kind"]
    | CalendarAction["kind"]
    | LinkedInSocialPublishAction["kind"];
  payload: EmailAction | CalendarAction | LinkedInSocialPublishAction;
  rationale: string;
  proposal_hash: string;
  state: "suggested" | "promoting" | "promoted" | "dismissed" | "expired";
  promoted_action_id: string | null;
  created_at: string;
  expires_at: string;
  promoted_at: string | null;
  dismissed_at: string | null;
};
export type AgentStep = {
  id: string;
  ordinal: number;
  tool: string | null;
  state: string;
  error_code: string | null;
  depends_on: number[];
};
export type PersonalGoalState =
  | "draft"
  | "active"
  | "paused"
  | "blocked"
  | "completed"
  | "cancelled"
  | "archived";
export type PersonalGoal = {
  id: string;
  objective: string;
  success_criteria: string[];
  constraints: string[];
  deadline_at: string | null;
  timezone: string;
  project_id?: string | null;
  revision: number;
  state: PersonalGoalState;
  milestones: { label: string; due_at: string | null; completed: boolean }[];
  budget: { max_runs: number; max_planner_tokens: number | null };
  authorized_resources: {
    kind: "document" | "memory_namespace";
    reference: string;
  }[];
  next_review_at: string | null;
  created_at: string;
  updated_at: string;
  run_links: {
    run_id: string;
    goal_revision: number;
    state: AgentRunState;
    created_at: string;
  }[];
};
export type PersonalGoalCreate = {
  objective: string;
  success_criteria: string[];
  constraints: string[];
  deadline_at: string | null;
  timezone: string;
  project_id?: string | null;
  state: "draft" | "active";
  milestones: { label: string; due_at: string | null; completed: boolean }[];
  budget: { max_runs: number; max_planner_tokens: number | null };
  authorized_resources: {
    kind: "document" | "memory_namespace";
    reference: string;
  }[];
  next_review_at: string | null;
};
export type PersonalSuggestionPreferences = {
  available: boolean;
  enabled: boolean;
  delivery_available: boolean;
  delivery_enabled: boolean;
  event_delivery_available: boolean;
  event_delivery_enabled: boolean;
  event_timezone: string;
  model_relevance_available: boolean;
  dismissed_count: number;
};
export type PersonalSuggestion = {
  id: string;
  kind:
    | "goal_review_due"
    | "goal_deadline_due"
    | "goal_schedule_due"
    | "goal_context_ready";
  goal_id: string;
  goal_revision: number;
  relevance_score: number;
  reason: string;
  due_at: string | null;
  action: "review_goal" | "open_automations";
  context_resource_count: number;
};
export type AutomationSchedule =
  | {
      kind: "daily" | "weekly";
      hour: number;
      minute: number;
      weekdays: string[];
    }
  | { kind: "once"; run_at: string }
  | { kind: "event"; grant_id: string }
  | {
      kind: "meeting";
      grant_id: string;
      preparation_minutes: number;
      scan_interval_minutes: 5 | 10 | 15 | 30 | 60;
    };
export type PersonalAutomation = {
  id: string;
  goal_id: string;
  goal_revision: number;
  revision: number;
  state: "active" | "paused" | "cancelled";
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
  tool_allowlist: (
    | "report.create"
    | "document.create"
    | "career.create"
    | "social.draft"
    | "daily_plan.create"
    | "personal_plan.create"
    | "email.draft"
    | "meeting.prepare"
  )[];
  output_language: string;
  overlap_policy: "skip" | "buffer_one";
  catchup_window_seconds: number;
  quiet_hours: { start: string; end: string } | null;
  expires_at: string | null;
  schedule_applied_revision: number | null;
  schedule_applied_enabled: boolean;
  schedule_error_code: string | null;
  created_at: string;
  updated_at: string;
};
export type AutomationHistoryItem = {
  occurrence_id: string;
  trigger_type: "schedule" | "event" | "meeting";
  due_at: string;
  occurrence_state: string;
  reason: string | null;
  run_id: string | null;
  run_state: AgentRunState | null;
  run_message: string | null;
  run_updated_at: string | null;
};
export type MemoryPin = { fact_id: string; expected_version: number };
export type MemoryFact = {
  id: string;
  namespace: "profile" | "preferences" | "project" | "organization" | "writing";
  key: string;
  value: string;
  language: string;
  version: number;
  active: boolean;
  expires_at?: string | null;
};
export type MemoryProposal = {
  id: string;
  run_id: string;
  namespace: MemoryFact["namespace"];
  key: string;
  value: string;
  language: string;
  source_refs: {
    source_id: string;
    type: string;
    document_id?: string;
    version_id?: string;
    sha256?: string;
  }[];
  state: "proposed" | "accepted" | "rejected" | "expired";
  accepted_fact_id: string | null;
  expires_at: string;
  created_at: string;
  reviewed_at: string | null;
};
export type AgentContext = {
  enabled: boolean;
  items: {
    source_id: string;
    label: string;
    excerpt: string;
    sha256: string;
    provenance: {
      document_id?: string;
      version_id?: string;
      grant_id?: string;
      snapshot_id?: string;
      provider?: string;
      capability?: string;
    };
  }[];
  invalidated: { source_id: string; label: string; reason: string }[];
  memory: {
    facts: {
      namespace: string;
      key: string;
      value: string;
      language: string;
    }[];
    provenance: { id: string; version: number }[];
  };
};

export type ConnectorReadGrant = {
  id: string;
  connection_id: string;
  provider: "google" | "microsoft";
  capability: "email_read" | "calendar_read";
  operation: string;
  version: string;
  purpose: "agent_context";
  destination: "planner_context";
  state: "active" | "revoked" | "expired";
  expires_at: string;
  created_at: string;
  revoked_at: string | null;
};
export type ConnectorReadSubscription = {
  id: string;
  grant_id: string;
  connection_id: string;
  provider: "google" | "microsoft";
  capability: "email_read" | "calendar_read";
  kind: "gmail_pubsub" | "calendar_webhook" | "microsoft_graph_webhook";
  generation: number;
  state:
    "pending" | "active" | "renewing" | "superseded" | "revoked" | "failed";
  provider_subscription_id: string | null;
  provider_resource_id: string | null;
  expires_at: string | null;
  renew_after: string | null;
  attempts: number;
  last_error_code: string | null;
};

export type BrowserSessionState =
  | "prepared"
  | "queued"
  | "running"
  | "takeover"
  | "cancelled"
  | "completed"
  | "expired"
  | "failed";
export type BrowserSession = {
  id: string;
  purpose: "research" | "form_prepare";
  start_url: string;
  allowed_origins: string[];
  state: BrowserSessionState;
  takeover_required: boolean;
  takeover_reason:
    "login" | "mfa" | "captcha" | "webauthn" | "sensitive_input" | null;
  cancel_requested: boolean;
  last_url: string | null;
  last_title: string | null;
  error_code: string | null;
  created_at: string;
  updated_at: string;
  expires_at: string;
  execution: {
    worker_attached: boolean;
    network_revalidation_required: boolean;
    arbitrary_script_execution: boolean;
    downloads_enabled: boolean;
    page_content_trust: "untrusted";
    page_content_exposed_to_planner: boolean;
    takeover_frame_exposed_to_planner: boolean;
    authenticated_state_available: boolean;
    storage_state_version: number;
    takeover_frame_available: boolean;
    takeover_frame_version: number;
    takeover_frame_updated_at: string | null;
    takeover_live_context_available: boolean;
    takeover_live_context_expires_at: string | null;
  };
};
export type BrowserCommand = {
  id: string;
  sequence: number;
  kind:
    | "navigate"
    | "prepare_form"
    | "takeover_input"
    | "takeover_frame"
    | "takeover_interaction";
  target_url: string | null;
  state: string;
  error_code: string | null;
  attempts: number;
  result: {
    final_url?: string;
    title?: string | null;
    redirect_chain?: string[];
    prepared_fields?: string[];
    submission_performed?: boolean;
    takeover_frame_version?: number;
    interaction_performed?: boolean;
  };
  created_at: string;
  started_at: string | null;
  finished_at: string | null;
};
export type BrowserFormField = {
  by: "label" | "name";
  field: string;
  value: string;
};

export type SandboxPurpose =
  "data_analysis" | "code_task" | "interactive_artifact";
export type SandboxArtifact = {
  id: string;
  filename: string;
  content_type: "text/html; charset=utf-8";
  byte_size: number;
  sha256: string;
  artifact_class: "sandbox_interactive";
  preview_available: true;
  expires_at: string;
};
export type SandboxExecution = {
  id: string;
  sequence: number;
  kind: "python";
  source_sha256: string;
  source_bytes: number;
  state: "prepared" | "running" | "succeeded" | "failed" | "cancelled";
  error_code: string | null;
  attempts: number;
  result: {
    exit_code?: number;
    stdout?: string;
    stderr?: string;
    elapsed_ms?: number;
    output_trust?: "untrusted";
    artifact?: SandboxArtifact | null;
  };
  created_at: string;
  started_at: string | null;
  finished_at: string | null;
};
export type SandboxSession = {
  id: string;
  purpose: SandboxPurpose;
  runtime: "python311";
  state:
    | "prepared"
    | "queued"
    | "running"
    | "cancelled"
    | "completed"
    | "expired"
    | "failed";
  cancel_requested: boolean;
  cleanup_state: string;
  created_at: string;
  updated_at: string;
  expires_at: string;
  policy: {
    network: "none";
    dependencies: [];
    mounts: [];
    resource_limits: {
      wall_seconds: number;
      cpu_seconds: number;
      memory_mb: number;
      disk_mb: number;
      output_bytes: number;
    };
    artifacts?: {
      interactive_html?: {
        path: string;
        content_type: string;
        max_bytes: number;
      };
    };
  };
  execution: {
    executor_attached: boolean;
    code_executed: boolean;
    planner_tool_registered: false;
    source_trust: "untrusted";
  };
};
export type SandboxPreview = {
  artifact_id: string;
  url: string;
  expires_at: number;
  sandbox: {
    scripts: false;
    network: false;
    forms: false;
    privileged_api_bridge: false;
    workspace_credentials: false;
  };
};

export type AgentNotification = {
  id: string;
  automation_id: string | null;
  occurrence_id: string | null;
  kind: string;
  title: string;
  message: string;
  state: "delivered" | "read";
  visible_at: string;
  read_at: string | null;
  created_at: string;
};
export type NotificationPreferences = {
  in_app_enabled: boolean;
  automation_updates_enabled: boolean;
  browser_push_enabled: boolean;
};
export type BrowserPushConfig = {
  enabled: boolean;
  application_server_key: string;
};
export type BrowserPushSubscriptionInput = {
  endpoint: string;
  p256dh: string;
  auth: string;
  expiration_time: number | null;
};
export type NotificationDigest = {
  id: string;
  kind: string;
  title: string;
  count: number;
  unread_count: number;
  latest_at: string;
  notifications: (AgentNotification & { read_digest_id: string })[];
};
export type CodeReviewDecision = {
  proposal_id: string;
  review_sha256: string;
  decision: "approve" | "reject";
  decided_at: string;
  expires_at: string;
  revoked: boolean;
  expired: boolean;
  execution_authorized: false;
  code_executed: false;
};
export type CodeProposalSummary = {
  id: string;
  run_id: string;
  state: "unreviewed";
  review_sha256: string;
  created_at: string;
  expires_at: string;
  human_review?: CodeReviewDecision;
  execution_authorized: false;
  code_executed: false;
};
export type CodeProposalDetail = {
  id: string;
  run_id: string;
  state: "unreviewed";
  review_sha256: string;
  created_at: string;
  expires_at: string;
  approval_granted: false;
  code_executed: false;
  human_review?: CodeReviewDecision;
  proposal: {
    schema_version: 1;
    owner_id: string;
    run_id: string;
    source: string;
    source_sha256: string;
    input_versions: {
      owner_id: string;
      document_id: string;
      version_id: string;
      source_sha256: string;
    }[];
    limits: {
      cpu_seconds: number;
      wall_seconds: number;
      memory_mb: number;
      disk_mb: number;
      stdout_bytes: number;
    };
    egress_profile: "none";
    destinations: [];
    created_at: string;
    expires_at: string;
  };
};

export type AgentRun = {
  id: string;
  persistent_goal_id: string | null;
  persistent_goal_revision: number | null;
  goal: string;
  output_language: string;
  document_ids: string[];
  artifact_ids: string[];
  project_context: Record<string, unknown>;
  steering_revision: number;
  steering_instructions: {
    revision: number;
    instruction: string;
    created_at: string;
  }[];
  action_ids: string[];
  action_proposals: AgentActionProposal[];
  plan: {
    step_id: string;
    ordinal: number;
    tool: string | null;
    state: string;
    invocation_id: string | null;
    depends_on: number[];
  }[];
  current_step: {
    step_id: string;
    ordinal: number;
    tool: string | null;
    state: string;
    invocation_id: string | null;
  } | null;
  completed_steps: {
    id: string;
    ordinal: number;
    tool: string | null;
    invocation_id: string | null;
  }[];
  tool_results: {
    invocation_id: string;
    tool: string;
    status: string;
    resource_type: string | null;
    resource_id: string | null;
    summary: Record<string, unknown>;
    created_at: string;
  }[];
  pending_approval: {
    invocation_id: string;
    step_id: string;
    tool: string;
  } | null;
  retry_state: {
    planner_calls_used: number;
    planner_calls_remaining: number;
    planner_tokens_reserved: number;
    tool_steps_used: number;
    tool_steps_remaining: number;
    temporal_activity_retries_bounded: boolean;
  };
  final_state: AgentFinalState | null;
  checkpoints: {
    id: string;
    kind: string;
    step_id: string | null;
    invocation_id: string | null;
    resource_type: string | null;
    resource_id: string | null;
    evidence: Record<string, unknown>;
    created_at: string;
  }[];
  resume_from: string;
  evidence: {
    verified_receipt_count: number;
    verified_invocation_ids: string[];
    deadline_at: string;
    planner_decision_count: number;
  };
  connector_read_grant_ids: string[];
  memory_namespaces: string[];
  state: AgentRunState;
  phase: string;
  message: string;
  error_code: string | null;
  cancel_requested: boolean;
  event_sequence: number;
  planner_calls: number;
  planner_tokens: number;
  planner_mode: string | null;
  runtime_version: number;
  planner_actual_tokens: number;
  planner_cost_microusd: number;
  decisions: {
    sequence: number;
    planner_call: number;
    decision: string;
    payload: Record<string, unknown>;
    model: string;
    prompt_sha256: string;
    tool_schema_sha256: string;
    observation_count: number;
    total_tokens: number | null;
    cost_microusd: number | null;
    created_at: string;
  }[];
  created_at: string;
  updated_at: string;
  deadline_at: string;
  steps: AgentStep[];
  tool_invocations: {
    id: string;
    step_id: string;
    tool: string;
    version: string;
    state: string;
    consequential: boolean;
    approval_required: boolean;
    receipt: {
      status: string;
      resource_type: string;
      resource_id: string | null;
      summary: Record<string, unknown>;
      created_at: string;
    } | null;
  }[];
};
export type AgentRunInput = {
  goal: string;
  document_ids: string[];
  action_ids: string[];
  memory_namespaces: string[];
  connector_read_grant_ids: string[];
  output_language: string;
};
export type ExternalAction = {
  id: string;
  connection_id: string;
  kind: ActionPayload["kind"];
  state:
    | "awaiting_approval"
    | "queued"
    | "executing"
    | "succeeded"
    | "failed"
    | "cancelled"
    | "expired"
    | "outcome_unknown";
  preview: {
    account: string;
    provider: "google" | "microsoft" | "linkedin" | "opentable";
    payload: ActionPayload;
    attachments?: ActionAttachment[];
    shared_artifact?: ActionAttachment;
    document_sharing?: {
      source: string;
      access: "reader";
      notifications: "recipient";
    };
    reply_context?: {
      parent_action_id: string;
      root_action_id: string;
      thread_id: string;
      parent_message_id: string;
      parent_provider_id: string;
      references: string[];
    };
    source_binding?: {
      type: "negotiation_proposal";
      proposal_id: string;
      proposal_hash: string;
      case_id: string;
      case_revision: number;
      history_sequence: number;
    };
    transaction_binding?: {
      transaction_id: string;
      transaction_revision: number;
      terms_revision: number;
      terms_sha256: string;
    };
    transaction?:
      | {
          class: "binding_negotiation_commitment";
          approval: "exact_final_terms";
          changed_terms: "fresh_preview_required";
          uncertain_outcome: "do_not_retry";
          provider_idempotency: "provider_specific_only";
        }
      | {
          class: "restaurant_reservation";
          approval: "exact_final_terms";
          changed_terms: "fresh_preview_required";
          uncertain_outcome: "do_not_retry";
          provider_idempotency: "provider_specific_only";
          transaction_binding: "required";
        };
    expires_at: string;
    calendar: string | null;
    guest_notifications: string | null;
  };
  preview_hash: string;
  message: string;
  error_code: string | null;
  created_at: string;
  expires_at: string;
  approved_at: string | null;
  finished_at: string | null;
  receipt: {
    provider: string;
    provider_id?: string;
    thread_id?: string;
    status: string;
    confirmed_at: string;
    message_id?: string;
    recipient?: string;
    access?: string;
    artifact_sha256?: string;
    author?: string;
    visibility?: string;
    confirmation_number?: number;
    restaurant_id?: number;
    restaurant_name?: string;
    date_time?: string;
    time_zone?: string;
    party_size?: number;
    reservation_attribute?: string;
    dining_area_id?: number | null;
    environment?: string | null;
    manage_reservation_url?: string | null;
    booking_policy_message?: string | null;
    provider_request_id?: string | null;
    payment_required?: boolean;
  } | null;
  audit?: { action: string; created_at: string }[];
};
