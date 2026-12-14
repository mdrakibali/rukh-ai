import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export const errorStateClassName =
  "rounded-sm border border-destructive-border bg-destructive-soft px-3.5 py-3 text-[12px] leading-relaxed text-destructive";

export function ErrorState({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div role="alert" className={cn(errorStateClassName, className)}>
      {children}
    </div>
  );
}
