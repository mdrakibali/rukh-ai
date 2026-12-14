// Geometry and colors from the companion mark in the approved design export.
export function RukhCompanionMark() {
  return (
    <svg
      className="rukh-companion-mark"
      width="60"
      height="60"
      viewBox="0 0 60 60"
      aria-hidden="true"
    >
      <rect width="60" height="60" rx="20.4" fill="var(--rukh-accent-soft)" />
      <svg x="9" y="9" width="42" height="42" viewBox="0 0 32 32">
        <path
          d="M4 22 L14 6 L17 17 L28 10 L22 27 L16 22 L9 27 Z"
          fill="var(--rukh-accent)"
        />
        <circle cx="15" cy="14" r="1.3" fill="#FFFFFF" />
      </svg>
    </svg>
  );
}
