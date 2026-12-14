import { ArrowUpRight } from "lucide-react";
import { buttonVariants, cn, ThemeToggle } from "@rukh/design-system";
import { AppLink } from "@rukh/coworker-ui/router";
import { HomeNavigation } from "./HomeNavigation";

const headerActionClass =
  "rukh-home-header-action inline-flex min-h-[44px] items-center justify-center gap-[9px] rounded-full border border-primary bg-primary px-4 text-[11px] font-bold whitespace-nowrap text-primary-foreground no-underline transition-[background-color,border-color,box-shadow] duration-[180ms] ease-in-out hover:border-primary-hover hover:bg-primary-hover hover:shadow-[0_5px_14px_rgba(23,107,91,0.12)] focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent motion-reduce:transition-none max-[980px]:order-3 max-[620px]:min-h-[40px] max-[620px]:px-[11px] max-[620px]:text-[10px] max-[380px]:min-h-[38px] max-[380px]:px-[9px]";

export function HomeHeader() {
  return (
    <header className="rukh-home-header sticky top-0 z-20 flex min-h-[74px] items-center gap-3 border-b border-border bg-card px-[clamp(20px,4.5vw,68px)] max-[980px]:flex-wrap max-[980px]:gap-[10px] max-[620px]:min-h-0 max-[620px]:px-4 max-[620px]:pt-3 max-[620px]:pb-0 max-[380px]:gap-[9px]">
      <AppLink
        className="rukh-home-brand inline-flex w-fit items-center gap-[11px] text-inherit no-underline focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:gap-2"
        href="/"
        aria-label="Rukh AI workspace home"
      >
        <span
          className="rukh-home-mark grid size-9 place-items-center rounded-xl bg-primary text-[24px] leading-none font-extrabold tracking-[-0.09em] text-primary-foreground max-[380px]:size-8"
          aria-hidden="true"
        >
          r
        </span>
        <span className="rukh-home-brand-copy">
          <strong className="block text-[14px] font-bold tracking-[-0.045em] max-[380px]:text-[13px]">
            Rukh AI
          </strong>
          <small className="mt-0.5 block text-[10px] text-muted-foreground">
            Workspace
          </small>
        </span>
      </AppLink>
      <HomeNavigation />
      <ThemeToggle className="max-[980px]:order-2" />
      <AppLink
        className={cn(
          buttonVariants({ variant: "primary", size: "sm" }),
          headerActionClass,
        )}
        href="/coworker"
      >
        Open AI Coworker{" "}
        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
      </AppLink>
    </header>
  );
}
