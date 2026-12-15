import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Bookmark,
  Calendar,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Clock,
  Download,
  Ellipsis,
  ExternalLink,
  File,
  FileText,
  Folder,
  ChevronRight,
  Globe,
  Handshake,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  MessageSquare,
  PanelLeft,
  PanelRight,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Shield,
  Sparkles,
  Target,
  Terminal,
  Trash2,
  Users,
  Wallet,
  X,
} from "lucide-react";

export type IconName =
  | "home"
  | "activity"
  | "target"
  | "calendar"
  | "globe"
  | "file"
  | "shield"
  | "terminal"
  | "wallet"
  | "handshake"
  | "plus"
  | "search"
  | "chevron-down"
  | "panel-right"
  | "menu"
  | "chat"
  | "layout"
  | "grid"
  | "chevron-right"
  | "panel-left"
  | "arrow-up-right"
  | "refresh"
  | "external-link"
  | "sparkles"
  | "x"
  | "clock"
  | "check"
  | "message"
  | "send"
  | "download"
  | "log-out"
  | "folder"
  | "document"
  | "bookmark"
  | "check-circle"
  | "alert-circle"
  | "settings"
  | "edit"
  | "trash"
  | "more-horizontal"
  | "file-text"
  | "users"
  | "circle-help";

const icons: Record<IconName, LucideIcon> = {
  home: Home,
  activity: Activity,
  target: Target,
  calendar: Calendar,
  globe: Globe,
  file: File,
  shield: Shield,
  terminal: Terminal,
  wallet: Wallet,
  handshake: Handshake,
  plus: Plus,
  search: Search,
  "chevron-down": ChevronDown,
  "panel-right": PanelRight,
  menu: Menu,
  chat: MessageSquare,
  layout: LayoutGrid,
  grid: LayoutGrid,
  "chevron-right": ChevronRight,
  "panel-left": PanelLeft,
  "arrow-up-right": ArrowUpRight,
  refresh: RefreshCw,
  "external-link": ExternalLink,
  sparkles: Sparkles,
  x: X,
  clock: Clock,
  check: Check,
  message: MessageSquare,
  send: Send,
  download: Download,
  "log-out": LogOut,
  folder: Folder,
  document: FileText,
  bookmark: Bookmark,
  "check-circle": CircleCheck,
  "alert-circle": CircleAlert,
  settings: Settings,
  edit: Pencil,
  trash: Trash2,
  "more-horizontal": Ellipsis,
  "file-text": FileText,
  users: Users,
  "circle-help": CircleHelp,
};

export function Icon({
  name,
  size = 18,
  strokeWidth = 1.8,
  className,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const Glyph = icons[name];
  return (
    <Glyph
      aria-hidden="true"
      size={size}
      strokeWidth={strokeWidth}
      className={className}
    />
  );
}
