import { ArrowUpRight } from "lucide-react";
import { Badge, buttonVariants, Card, cn } from "@rukh/design-system";
import { AppLink } from "@rukh/coworker-ui/router";
import {
  homeActionClass,
  homeProductClass,
  homeProductFooterClass,
  homeStatusClass,
} from "../constants/home.constants";
import type { HomeWorkspace } from "../types/home.types";
import { CodeIcon, CoworkerIcon, WritingIcon } from "./HomeMarks";
import { FeatureSection } from "./FeatureSection";
import { WorkflowSection } from "./WorkflowSection";

const marks = {
  coworker: CoworkerIcon,
  fly: CodeIcon,
  writing: WritingIcon,
};

export function WorkspaceCard({
  workspace,
  status,
  accountRequired,
}: {
  workspace: HomeWorkspace;
  status: string;
  accountRequired: boolean;
}) {
  const Mark = marks[workspace.id];
  return (
    <Card
      className={cn(
        "rukh-home-product",
        workspace.id === "coworker" && "rukh-home-product--coworkers",
        workspace.id === "fly" && "rukh-home-product--fly",
        workspace.id === "writing" &&
          "rukh-home-product--writing bg-muted dark:bg-card",
        homeProductClass,
      )}
    >
      <div className="rukh-home-product-top flex items-center justify-between gap-4">
        <span className="rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary">
          <Mark />
        </span>
        <Badge
          tone={accountRequired ? undefined : "success"}
          variant={accountRequired ? "ghost" : undefined}
          className={cn(
            homeStatusClass,
            accountRequired ? "text-primary" : "text-success",
          )}
        >
          {status}
        </Badge>
      </div>
      <div className="rukh-home-product-copy mt-[25px] max-[620px]:mt-5">
        <h2 className="m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]">
          {workspace.title}
        </h2>
        <p className="mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground">
          {workspace.description}
        </p>
      </div>
      {workspace.id === "coworker" ? <WorkflowSection /> : null}
      {workspace.id === "fly" ? (
        <div
          className="rukh-home-code-preview mt-auto flex flex-col gap-[10px] rounded-[13px] border border-white/10 bg-code-panel p-[18px] text-code-text max-[620px]:mt-7"
          aria-label="Fly code workspace preview"
        >
          <div className="flex justify-between gap-3 text-[11px] text-code-text">
            <span>main.py</span>
            <small className="text-[9px] font-bold tracking-[0.12em] text-code-muted">
              PYTHON SOURCE
            </small>
          </div>
          <pre className="m-0 overflow-auto font-mono text-[12px] leading-[1.75] text-code-text">
            <code>{'def main():\n print("Hello from Fly")\n\nmain()'}</code>
          </pre>
          <small className="text-[9px] font-bold tracking-[0.12em] text-code-muted">
            EDIT · RUN · REVIEW
          </small>
        </div>
      ) : null}
      {workspace.id === "writing" ? <FeatureSection /> : null}
      <div className={homeProductFooterClass}>
        <p className="m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]">
          {workspace.footnote}
        </p>
        <AppLink
          className={cn(
            "rukh-home-action",
            buttonVariants({ variant: "primary", size: "sm" }),
            homeActionClass,
          )}
          href={workspace.href}
        >
          {workspace.action}{" "}
          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        </AppLink>
      </div>
    </Card>
  );
}
