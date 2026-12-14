export function HomeFooter() {
  return (
    <footer className="rukh-home-footer mt-[34px] grid grid-cols-3 items-center gap-4 border-t border-border pt-[19px] max-[620px]:mt-6 max-[620px]:grid-cols-2 max-[620px]:gap-[9px]">
      <span className="rukh-home-footer-brand text-[12px] font-bold tracking-[-0.035em] text-foreground">
        Rukh AI
      </span>
      <p className="m-0 text-center text-[10px] leading-[1.5] text-muted-foreground max-[620px]:col-span-2 max-[620px]:row-start-2 max-[620px]:text-left">
        Thoughtful writing. Work that moves forward.
      </p>
      <span className="rukh-home-footer-note text-right text-[10px] leading-[1.5] text-muted-foreground">
        A workspace built around your next step.
      </span>
    </footer>
  );
}
