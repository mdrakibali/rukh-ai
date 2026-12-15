import { Icon } from "@rukh/design-system";
import {
  navigationIconNames,
  type NavigationIconName,
} from "../types/navigation.types";

const fallbackPaths: Partial<Record<NavigationIconName, string[]>> = {
  sliders: ["M7 3v18", "M17 3v18", "M3 8h8", "M13 16h8"],
  arrow: ["M12 20V4", "m5 11 7-7 7 7"],
  "arrow-left": ["M19 12H5", "m12 19-7-7 7-7"],
  "arrow-right": ["M5 12h14", "m12 5 7 7-7 7"],
};

export default function WorkspaceNavigationIcon({ name }: { name: string }) {
  const iconName = navigationIconNames[name as NavigationIconName];
  if (iconName) {
    return <Icon name={iconName} size={18} strokeWidth={1.65} />;
  }
  const paths = fallbackPaths[name as NavigationIconName] ?? [];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths.map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  );
}
