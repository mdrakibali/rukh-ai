import type {
  HomeFlowStep,
  HomeNavItem,
  HomeWorkspace,
} from "../types/home.types";

export const homeNavItems: HomeNavItem[] = [
  { href: "/coworker", label: "AI Coworker" },
  { href: "/fly", label: "Fly" },
  { href: "/writing", label: "Writing Assistant" },
];

export const coworkerFlow: HomeFlowStep[] = [
  {
    title: "Understand the brief",
    detail: "Keep context and source material together",
    mark: "document",
  },
  {
    title: "Prepare the work",
    detail: "Organize, research and draft",
    mark: "coworker",
  },
  {
    title: "Bring it back for review",
    detail: "You decide what happens next",
    mark: "editor",
  },
];

export const writingChecks = ["Spelling", "Grammar", "Clarity"] as const;

export const homeWorkspaces: HomeWorkspace[] = [
  {
    id: "coworker",
    href: "/coworker",
    title: "AI Coworker",
    description:
      "Delegate multi-step work to an AI teammate that keeps the brief, source files and conversation together. Review each result before deciding what happens next.",
    footnote:
      "Sign in to access your conversations and available workspace services.",
    action: "Open AI Coworker",
  },
  {
    id: "fly",
    href: "/fly",
    title: "Fly",
    description:
      "A dedicated coding workspace for multi-file source drafts, private file saving, isolated HTML previews and Rukh code review. Python 3.11 execution is available only when the isolated sandbox is enabled; other language runtimes and Git repository access are not connected yet.",
    footnote: "Local drafts remain in this browser tab until saved to Rukh Files.",
    action: "Open Fly",
  },
  {
    id: "writing",
    href: "/writing",
    title: "Writing Assistant",
    description:
      "Refine multilingual writing with spelling, grammar, punctuation, clarity and contextual AI suggestions. Review, apply or dismiss changes while preserving the original meaning and tone.",
    footnote: "Keep the words, tone and final edit in your hands.",
    action: "Open Writing Assistant",
  },
];
