export type TaskState =
  | "queued"
  | "running"
  | "cancelling"
  | "completed"
  | "needs_input"
  | "failed"
  | "cancelled";
export type CoworkerView =
  | "drafts"
  | "goals"
  | "automations"
  | "browser"
  | "sandbox"
  | "transactions"
  | "negotiations"
  | "actions"
  | "agent"
  | "conversations"
  | "projects"
  | "library"
  | "settings";
export type Artifact = {
  id: string;
  filename: string;
  content_type: string;
  byte_size: number;
  sha256: string;
  created_at?: string;
};
export type ArtifactDetail = {
  artifact: Artifact;
  task_id: string;
  origin: { conversation_id: string | null; project_id: string | null };
};
export type SkillId =
  | "report_email"
  | "email"
  | "document"
  | "career"
  | "social"
  | "meeting"
  | "daily_plan"
  | "personal_plan"
  | "presentation"
  | "spreadsheet"
  | "research";
export type ResearchOptions = {
  query: string;
  time_range: "any" | "day" | "week" | "month" | "year";
};
export type ResearchSource = {
  id: string;
  label: string;
  sha256: string;
  kind?: "web";
  url?: string;
  retrieved_at?: string;
  source_date?: string | null;
  truncated?: boolean;
};
export type WorkSkill = {
  id: SkillId;
  name: string;
  description: string;
  instruction: string;
  output: string;
};
export type DraftMetadata = {
  output_language: string;
  missing_information: string[];
};
export type WorkSection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
  source_ids: string[];
};
export type EmailDraft = { subject: string; body: string };
export type ConnectedAccount = {
  id: string;
  provider: "google" | "microsoft" | "linkedin" | "opentable";
  capability:
    | "email"
    | "calendar"
    | "drive"
    | "social"
    | "restaurant_reservation"
    | "email_read"
    | "calendar_read";
  email: string;
  active: boolean;
};
export type ActionRecipient = {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
};
export type EmailAction = {
  kind: "email_send";
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body: string;
};
export type AttachmentEmailAction = {
  kind: "email_send_with_attachments";
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body: string;
};
export type EmailThreadReplyAction = {
  kind: "email_thread_reply";
  parent_action_id: string;
  to: string[];
  cc: string[];
  bcc: [];
  subject: string;
  body: string;
};
export type NegotiationTerm = { name: string; value: string };
export type NegotiationCommitmentAction = {
  kind: "negotiation_commitment_email";
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body: string;
  counterparty: string;
  commitment_summary: string;
  terms: NegotiationTerm[];
};
export type CalendarAction = {
  kind: "calendar_create";
  title: string;
  description: string;
  location: string;
  start_at: string;
  end_at: string;
  time_zone: string;
  attendees: string[];
};
export type CalendarReminderAction = {
  kind: "calendar_create_with_reminder";
  title: string;
  description: string;
  location: string;
  start_at: string;
  end_at: string;
  time_zone: string;
  attendees: string[];
  reminder_minutes_before_start: 5 | 10 | 15 | 30 | 60 | 120 | 1440;
};
export type DocumentShareAction = {
  kind: "document_share";
  recipients: string[];
};
export type LinkedInSocialPublishAction = {
  kind: "social_publish_linkedin";
  text: string;
};
export type RestaurantReservationAction = {
  kind: "restaurant_reservation_create";
  restaurant_id: number;
  restaurant_name: string;
  date_time: string;
  time_zone: string;
  party_size: number;
  reservation_attribute: "default" | "hightop" | "bar" | "counter" | "outdoor";
  dining_area_id: number | null;
  environment: "Indoor" | "Outdoor" | null;
  guest_first_name: string;
  guest_last_name: string;
  guest_email: string;
  guest_phone_number: string;
  guest_phone_country_code: string;
  special_request: string;
  opentable_terms_accepted: true;
  opentable_terms_version: "2026-07-22";
  guest_contact_sharing_approved: true;
  availability_sha256: string;
  availability_observed_at: string;
  no_payment_required: true;
};
export type ActionPayload =
  | EmailAction
  | AttachmentEmailAction
  | EmailThreadReplyAction
  | NegotiationCommitmentAction
  | CalendarAction
  | CalendarReminderAction
  | DocumentShareAction
  | LinkedInSocialPublishAction
  | RestaurantReservationAction;
export type ActionInput = {
  connection_id: string;
  payload: ActionPayload;
  attachment_ids?: string[];
  artifact_ids?: string[];
};
export type ActionAttachment = {
  id: string;
  filename: string;
  content_type: string;
  byte_size: number;
  sha256: string;
};
export type CellFormat = "text" | "number" | "integer" | "percent";
export type TablePreview = {
  columns: {
    id: string;
    label: string;
    format: CellFormat;
    aggregate: string;
    calculated: boolean;
  }[];
  rows: (string | number | null)[][];
  totals: (number | null)[];
};
export type CoworkerDraft = DraftMetadata &
  (
    | {
        kind?: never;
        report: {
          title: string;
          summary: string;
          sections: {
            heading: string;
            paragraphs: string[];
            source_ids: string[];
          }[];
        };
        email: EmailDraft;
      }
    | { kind: "email"; email: EmailDraft; source_ids: string[] }
    | {
        kind: "document";
        document: { title: string; summary: string; sections: WorkSection[] };
      }
    | {
        kind: "social";
        title: string;
        posts: {
          platform: "facebook" | "linkedin" | "other";
          label: string;
          text: string;
          suggested_timing: string | null;
          source_ids: string[];
        }[];
      }
    | {
        kind: "meeting";
        title: string;
        summary: string;
        labels: {
          notes: string;
          decisions: string;
          actions: string;
          owner: string;
          deadline: string;
          recorded: string;
          suggested: string;
        };
        notes: { text: string; source_ids: string[] }[];
        decisions: { text: string; source_ids: string[] }[];
        actions: {
          text: string;
          owner: string | null;
          deadline: string | null;
          basis: "recorded" | "suggested";
          source_ids: string[];
        }[];
      }
    | {
        kind: "plan";
        title: string;
        overview: string;
        labels: Record<
          "high" | "normal" | "low" | "provided" | "suggested",
          string
        >;
        items: {
          task: string;
          when: string;
          priority: "high" | "normal" | "low";
          basis: "provided" | "suggested";
          source_ids: string[];
        }[];
      }
    | {
        kind: "presentation";
        title: string;
        slides: {
          layout: "cover" | "content" | "chart";
          title: string;
          bullets: string[];
          speaker_notes: string;
          source_ids: string[];
          chart: {
            kind: "bar" | "line";
            categories: string[];
            series: { label: string; values: number[] }[];
            unit: string;
          } | null;
        }[];
      }
    | {
        kind: "spreadsheet";
        title: string;
        summary: string;
        summary_label: string;
        sheet_name: string;
        source_ids: string[];
        chart: { title: string } | null;
      }
    | {
        kind: "research";
        title: string;
        labels: Record<
          | "sources"
          | "evidence"
          | "retrieved"
          | "source_date"
          | "undated"
          | "gaps",
          string
        >;
        findings: {
          heading: string;
          text: string;
          citations: { source_id: string; quote: string }[];
        }[];
      }
  );
export type CoworkerTask = {
  id: string;
  state: TaskState;
  phase: string;
  message: string;
  error_code: string | null;
  instruction: string;
  output_language: string;
  created_at: string;
  event_sequence: number;
  skill_id?: SkillId;
  workflow_version?: string;
  input: {
    notes: string;
    document_ids: string[];
    research?: ResearchOptions;
  } | null;
  artifacts: Artifact[];
  usage: { model_attempts: number; accounted_tokens: number };
  draft: CoworkerDraft | null;
  preview?: TablePreview | null;
  sources: ResearchSource[];
  research?:
    | (ResearchOptions & { retrieved_at: string; skipped_results: number })
    | null;
};
export type ProjectResource = {
  resource_type: "conversation" | "document";
  resource_id: string;
  title: string;
};
export type ProjectRecord = {
  id: string;
  name: string;
  description: string;
  revision: number;
  created_at: string;
  updated_at: string;
  conversation_count?: number;
};
export type ProjectDetail = ProjectRecord & { resources: ProjectResource[] };
export type Workspace = {
  account_id: string;
  workspace_name: string;
  preferences: {
    language?: string;
    writing_goal?: string;
    tone_goal?: string;
    personal_dictionary?: string[];
  };
  usage: { tasks_today: number };
  limits: { daily_tasks: number; upload_bytes: number };
};
export type SourceDocument = {
  id: string;
  version_id?: string;
  filename: string;
  kind?: string;
  state: string;
  byte_size: number;
  sha256?: string;
  created_at?: string;
};
export type TaskInput = {
  skill_id?: SkillId;
  instruction: string;
  notes: string;
  document_ids: string[];
  output_language: string;
  research?: ResearchOptions;
};
export type ProgressEvent = {
  sequence: number;
  state: TaskState;
  phase: string;
  message: string;
};
