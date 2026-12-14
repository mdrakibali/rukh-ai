export const actionErrorCodes = [
  "validation",
  "authentication",
  "authorization",
  "not_found",
  "conflict",
  "invalid_request",
  "rate_limited",
  "network",
  "timeout",
  "cancelled",
  "server",
  "unknown_outcome",
  "unexpected",
] as const;

export type ActionErrorCode = (typeof actionErrorCodes)[number];

export type ActionSuccess<TData> = {
  success: true;
  data: TData;
  message?: string;
};

export type ActionFailure<TField extends string = string> = {
  success: false;
  message: string;
  fieldErrors?: Partial<Record<TField, string[]>>;
  code: ActionErrorCode;
  status?: number;
  retryable: false;
  outcomeUnknown?: boolean;
};

export type ActionResult<TData, TField extends string = string> =
  ActionSuccess<TData> | ActionFailure<TField>;

export function actionSuccess<TData>(
  data: TData,
  message?: string,
): ActionSuccess<TData> {
  return message === undefined
    ? { success: true, data }
    : { success: true, data, message };
}
