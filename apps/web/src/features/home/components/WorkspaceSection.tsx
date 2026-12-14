import { homeWorkspaces } from "../data/home.data";
import type { RukhHomeProps } from "../types/home.types";
import { WorkspaceCard } from "./WorkspaceCard";

export function WorkspaceSection({ coworkerEnabled }: RukhHomeProps) {
  return (
    <section
      className="rukh-home-products grid grid-cols-3 items-stretch gap-[17px] max-[980px]:grid-cols-1 max-[620px]:gap-3"
      aria-label="Choose a workspace"
    >
      {homeWorkspaces.map((workspace) => {
        const accountRequired = workspace.id === "coworker" && !coworkerEnabled;
        const status = accountRequired
          ? "Account required"
          : workspace.id === "fly"
            ? "Workspace available"
            : "Available";
        return (
          <WorkspaceCard
            key={workspace.id}
            workspace={workspace}
            status={status}
            accountRequired={accountRequired}
          />
        );
      })}
    </section>
  );
}
