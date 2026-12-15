import type { ReactNode } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@rukh/design-system/ui";
import { cn } from "@rukh/design-system";
import { MOBILE_SHEET_CLASS } from "../constants/navigation.constants";

export function MobileNavigationSheet({
  open,
  onOpenChange,
  title,
  description = "Workspace destinations",
  panelId,
  panelClassName,
  panel,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  panelId: string;
  panelClassName?: string;
  panel: ReactNode;
  children: ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {children}
      <SheetContent
        id={panelId}
        side="left"
        aria-label={title}
        className={cn(MOBILE_SHEET_CLASS, panelClassName)}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        {panel}
      </SheetContent>
    </Sheet>
  );
}
