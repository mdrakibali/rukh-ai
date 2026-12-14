import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "border-border bg-muted text-muted-foreground",
  success: "border-success-border bg-success-soft text-success",
  warning: "border-warning-border bg-warning-soft text-warning",
  danger: "border-destructive-border bg-destructive-soft text-destructive",
  info: "border-info-border bg-info-soft text-info",
};

export function Badge({
  tone = "neutral",
  className = "",
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`rukh-badge rukh-badge--${tone} gap-1.5 px-2.5 py-0.5 font-semibold leading-snug inline-flex items-center rounded-full border text-[11px] ${TONE_CLASSES[tone]}${className ? ` ${className}` : ""}`}
    >
      {children}
    </span>
  );
}
