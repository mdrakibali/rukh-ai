const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "size-7 rounded-lg text-base",
  md: "size-9 rounded-xl text-xl",
  lg: "size-11 rounded-2xl text-2xl",
};

export function RukhMark({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      className={`rukh-mark rukh-mark--${size} font-extrabold inline-grid shrink-0 place-items-center bg-primary leading-none text-primary-foreground ${SIZE_CLASSES[size]}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      শ
    </span>
  );
}
