import { forwardRef, type ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { inputClassName } from "./input";

const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<"textarea">>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        className={cn(inputClassName, "min-h-[80px] resize-none", className)}
        {...props}
      />
    );
  },
);

export { Textarea };
