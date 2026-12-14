import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export function EmptyState({
  icon,
  title,
  description,
  children,
  className,
  role,
}: {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  role?: "status" | "alert";
}) {
  return (
    <div
      role={role}
      className={cn(
        "rukh-document-empty-state px-5 py-8 flex min-h-[250px] flex-col items-center justify-center rounded-[14px] border border-dashed border-border-strong bg-card text-center text-muted-foreground",
        className,
      )}
    >
      {icon ? (
        <span className="rukh-document-empty-state__icon mb-[13px] inline-flex size-[46px] items-center justify-center rounded-[13px] bg-primary-soft text-[21px] text-primary">
          {icon}
        </span>
      ) : null}
      <h2 className="m-0 font-bold text-[16px] text-foreground">{title}</h2>
      {description ? (
        <p className="m-0 mt-2 mb-4 max-w-[470px] text-ui-xs leading-[1.7]">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
