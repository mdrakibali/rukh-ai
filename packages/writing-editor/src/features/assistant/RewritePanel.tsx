import type { RewriteResponse } from "@shared/schemas/contracts";

export function RewritePanel({ rewriteResult, dismissRewrite, applyRewriteOption }: {
  rewriteResult: RewriteResponse;
  dismissRewrite: () => void;
  applyRewriteOption: (value: string) => void;
}) {
  return (
    <section
      className="rewrite-panel rukh-writing-rewrite p-4 border border-border rounded-[14px] bg-card"
      aria-label="Rewrite options"
    >
      <div className="review-panel__header flex items-center justify-between gap-3 pb-3 border-b border-border">
        <h2 className="m-0 text-foreground text-[15px] font-bold">Rewrite options</h2>
        <button
          type="button"
          className="text-button inline-flex items-center min-h-[34px] px-2 border-0 rounded-full bg-transparent text-primary text-[10px] font-bold cursor-pointer hover:underline"
          onClick={dismissRewrite}
        >
          Dismiss
        </button>
      </div>
      <div className="suggestion-list grid gap-[9px] mt-3">
        {(rewriteResult.options ?? []).map((option) => (
          <article key={option.id} className="rewrite-option grid gap-2.5 p-[14px] border border-border rounded-[11px] bg-muted">
            <h3 className="m-0 text-foreground text-[13px] font-bold">{option.label}</h3>
            <p className="m-0 text-foreground text-[13px] leading-[1.6]">{option.rewritten_text}</p>
            <p className="muted-text m-0 text-muted-foreground text-[11px] leading-[1.5]">
              {option.explanation_bn || option.explanation_en}
            </p>
            <button
              type="button"
              className="button-primary justify-self-start inline-flex items-center justify-center min-h-[34px] px-3 border-0 rounded-[8px] bg-primary text-primary-foreground text-[11px] font-bold cursor-pointer hover:bg-primary-hover"
              onClick={() => applyRewriteOption(option.rewritten_text)}
            >
              Apply rewrite
            </button>
          </article>
        ))}
      </div>
    </section>

  );
}
