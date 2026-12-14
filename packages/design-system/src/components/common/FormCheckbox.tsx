import { forwardRef } from "react";
import type { FormCheckboxProps } from "../../types/form.types";
import {
  fieldDescribedBy,
  fieldErrorMessages,
  useFieldIds,
} from "../../utils/form-error";
import { FormFieldMessages } from "./FormInput";
import { Checkbox } from "../ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "../ui/field";

export const FormCheckbox = forwardRef<HTMLElement, FormCheckboxProps>(
  function FormCheckbox(
    {
      id,
      label,
      hint,
      description,
      error,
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
    const descriptionId = description ? `${fieldId}-description` : undefined;
    const describedBy = fieldDescribedBy(callerDescribedBy, [
      descriptionId,
      invalid ? errorId : null,
      hint ? hintId : null,
    ]);
    return (
      <Field data-invalid={invalid ? true : undefined} data-disabled={disabled}>
        <div className="gap-2 flex items-start">
          <Checkbox
            {...props}
            ref={ref}
            id={fieldId}
            required={required}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={className}
          />
          <div className="gap-1 flex flex-col">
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
            {description ? (
              <FieldDescription id={descriptionId}>
                {description}
              </FieldDescription>
            ) : null}
          </div>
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
