import { forwardRef, type ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { fieldControlClassName } from "./input";

const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<"textarea">>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        className={cn(
          fieldControlClassName,
          "min-h-24 py-2.5 resize-none max-[900px]:text-[16px]",
          className,
        )}
        {...props}
      />
    );
  },
);

export { Textarea };
