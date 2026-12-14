import * as React from "react";
import { cn } from "../../utils/cn";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    // eslint-disable-next-line jsx-a11y/label-has-associated-control -- callers associate this primitive with htmlFor or a nested control
    <label
      data-slot="label"
      className={cn(
        "gap-2 font-medium flex items-center text-sm leading-none select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
