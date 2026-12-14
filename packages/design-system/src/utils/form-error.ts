import { useId } from "react";

export type FormFieldError = string | string[] | null | undefined;

export function fieldErrorMessages(error?: FormFieldError): string[] {
  if (!error) return [];
  const list = Array.isArray(error) ? error : [error];
  return list.filter((item) => item.length > 0);
}

export function resolveFieldError(error?: FormFieldError): string | undefined {
  return fieldErrorMessages(error)[0];
}

export function fieldDescribedBy(
  caller: string | undefined,
  ids: Array<string | false | null | undefined>,
) {
  const value = [caller, ...ids].filter(Boolean).join(" ");
  return value || undefined;
}

export function useFieldIds(id?: string) {
  const generated = useId();
  const fieldId = id || generated;
  return {
    fieldId,
    errorId: `${fieldId}-error`,
    hintId: `${fieldId}-hint`,
  };
}
