import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

function toneForState(state?: string) {
  if (state === "completed" || state === "succeeded") {
    return "bg-success-soft text-success";
  }
  if (state === "needs_input" || state === "awaiting_approval") {
    return "bg-warning-soft text-warning";
  }
  if (state === "failed" || state === "blocked") {
    return "bg-destructive-soft text-destructive";
  }
  if (state === "cancelled") return "bg-muted text-muted-foreground";
  return "bg-primary-soft text-primary";
}

export function statusBadgeClass(state?: string) {
  return cn(
    "px-2 py-1 font-semibold inline-flex items-center rounded-[5px] text-[10px] whitespace-nowrap",
    toneForState(state),
    state ? `cw-status-${state}` : "",
  );
}

export function StatusBadge({
  state,
  children,
  className,
}: {
  state?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("cw-status", statusBadgeClass(state), className)}>
      {children}
    </span>
  );
}
