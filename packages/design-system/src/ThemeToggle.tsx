import { useState } from "react";
import { readRukhTheme, saveRukhTheme, type RukhTheme } from "./theme";

export default function ThemeToggle({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const [theme, setTheme] = useState<RukhTheme>(() => readRukhTheme());
  const nextTheme: RukhTheme = theme === "dark" ? "light" : "dark";
  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const sizeClasses = compact
    ? "min-w-[34px] size-[34px] p-2 border-0 bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
    : "min-w-[44px] min-h-[44px] px-3 border border-border bg-card text-muted-foreground hover:border-border-strong hover:bg-muted hover:text-foreground max-[560px]:w-[44px] max-[560px]:px-0";

  return (
    <button
      className={`rukh-theme-toggle gap-2 font-semibold inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-[11px] transition-colors duration-150 focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-none ${sizeClasses}${className ? ` ${className}` : ""}`}
      type="button"
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
      onClick={() => {
        saveRukhTheme(nextTheme);
        setTheme(nextTheme);
      }}
    >
      <svg
        className="size-4 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        {theme === "dark" ? (
          <path
            d="M10 2.5v1.7m0 11.6v1.7M2.5 10h1.7m11.6 0h1.7M4.7 4.7l1.2 1.2m8.2 8.2 1.2 1.2m0-10.6-1.2 1.2m-8.2 8.2-1.2 1.2M13.8 10a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M16.4 12.1A6.8 6.8 0 0 1 7.9 3.6a6.9 6.9 0 1 0 8.5 8.5Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span
        className={
          compact ? "hidden" : "rukh-theme-toggle-label max-[560px]:hidden"
        }
      >
        {theme === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  );
}
