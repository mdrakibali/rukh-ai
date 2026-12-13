import type { RewriteResponse } from "@shared/schemas/contracts";

export function RewritePanel({ rewriteResult, dismissRewrite, applyRewriteOption }: {
  rewriteResult: RewriteResponse;
  dismissRewrite: () => void;
  applyRewriteOption: (value: string) => void;
}) {
  return (
    <section className="rewrite-panel rukh-writing-rewrite" aria-label="Rewrite options">
      <div className="review-panel__header">
        <h2>Rewrite options</h2>
        <button
          type="button"
          className="text-button"
          onClick={dismissRewrite}
        >
          Dismiss
        </button>
      </div>
      <div className="suggestion-list">
        {(rewriteResult.options ?? []).map((option) => (
          <article key={option.id} className="rewrite-option">
            <h3>{option.label}</h3>
            <p>{option.rewritten_text}</p>
            <p className="muted-text">
              {option.explanation_bn || option.explanation_en}
            </p>
            <button
              type="button"
              className="button-primary"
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
