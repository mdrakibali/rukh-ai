export type RukhHomeProps = { coworkerEnabled: boolean };

export type HomeNavItem = { href: string; label: string };

export type HomeFlowStep = {
  title: string;
  detail: string;
  mark: "document" | "coworker" | "editor";
};

export type HomeWorkspaceId = "coworker" | "fly" | "writing";

export type HomeWorkspace = {
  id: HomeWorkspaceId;
  href: string;
  title: string;
  description: string;
  footnote: string;
  action: string;
};
