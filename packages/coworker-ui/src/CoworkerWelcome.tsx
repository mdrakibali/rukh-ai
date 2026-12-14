import NavigationIcon from "./WorkspaceNavigationIcon";

import { RukhCompanionMark } from "@rukh/design-system";

const starters = [
  { icon: "target", label: "Plan a project", mobile: "Plan my next project", description: "Turn an idea into next steps", ariaLabel: "Start with a work plan", prompt: "Break this goal into a practical plan with next steps: " },
  { icon: "layout", label: "Build a website", mobile: "Build a beautiful website", description: "Bring your next idea to life", ariaLabel: "Start with a website brief", prompt: "Help me plan and build a website for: " },
  { icon: "search", label: "Research a topic", mobile: "Research a topic", description: "Get a clear, sourced brief", ariaLabel: "Start with a research brief", prompt: "Research this topic and summarize the findings with sources: " },
];

export default function CoworkerWelcome({ disabled = false, onChoose }: { disabled?: boolean; onChoose: (prompt: string) => void }) {
  return <div className="rukh-welcome flex flex-1 flex-col items-center px-6 pb-[30px] pt-[clamp(32px,12.1vh,109px)] text-center max-[900px]:items-start max-[900px]:px-6 max-[900px]:py-9 max-[900px]:text-left max-[720px]:pt-6">
    <span className="inline-flex size-[60px] shrink-0 [&_.rukh-companion-mark]:size-full max-[720px]:size-11"><RukhCompanionMark /></span>
    <span className="rukh-welcome-badge mt-[18px] inline-flex min-h-6 items-center rounded-xl bg-primary-soft px-2.5 py-1 text-[11px] leading-4 text-primary">YOUR AI COWORKER</span>
    <h1 className="mb-2.5 mt-[22px] font-[inherit] text-[clamp(28px,2.5vw,36px)] font-semibold leading-[1.3] tracking-[-0.6px] text-foreground max-[900px]:w-full max-[900px]:max-w-[330px] max-[900px]:self-start max-[900px]:text-left max-[900px]:text-[29px] max-[900px]:leading-[1.5]">What shall we<span className="max-[900px]:block"> work on today?</span></h1>
    <p className="m-0 text-[14px] leading-[1.6] text-muted-foreground max-[900px]:w-full max-[900px]:max-w-[330px]">Think it through. Make something. Move it forward.</p>
    <div className="rukh-welcome-starters mt-[clamp(30px,6.7vh,60px)] grid w-full max-w-[656px] grid-cols-3 gap-4 max-[900px]:mt-6 max-[900px]:flex max-[900px]:max-w-[500px] max-[900px]:flex-col max-[900px]:gap-2.5" aria-label="Conversation starters">
      {starters.map(starter => <button key={starter.icon} type="button" className="flex min-h-[132px] min-w-0 flex-col items-start rounded-[14px] border border-border bg-card p-4 text-left text-foreground cursor-pointer transition-colors hover:border-primary hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55 max-[900px]:min-h-[48px] max-[900px]:flex-row max-[900px]:items-center max-[900px]:gap-3.5 max-[900px]:rounded-xl max-[900px]:px-4 max-[900px]:py-3 max-[900px]:[&:nth-child(3)]:hidden" aria-label={starter.ariaLabel} disabled={disabled} onClick={() => onChoose(starter.prompt)}>
        <span className="rukh-welcome-icon mb-[15px] grid size-[34px] place-items-center rounded-[9px] bg-muted text-primary [&_svg]:size-5 max-[900px]:m-0 max-[900px]:size-[19px] max-[900px]:bg-transparent"><NavigationIcon name={starter.icon} /></span>
        <strong className="rukh-welcome-desktop-label text-[15px] font-semibold max-[900px]:hidden">{starter.label}</strong>
        <span className="rukh-welcome-mobile-label hidden text-[13px] font-semibold max-[900px]:inline">{starter.mobile}</span>
        <small className="mt-[7px] text-[12px] leading-[1.4] text-muted-foreground max-[900px]:hidden">{starter.description}</small>
      </button>)}
    </div>
  </div>;
}
