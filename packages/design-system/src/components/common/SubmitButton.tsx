import { Loader2 } from "lucide-react";
import { forwardRef } from "react";
import type { SubmitButtonProps } from "../../types/form.types";
import { Button } from "../ui/button";

export const SubmitButton = forwardRef<HTMLButtonElement, SubmitButtonProps>(
  function SubmitButton(
    {
      pending = false,
      label = "Save",
      pendingLabel = "Saving",
      type = "submit",
      disabled,
      ...props
    },
    ref,
  ) {
    return (
      <Button
        ref={ref}
        {...props}
        type={type}
        disabled={pending || disabled}
        aria-busy={pending || undefined}
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>{pendingLabel}</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </Button>
    );
  },
);
