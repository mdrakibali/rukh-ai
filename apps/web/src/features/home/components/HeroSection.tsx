export function HeroSection() {
  return (
    <section
      className="rukh-home-intro mb-[clamp(34px,4.5vw,58px)] grid grid-cols-[minmax(0,1fr)_minmax(180px,250px)] items-end gap-[clamp(30px,6vw,92px)] max-[980px]:grid-cols-[minmax(0,1fr)_190px] max-[620px]:mb-7 max-[620px]:grid-cols-1 max-[620px]:gap-[22px]"
      aria-labelledby="rukh-home-title"
    >
      <div className="rukh-home-intro-copy min-w-0">
        <h1
          id="rukh-home-title"
          className="m-0 max-w-[13ch] font-display text-[clamp(42px,5.2vw,72px)] leading-[1.02] font-semibold tracking-[-0.065em] text-balance text-foreground max-[620px]:max-w-[12ch] max-[620px]:text-[clamp(39px,11vw,56px)]"
        >
          Think clearly. Move work forward.
        </h1>
        <p className="mt-[21px] mb-0 max-w-[62ch] text-[16px] leading-[1.75] text-muted-foreground max-[620px]:mt-[15px] max-[620px]:text-[15px]">
          Rukh brings thoughtful writing and hands-on work into one place.
          Choose the workspace that fits what you need to do next.
        </p>
      </div>
      <aside
        className="rukh-home-intro-note border-t border-border-strong pt-[15px] max-[620px]:max-w-[260px] dark:border-border dark:bg-card"
        aria-label="Rukh AI approach"
      >
        <p className="m-0 text-[19px] leading-[1.4] font-medium tracking-[-0.035em] text-foreground max-[620px]:text-[17px]">
          Writing and execution,
          <br />
          connected.
        </p>
        <span className="mt-[17px] block text-[9px] font-bold tracking-[0.14em] text-muted-foreground">
          RUKH AI / WORKSPACE
        </span>
      </aside>
    </section>
  );
}
