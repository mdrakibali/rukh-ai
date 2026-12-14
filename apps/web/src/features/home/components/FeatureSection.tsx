import { writingChecks } from "../data/home.data";

export function FeatureSection() {
  return (
    <div className="rukh-home-editor-preview mt-auto border-t border-border-strong pt-[25px] max-[620px]:mt-7 max-[620px]:pt-5 dark:border-border dark:bg-card">
      <div className="rukh-home-editor-preview-heading flex justify-between gap-3 text-[9px] font-bold tracking-[0.12em] text-muted-foreground">
        <span>WRITING STUDIO</span>
        <span>REVIEW</span>
      </div>
      <h3 className="mt-[22px] mb-[9px] max-w-[15ch] text-[clamp(22px,2.1vw,28px)] leading-[1.12] font-semibold tracking-[-0.055em] text-foreground max-[620px]:mt-[17px]">
        A thought, made clear.
      </h3>
      <p className="m-0 max-w-[39ch] text-[13px] leading-[1.8] text-muted-foreground">
        Improve the sentence without losing the original meaning or tone.
      </p>
      <div className="rukh-home-editor-preview-checks mt-[23px] flex flex-wrap gap-x-[18px] gap-y-2 text-[10px] font-semibold text-foreground">
        {writingChecks.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-[7px] dark:rounded-full dark:bg-primary-soft dark:px-2 dark:py-0.5 dark:text-primary"
          >
            <span
              className="size-[5px] rounded-full bg-primary"
              aria-hidden="true"
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
