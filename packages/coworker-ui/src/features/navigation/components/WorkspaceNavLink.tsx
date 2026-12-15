import type { MouseEvent, ReactNode } from "react";
import { AppLink } from "../../../appNavigation";
import { navLinkClass } from "../constants/navigation.constants";
import type { NavigationIconName } from "../types/navigation.types";
import { isModifiedNavigationClick } from "../utils/navigation-match";
import WorkspaceNavigationIcon from "./WorkspaceNavigationIcon";

export function WorkspaceNavLink({
  href,
  label,
  icon,
  active,
  disabled = false,
  badge,
  accessibleName,
  className,
  onActivate,
}: {
  href: string;
  label: ReactNode;
  icon?: NavigationIconName;
  active: boolean;
  disabled?: boolean;
  badge?: string;
  accessibleName?: string;
  className?: string;
  onActivate?: () => void;
}) {
  function onClick(event?: MouseEvent<HTMLAnchorElement>) {
    if (!event) {
      if (!disabled) onActivate?.();
      return;
    }
    if (disabled) {
      event.preventDefault();
      return;
    }
    if (!onActivate || isModifiedNavigationClick(event)) return;
    event.preventDefault();
    onActivate();
  }

  return (
    <AppLink
      href={href}
      className={className ?? navLinkClass(active)}
      aria-current={active ? "page" : undefined}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      aria-label={accessibleName}
      title={typeof label === "string" ? label : accessibleName}
      tabIndex={disabled ? -1 : undefined}
      onClick={onClick}
    >
      {icon ? <WorkspaceNavigationIcon name={icon} /> : null}
      {label}
      {badge ? (
        <span className="px-1.5 ml-auto rounded-full bg-primary-soft text-[10px] text-primary">
          {badge}
        </span>
      ) : null}
    </AppLink>
  );
}
