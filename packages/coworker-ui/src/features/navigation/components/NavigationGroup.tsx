import type { ReactNode } from "react";
import type { NavigationIconName } from "../types/navigation.types";
import WorkspaceNavigationIcon from "./WorkspaceNavigationIcon";

export function NavigationGroup({
  label,
  icon,
  className,
  summaryClassName,
  open,
  onToggle,
  navLabel,
  children,
}: {
  label: string;
  icon?: NavigationIconName;
  className?: string;
  summaryClassName?: string;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  navLabel: string;
  children: ReactNode;
}) {
  return (
    <details
      className={className}
      open={open}
      onToggle={(event) => onToggle?.(event.currentTarget.open)}
    >
      <summary
        className={
          summaryClassName ??
          "rukh-nav-section min-h-10 gap-2.5 px-2.5 font-medium flex cursor-pointer list-none items-center rounded-control text-left text-sm text-muted-foreground hover:bg-card hover:text-foreground [&_svg]:size-[18px] [&_svg]:shrink-0 [&::-webkit-details-marker]:hidden"
        }
      >
        {icon ? <WorkspaceNavigationIcon name={icon} /> : null}
        <span className="flex-1">{label}</span>
        {icon ? <WorkspaceNavigationIcon name="chevron" /> : null}
      </summary>
      <nav
        className="mt-1.5 gap-1.5 grid justify-items-start"
        aria-label={navLabel}
      >
        {children}
      </nav>
    </details>
  );
}
