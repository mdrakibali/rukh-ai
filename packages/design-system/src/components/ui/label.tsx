import * as React from "react";
import { withClassName } from "../../utils/cn";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    // eslint-disable-next-line jsx-a11y/label-has-associated-control -- callers associate this primitive with htmlFor or a nested control
    <label
      data-slot="label"
      className={withClassName(
        className,
        "gap-2 text-sm font-medium flex items-center leading-none select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      )}
      {...props}
    />
  );
}

export { Label };
