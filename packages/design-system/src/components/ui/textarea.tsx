import type { ComponentProps } from "react";
import { withClassName } from "../../utils/cn";
import { inputClassName } from "./input";

function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={withClassName(
        className,
        inputClassName,
        "min-h-[80px] resize-y",
      )}
      {...props}
    />
  );
}

export { Textarea };
