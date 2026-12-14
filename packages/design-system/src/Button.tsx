import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const BASE_CLASSES =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold leading-none whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:shadow-[var(--rukh-focus)] disabled:cursor-not-allowed disabled:opacity-55";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover disabled:hover:border-primary disabled:hover:bg-primary",
  secondary:
    "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted disabled:hover:border-border disabled:hover:bg-card",
  ghost:
    "border-transparent bg-transparent text-primary hover:bg-primary-soft disabled:hover:bg-transparent",
  danger:
    "border-destructive-border bg-card text-destructive hover:bg-destructive-soft disabled:hover:bg-card",
};

export function Button({
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
}) {
  const isDisabled = Boolean(disabled || loading);
  return (
    <button
      aria-busy={loading || undefined}
      disabled={isDisabled}
      className={`rukh-button rukh-button--${variant} ${BASE_CLASSES} ${VARIANT_CLASSES[variant]}${className ? ` ${className}` : ""}`}
      {...props}
    />
  );
}
