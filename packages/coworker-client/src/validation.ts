import { WorkspaceError } from "./transport";

export function sourceLink(value?: string): string | undefined {
  if (!value || value.length > 2048 || /[\s\\\x00-\x1f\x7f]/.test(value))
    return;
  try {
    if (/[\x00-\x1f\x7f\\]/.test(decodeURIComponent(value))) return;
    const url = new URL(value);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.port ||
      !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(
        url.hostname,
      ) ||
      /\.(localhost|local|internal|lan|home|invalid|test|onion)$/.test(
        url.hostname,
      )
    )
      return;
    return url.href;
  } catch {
    return;
  }
}

export const identifier = (value: string) => {
  if (!/^[a-f0-9-]{36}$/i.test(value))
    throw new WorkspaceError("This workspace item is invalid.");
  return value;
};

export const digestIdentifier = (value: string) => {
  if (!/^[a-f0-9]{64}$/.test(value))
    throw new WorkspaceError("This suggestion is invalid.");
  return value;
};

export const codeReviewRequestKey = (value: string) => {
  if (!/^[A-Za-z0-9_.:-]{8,110}$/.test(value))
    throw new WorkspaceError("The model review request key is invalid.");
  return value;
};
