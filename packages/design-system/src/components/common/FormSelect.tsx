import type { FormSelectProps } from "../../types/form.types";
import { cn } from "../../utils/cn";
import {
  fieldDescribedBy,
  fieldErrorMessages,
  useFieldIds,
} from "../../utils/form-error";
import { FormFieldMessages } from "./FormInput";
import { Field, FieldLabel } from "../ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function FormSelect({
  id,
  name,
  label,
  hint,
  error,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choose",
  required = false,
  disabled = false,
  className,
}: FormSelectProps) {
  const { fieldId, errorId, hintId } = useFieldIds(id);
  const invalid = fieldErrorMessages(error).length > 0;
  const describedBy = fieldDescribedBy(undefined, [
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
      <Select
        name={name}
        items={options}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next ?? "")}
        required={required}
        disabled={disabled}
      >
        <SelectTrigger
          id={fieldId}
          className={cn("w-full", className)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FormFieldMessages
        hint={hint}
        hintId={hintId}
        errorId={errorId}
        error={error}
      />
    </Field>
  );
}
