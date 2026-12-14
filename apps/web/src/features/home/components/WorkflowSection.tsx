import { coworkerFlow } from "../data/home.data";
import {
  CoworkerIcon,
  EditorIcon,
  FlowDocumentIcon,
  StepArrowIcon,
} from "./HomeMarks";
import type { HomeFlowStep } from "../types/home.types";

function StepMark({ mark }: { mark: HomeFlowStep["mark"] }) {
  if (mark === "document") return <FlowDocumentIcon />;
  if (mark === "editor") return <EditorIcon />;
  return <CoworkerIcon />;
}

export function WorkflowSection() {
  return (
    <div className="rukh-home-flow mt-auto pt-6 max-[620px]:pt-[19px]">
      <p className="rukh-home-flow-title mt-0 mb-[7px] text-[12px] font-bold tracking-[-0.01em] text-foreground">
        From brief to review
      </p>
      <ol
        className="rukh-home-flow-list m-0 list-none p-0"
        aria-label="Illustrative AI Coworker workflow"
      >
        {coworkerFlow.map((step) => (
          <li
            key={step.title}
            className="rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised"
          >
            <span className="rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary">
              <StepMark mark={step.mark} />
            </span>
            <span className="rukh-home-flow-copy grid min-w-0 gap-1">
              <strong className="text-[12px] font-bold text-foreground">
                {step.title}
              </strong>
              <small className="text-[11px] leading-[1.45] text-muted-foreground">
                {step.detail}
              </small>
            </span>
            <span className="rukh-home-flow-state text-muted-foreground">
              <StepArrowIcon />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
