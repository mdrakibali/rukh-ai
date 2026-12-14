import { Moon, Sun } from "lucide-react";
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
      {theme === "dark" ? (
        <Sun className="size-4 shrink-0" aria-hidden="true" />
      ) : (
        <Moon className="size-4 shrink-0" aria-hidden="true" />
      )}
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
