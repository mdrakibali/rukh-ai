import type {
  NegotiationLimit,
  NegotiationOfferTerm,
} from "@rukh/coworker-client";

export const parseLimits = (value: string): NegotiationLimit[] => {
  if (!value.trim()) return [];
  return value.split("\n").map((line, index) => {
    const parts = line.split("|").map((item) => item.trim());
    if (
      parts.length !== 3 ||
      !["at_most", "at_least", "exact", "avoid"].includes(parts[0]) ||
      !parts[1] ||
      !parts[2]
    ) {
      throw new Error(
        `Limit line ${index + 1} must use: at_most | Price | USD 5,000`,
      );
    }
    return {
      comparison: parts[0] as NegotiationLimit["comparison"],
      name: parts[1],
      value: parts[2],
    };
  });
};

export const limitsText = (limits: NegotiationLimit[]) =>
  limits
    .map((item) => `${item.comparison} | ${item.name} | ${item.value}`)
    .join("\n");

export const parseTerms = (value: string): NegotiationOfferTerm[] => {
  if (!value.trim()) return [];
  return value.split("\n").map((line, index) => {
    const separator = line.indexOf("=");
    const name = line.slice(0, separator).trim();
    const termValue = separator >= 0 ? line.slice(separator + 1).trim() : "";
    if (separator < 1 || !name || !termValue) {
      throw new Error(`Offer term line ${index + 1} must use: Price=USD 5,000`);
    }
    return { name, value: termValue };
  });
};
