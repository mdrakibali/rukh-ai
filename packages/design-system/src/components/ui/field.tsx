import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";
import {
  fieldErrorMessages,
  type FormFieldError,
} from "../../utils/form-error";
import { Label } from "./label";

function Field({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="field"
      className={cn(
        "group/field gap-2 flex w-full flex-col data-[invalid=true]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn("gap-5 flex w-full flex-col", className)}
      {...props}
    />
  );
}

function FieldLabel({ className, ...props }: ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "gap-1 font-medium w-fit text-sm text-foreground group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("leading-normal text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function FieldError({
  className,
  children,
  error,
  ...props
}: ComponentProps<"div"> & { error?: FormFieldError }) {
  const messages = children ? [] : fieldErrorMessages(error);
  const content: ReactNode =
    children ??
    (messages.length > 1 ? (
      <ul className="gap-1 pl-4 flex list-disc flex-col">
        {messages.map((message, index) => (
          <li key={`${message}-${index}`}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    ));
  if (!content) return null;
  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("font-normal text-sm text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  );
}

export { Field, FieldDescription, FieldError, FieldGroup, FieldLabel };
