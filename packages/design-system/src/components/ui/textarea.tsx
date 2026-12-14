import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { inputClassName } from "./input";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(inputClassName, "min-h-[80px] resize-none", className)}
      {...props}
    />
  );
}

export { Textarea };
