import type { TransactionTerm } from "@rukh/coworker-client";

export const parseTerms = (value: string): TransactionTerm[] => {
  const lines = value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length)
    throw new Error("Add at least one exact term as Name=Value.");
  return lines.map((line, index) => {
    const separator = line.indexOf("=");
    const name = line.slice(0, separator).trim();
    const termValue = separator >= 0 ? line.slice(separator + 1).trim() : "";
    if (separator < 1 || !name || !termValue) {
      throw new Error(`Term line ${index + 1} must use Name=Value.`);
    }
    return { name, value: termValue };
  });
};

export const integer = (value: string, label: string) => {
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    throw new Error(
      `${label} must be a non-negative whole number of minor currency units.`,
    );
  }
  return parsed;
};

export const localIso = (value: string) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime()))
    throw new Error("Choose a valid date and time.");
  return date.toISOString();
};

export const localInput = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};
