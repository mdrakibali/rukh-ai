import type { BackendMode } from "./useBackendHealth";

export type FriendlyStatus = {
  label: string;
  tone: "ok" | "warn" | "error" | "info";
};

export function getFriendlyRuntimeStatus(args: {
  backendMode: BackendMode;
  isChecking: boolean;
  suggestionCount: number;
  runtimeDescriptorLabel: string;
  llmStatus: string | null;
  sourceSummary: "local" | "ai" | "hybrid" | "none";
}): FriendlyStatus {
  if (args.isChecking) return { label: "Checking", tone: "info" };
  if (args.backendMode === "unavailable")
    return { label: "Backend unavailable", tone: "error" };
  if (args.backendMode === "misconfigured")
    return { label: "Limited mode", tone: "warn" };
  if (
    args.sourceSummary === "ai" ||
    args.sourceSummary === "hybrid" ||
    args.llmStatus === "ok"
  ) {
    return { label: "AI review ready", tone: "ok" };
  }
  if (
    args.backendMode === "degraded" ||
    args.runtimeDescriptorLabel.toLowerCase().includes("degraded")
  ) {
    return { label: "Local checks active", tone: "warn" };
  }
  if (args.suggestionCount > 0) return { label: "Ready", tone: "ok" };
  return { label: "Ready", tone: "info" };
}

export function getReviewStatusCopy(args: {
  suggestions: number;
  competitionDemoActive?: boolean;
  reviewUnavailable: boolean;
  aiUnavailable: boolean;
  status: string;
  llmStatus?: string | null;
}): string {
  if (args.competitionDemoActive) {
    return args.suggestions > 0
      ? `${args.suggestions} local demo suggestions ready.`
      : "Offline demo ready. Load & Run Local Review to show prepared demo annotations.";
  }
  if (args.reviewUnavailable) {
    return "Contextual AI review is not connected. Retry the backend or continue only when limited local checks are available.";
  }
  if (args.status.toLowerCase().includes("timed out")) {
    return "AI review timed out. Local suggestions are still available. Try again.";
  }
  if (args.aiUnavailable) {
    const llmStatus = String(args.llmStatus ?? "failed");
    if (llmStatus === "invalid_json" || llmStatus === "invalid_schema")
      return "The AI response could not be read. Local suggestions are still available.";
    if (llmStatus === "truncated")
      return "AI review was incomplete. Local suggestions are still available.";
    if (llmStatus === "rate_limited")
      return "AI review is temporarily busy. Local suggestions are still available.";
    if (
      ["auth_or_forbidden", "missing_key", "unsupported_provider"].includes(
        llmStatus,
      )
    )
      return "AI review is not configured correctly. Local suggestions are still available.";
    if (llmStatus === "network_error")
      return "AI review could not connect. Local suggestions are still available.";
    return "AI review is unavailable. Local suggestions are still available.";
  }
  if (args.suggestions > 0) {
    return `${args.suggestions} suggestions ready.`;
  }
  return "Your writing looks clear.";
}
