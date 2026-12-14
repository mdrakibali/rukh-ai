export const flyErrorMessage = (value: unknown) =>
  value instanceof Error
    ? value.message
    : "Fly could not complete this action.";
