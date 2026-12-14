export const malformedFormValue: unique symbol = Symbol("malformed-form-value");
export type MalformedFormValue = typeof malformedFormValue;

export function formText(
  data: FormData,
  name: string,
): string | undefined | MalformedFormValue {
  if (!data.has(name)) return undefined;
  const value = data.get(name);
  if (typeof value !== "string") return malformedFormValue;
  return value;
}

export function formNumber(
  data: FormData,
  name: string,
): number | undefined | MalformedFormValue {
  const value = formText(data, name);
  if (value === undefined || value === malformedFormValue) return value;
  if (value === "" || !/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value)) {
    return malformedFormValue;
  }
  return Number(value);
}

export function formBoolean(
  data: FormData,
  name: string,
): boolean | undefined | MalformedFormValue {
  const value = formText(data, name);
  if (value === undefined || value === malformedFormValue) return value;
  if (value === "true" || value === "yes" || value === "on") return true;
  if (value === "false" || value === "no") return false;
  return malformedFormValue;
}
