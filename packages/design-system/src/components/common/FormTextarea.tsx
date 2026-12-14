import { forwardRef } from "react";
import type { FormTextareaProps } from "../../types/form.types";
import { cn } from "../../utils/cn";
import {
  fieldDescribedBy,
  fieldErrorMessages,
  useFieldIds,
} from "../../utils/form-error";
import { FormFieldMessages } from "./FormInput";
import { Field, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  function FormTextarea(
    {
      id,
      name,
      label,
      error,
      hint,
      required,
      disabled,
      className,
      "aria-describedby": callerDescribedBy,
      ...props
    },
    ref,
  ) {
    const { fieldId, errorId, hintId } = useFieldIds(id);
    const invalid = fieldErrorMessages(error).length > 0;
    const describedBy = fieldDescribedBy(callerDescribedBy, [
      invalid ? errorId : null,
      hint ? hintId : null,
    ]);
    return (
      <Field data-invalid={invalid ? true : undefined} data-disabled={disabled}>
        {label ? (
          <FieldLabel htmlFor={fieldId}>
            <span>{label}</span>
            {required ? (
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            ) : null}
          </FieldLabel>
        ) : null}
        <Textarea
          {...props}
          ref={ref}
          id={fieldId}
          name={name}
          required={required}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            invalid && "border-destructive focus-visible:border-destructive",
            className,
          )}
        />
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
