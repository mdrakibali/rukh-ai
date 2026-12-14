import NavigationIcon from "./WorkspaceNavigationIcon";

import { RukhCompanionMark, Button } from "@rukh/design-system";

const starters = [
  {
    icon: "target",
    label: "Plan a project",
    mobile: "Plan my next project",
    description: "Turn an idea into next steps",
    ariaLabel: "Start with a work plan",
    prompt: "Break this goal into a practical plan with next steps: ",
  },
  {
    icon: "layout",
    label: "Build a website",
    mobile: "Build a beautiful website",
    description: "Bring your next idea to life",
    ariaLabel: "Start with a website brief",
    prompt: "Help me plan and build a website for: ",
  },
  {
    icon: "search",
    label: "Research a topic",
    mobile: "Research a topic",
    description: "Get a clear, sourced brief",
    ariaLabel: "Start with a research brief",
    prompt: "Research this topic and summarize the findings with sources: ",
  },
];

export default function CoworkerWelcome({
  disabled = false,
  onChoose,
}: {
  disabled?: boolean;
  onChoose: (prompt: string) => void;
}) {
  return (
    <div className="rukh-welcome px-6 max-[900px]:px-6 max-[900px]:py-9 max-[720px]:pt-6 flex flex-1 flex-col items-center pt-[clamp(32px,12.1vh,109px)] pb-[30px] text-center max-[900px]:items-start max-[900px]:text-left">
      <span className="max-[720px]:size-11 inline-flex size-[60px] shrink-0 [&_.rukh-companion-mark]:size-full">
        <RukhCompanionMark />
      </span>
      <span className="rukh-welcome-badge min-h-6 px-2.5 py-1 leading-4 mt-[18px] inline-flex items-center rounded-xl bg-primary-soft text-[11px] text-primary">
        YOUR AI COWORKER
      </span>
      <h1 className="mb-2.5 font-semibold mt-[22px] font-[inherit] text-[clamp(22px,2vw,26px)] leading-[1.25] tracking-[-0.4px] text-foreground max-[900px]:w-full max-[900px]:max-w-[330px] max-[900px]:self-start max-[900px]:text-left max-[900px]:text-[22px] max-[900px]:leading-[1.35]">
        What shall we<span className="max-[900px]:block"> work on today?</span>
      </h1>
      <p className="m-0 text-[13px] leading-[1.5] text-muted-foreground max-[900px]:w-full max-[900px]:max-w-[330px]">
        Think it through. Make something. Move it forward.
      </p>
      <div
        className="rukh-welcome-starters gap-4 max-[900px]:mt-6 max-[900px]:gap-2.5 mt-[clamp(30px,6.7vh,60px)] grid w-full max-w-[656px] grid-cols-3 max-[900px]:flex max-[900px]:max-w-[500px] max-[900px]:flex-col"
        aria-label="Conversation starters"
      >
        {starters.map((starter) => (
          <Button
            key={starter.icon}
            type="button"
            className="min-w-0 p-4 font-normal max-[900px]:gap-3.5 max-[900px]:px-4 max-[900px]:py-3 flex min-h-[112px] cursor-pointer flex-col items-start rounded-[14px] border border-border bg-card text-left whitespace-normal text-foreground transition-colors hover:border-primary hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55 max-[900px]:min-h-[48px] max-[900px]:flex-row max-[900px]:items-center max-[900px]:rounded-xl max-[900px]:[&:nth-child(3)]:hidden"
            aria-label={starter.ariaLabel}
            disabled={disabled}
            onClick={() => onChoose(starter.prompt)}
          >
            <span className="rukh-welcome-icon [&_svg]:size-5 max-[900px]:m-0 mb-[15px] grid size-[34px] place-items-center rounded-[9px] bg-muted text-primary max-[900px]:size-[19px] max-[900px]:bg-transparent">
              <NavigationIcon name={starter.icon} />
            </span>
            <strong className="rukh-welcome-desktop-label font-semibold text-[13px] max-[900px]:hidden">
              {starter.label}
            </strong>
            <span className="rukh-welcome-mobile-label font-semibold hidden text-[13px] max-[900px]:inline">
              {starter.mobile}
            </span>
            <small className="mt-[7px] text-[12px] leading-[1.4] text-muted-foreground max-[900px]:hidden">
              {starter.description}
            </small>
          </Button>
        ))}
      </div>
    </div>
  );
}
