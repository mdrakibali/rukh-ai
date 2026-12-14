import { Button } from "@rukh/design-system";
import type { RewriteResponse } from "@shared/schemas/contracts";

export function RewritePanel({
  rewriteResult,
  dismissRewrite,
  applyRewriteOption,
}: {
  rewriteResult: RewriteResponse;
  dismissRewrite: () => void;
  applyRewriteOption: (value: string) => void;
}) {
  return (
    <section
      className="rewrite-panel rukh-writing-rewrite p-4 rounded-[14px] border border-border bg-card"
      aria-label="Rewrite options"
    >
      <div className="review-panel__header gap-3 pb-3 flex items-center justify-between border-b border-border">
        <h2 className="m-0 font-bold text-[15px] text-foreground">
          Rewrite options
        </h2>
        <Button
          type="button"
          className="text-button px-2 font-bold inline-flex min-h-[34px] cursor-pointer items-center rounded-full border-0 bg-transparent text-[10px] text-primary hover:underline"
          onClick={dismissRewrite}
        >
          Dismiss
        </Button>
      </div>
      <div className="suggestion-list mt-3 grid gap-[9px]">
        {(rewriteResult.options ?? []).map((option) => (
          <article
            key={option.id}
            className="rewrite-option gap-2.5 grid rounded-[11px] border border-border bg-muted p-[14px]"
          >
            <h3 className="m-0 font-bold text-[13px] text-foreground">
              {option.label}
            </h3>
            <p className="m-0 text-[13px] leading-[1.6] text-foreground">
              {option.rewritten_text}
            </p>
            <p className="muted-text m-0 text-[11px] leading-[1.5] text-muted-foreground">
              {option.explanation_bn || option.explanation_en}
            </p>
            <Button
              type="button"
              className="button-primary px-3 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center justify-self-start rounded-[8px] border-0 bg-primary text-[11px] text-primary-foreground hover:bg-primary-hover"
              onClick={() => applyRewriteOption(option.rewritten_text)}
            >
              Apply rewrite
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
