import type { z } from "zod";
import { publicMessage } from "./public-message";
import type { ActionResult } from "./action-result";

function issuePath(path: PropertyKey[]): string {
  return path
    .filter((part) => part !== "body" && part !== "query" && part !== "header")
    .map((part) => String(part))
    .join(".");
}

export function fieldErrorsFromZod(error: z.ZodError): {
  message: string;
  fieldErrors: Record<string, string[]>;
} {
  const fieldErrors: Record<string, string[]> = {};
  const formMessages: string[] = [];
  for (const issue of error.issues) {
    const text = publicMessage(issue.message, "This value is not valid.");
    const path = issuePath(issue.path);
    if (!path) {
      formMessages.push(text);
      continue;
    }
    const current = fieldErrors[path] ?? [];
    current.push(text);
    fieldErrors[path] = current;
  }
  return {
    message: formMessages[0] ?? "Check the highlighted fields.",
    fieldErrors,
  };
}

export function parseInput<TData, TField extends string = string>(
  schema: z.ZodType<TData>,
  input: unknown,
): ActionResult<TData, TField> {
  const parsed = schema.safeParse(input);
  if (parsed.success) return { success: true, data: parsed.data };
  const errors = fieldErrorsFromZod(parsed.error);
  return {
    success: false,
    code: "validation",
    message: errors.message,
    fieldErrors: errors.fieldErrors as Partial<Record<TField, string[]>>,
    retryable: false,
  };
}
