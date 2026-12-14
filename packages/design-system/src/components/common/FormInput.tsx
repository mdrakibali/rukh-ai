import { forwardRef, useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { FormInputProps } from "../../types/form.types";
import { cn } from "../../utils/cn";
import {
  fieldDescribedBy,
  fieldErrorMessages,
  useFieldIds,
} from "../../utils/form-error";
import { Button } from "../ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

function RequiredMark() {
  return (
    <span className="text-destructive" aria-hidden="true">
      *
    </span>
  );
}

export function FormFieldMessages({
  hint,
  hintId,
  errorId,
  error,
}: {
  hint?: string;
  hintId: string;
  errorId: string;
  error?: FormInputProps["error"];
}) {
  const messages = fieldErrorMessages(error);
  if (messages.length === 0 && !hint) return null;
  return (
    <>
      {messages.length > 0 ? <FieldError id={errorId} error={error} /> : null}
      {hint ? <FieldDescription id={hintId}>{hint}</FieldDescription> : null}
    </>
  );
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  function FormInput(
    {
      id,
      name,
      type = "text",
      label,
      error,
      hint,
      icon: Icon,
      rightSlot,
      required,
      disabled,
      className,
      "aria-describedby": callerDescribedBy,
      ...props
    },
    ref,
  ) {
    const [showPassword, setShowPassword] = useState(false);
    const { fieldId, errorId, hintId } = useFieldIds(id);
    const messages = fieldErrorMessages(error);
    const invalid = messages.length > 0;
    const isPassword = type === "password";
    const describedBy = fieldDescribedBy(callerDescribedBy, [
      invalid ? errorId : null,
      hint ? hintId : null,
    ]);

    let labelRow: ReactNode = null;
    if (label || rightSlot) {
      labelRow = (
        <div className="gap-2 flex flex-wrap items-center justify-between">
          {label ? (
            <FieldLabel htmlFor={fieldId}>
              <span>{label}</span>
              {required ? <RequiredMark /> : null}
            </FieldLabel>
          ) : (
            <span />
          )}
          {rightSlot}
        </div>
      );
    }

    return (
      <Field data-invalid={invalid ? true : undefined} data-disabled={disabled}>
        {labelRow}
        <div className="relative">
          {Icon ? (
            <Icon
              aria-hidden="true"
              className="left-3 size-4 pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground"
            />
          ) : null}
          <Input
            {...props}
            ref={ref}
            id={fieldId}
            name={name}
            type={isPassword && showPassword ? "text" : type}
            required={required}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={cn(
              Icon && "pl-10",
              isPassword && "pr-11",
              invalid && "border-destructive focus-visible:border-destructive",
              className,
            )}
          />
          {isPassword ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="right-1.5 absolute top-1/2 -translate-y-1/2 text-muted-foreground"
              onClick={() => setShowPassword((current) => !current)}
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </Button>
          ) : null}
        </div>
        <FormFieldMessages
          hint={hint}
          hintId={hintId}
          errorId={errorId}
          error={error}
        />
      </Field>
    );
  },
);
