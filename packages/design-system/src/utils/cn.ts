import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["control"],
      text: ["ui-sm", "ui-xs"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ClassNameProp<State> =
  string | ((state: State) => string | undefined) | undefined;

export function withClassName<State>(
  className: ClassNameProp<State>,
  ...base: ClassValue[]
): string | ((state: State) => string) {
  if (typeof className === "function") {
    return (state: State) => cn(...base, className(state));
  }
  return cn(...base, className);
}
