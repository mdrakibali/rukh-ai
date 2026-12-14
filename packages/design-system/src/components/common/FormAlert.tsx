import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import type { FormAlertProps } from "../../types/form.types";
import { cn } from "../../utils/cn";

const variants = {
  error: {
    role: "alert" as const,
    className: "border-destructive bg-destructive-soft text-destructive",
    Icon: AlertCircle,
  },
  success: {
    role: "status" as const,
    className: "border-success-border bg-success-soft text-success",
    Icon: CheckCircle2,
  },
  warning: {
    role: "status" as const,
    className: "border-warning-border bg-warning-soft text-warning",
    Icon: TriangleAlert,
  },
  info: {
    role: "status" as const,
    className: "border-info-border bg-info-soft text-info",
    Icon: Info,
  },
};

export function FormAlert({
  variant = "error",
  message,
  action,
}: FormAlertProps) {
  if (!message) return null;
  const tone = variants[variant];
  const Icon = tone.Icon;
  return (
    <div
      role={tone.role}
      className={cn(
        "gap-2.5 px-3.5 py-3 flex items-start rounded-md border text-sm",
        tone.className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 gap-1 flex flex-col">
        <p className="font-medium">{message}</p>
        {action}
      </div>
    </div>
  );
}
