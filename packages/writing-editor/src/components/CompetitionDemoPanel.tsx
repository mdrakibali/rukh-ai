import { COMPETITION_DEMO_DISCLOSURE, COMPETITION_DEMO_TITLE, competitionDemoFixtures, type CompetitionDemoFixture } from "../lib/competitionDemo";

type Props = {
  selectedFixtureId: string | null;
  loadedFixtureId: string | null;
  onSelectFixture: (fixtureId: string | null) => void;
  onLoadExample: (fixture: CompetitionDemoFixture) => void;
  onRunDemoReview: () => void;
  onResetExample: () => void;
  onTryOwnText: () => void;
  reviewDurationMs: number | null;
};

export function CompetitionDemoPanel({ selectedFixtureId, loadedFixtureId, onSelectFixture, onLoadExample, onRunDemoReview, onResetExample, onTryOwnText, reviewDurationMs }: Props) {
  const selectedFixture = selectedFixtureId ? competitionDemoFixtures.find((fixture) => fixture.id === selectedFixtureId) ?? null : null;
  return (
    <section
      className="competition-demo-panel bg-muted border border-border rounded-[var(--rukh-radius-lg)] shadow-sm p-[18px] grid gap-[14px]"
      aria-label="Competition Demo Examples"
    >
      <div className="competition-demo-panel__header flex justify-between items-start gap-3">
        <div>
          <p className="eyebrow m-0 mb-1 text-primary text-[9px] font-bold uppercase tracking-[0.12em]">Competition Demo Examples</p>
          <h2 className="m-0 mt-0.5 text-foreground text-[1.1rem] font-bold">{COMPETITION_DEMO_TITLE}</h2>
        </div>
        <span className="runtime-chip runtime-chip--info inline-flex items-center min-h-[29px] px-2.5 rounded-full border border-border-strong bg-primary-soft text-primary text-[10px] font-semibold whitespace-nowrap">
          Offline demo · Local engine
        </span>
      </div>
      <p className="quiet-note m-0 text-muted-foreground text-[0.9rem]">{COMPETITION_DEMO_DISCLOSURE}</p>
      <div className="competition-demo-grid grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2.5" role="list">
        {competitionDemoFixtures.map((fixture) => (
          <button
            key={fixture.id}
            type="button"
            className={
              fixture.id === selectedFixtureId
                ? "competition-demo-card competition-demo-card--active min-h-[96px] text-left rounded-[var(--rukh-radius-md)] border border-primary bg-card text-foreground p-3 grid gap-1.5 cursor-pointer shadow-[var(--rukh-focus)]"
                : "competition-demo-card min-h-[96px] text-left rounded-[var(--rukh-radius-md)] border border-border bg-card text-foreground p-3 grid gap-1.5 cursor-pointer hover:border-primary hover:shadow-[var(--rukh-focus)]"
            }
            aria-pressed={fixture.id === selectedFixtureId}
            onClick={() => onSelectFixture(fixture.id)}
          >
            <strong>{shortTitle(fixture.role)}</strong>
            <span className="text-muted-foreground text-[0.9rem]">{fixture.title}</span>
          </button>
        ))}
        <button
          type="button"
          className={
            selectedFixtureId === null
              ? "competition-demo-card competition-demo-card--active min-h-[96px] text-left rounded-[var(--rukh-radius-md)] border border-primary bg-card text-foreground p-3 grid gap-1.5 cursor-pointer shadow-[var(--rukh-focus)]"
              : "competition-demo-card min-h-[96px] text-left rounded-[var(--rukh-radius-md)] border border-border bg-card text-foreground p-3 grid gap-1.5 cursor-pointer hover:border-primary hover:shadow-[var(--rukh-focus)]"
          }
          aria-pressed={selectedFixtureId === null}
          onClick={onTryOwnText}
        >
          <strong>Try Your Own Text</strong>
          <span className="text-muted-foreground text-[0.9rem]">Return to normal writing without prepared fixtures.</span>
        </button>
      </div>
      {selectedFixture ? (
        <div className="competition-demo-detail grid gap-2 text-muted-foreground text-[0.9rem]">
          <p className="m-0"><strong>Role:</strong> {roleLabel(selectedFixture.role)}</p>
          <p className="m-0">{selectedFixture.description}</p>
          <p className="m-0"><strong>Prepared checks:</strong> Prepared spelling, grammar, punctuation, spacing, and clarity checks.</p>
          {loadedFixtureId === selectedFixture.id ? <p className="m-0"><strong>Status:</strong> Loaded as the active local demo fixture.</p> : null}
          <div className="review-actions flex items-center flex-wrap gap-2">
            <button
              type="button"
              className="button-primary inline-flex items-center justify-center min-h-[38px] px-[15px] border-0 rounded-[9px] bg-primary text-primary-foreground text-[11px] font-bold cursor-pointer hover:bg-primary-hover max-[640px]:min-h-[44px]"
              onClick={() => onLoadExample(selectedFixture)}
            >
              Load & Run Local Review
            </button>
            <button
              type="button"
              className="button-secondary inline-flex items-center justify-center min-h-[38px] px-[15px] border border-border rounded-[9px] bg-card text-foreground text-[11px] font-bold cursor-pointer hover:border-border-strong hover:bg-muted disabled:opacity-55 max-[640px]:min-h-[44px]"
              onClick={onRunDemoReview}
              disabled={!selectedFixture}
            >
              Run Local Review
            </button>
            <button
              type="button"
              className="text-button inline-flex items-center justify-center min-h-[34px] px-2 border-0 rounded-full bg-transparent text-primary text-[11px] font-bold cursor-pointer hover:underline max-[640px]:min-h-[44px]"
              onClick={onResetExample}
            >
              Reset example
            </button>
          </div>
          {reviewDurationMs !== null ? <p className="quiet-note m-0 text-muted-foreground text-[0.9rem]">Last local demo review: {reviewDurationMs.toFixed(1)} ms</p> : null}
        </div>
      ) : null}
    </section>
  );
}

function shortTitle(role: CompetitionDemoFixture["role"]): string {
  if (role === "student") return "Student Essay";
  if (role === "journalist") return "News Report";
  return "Official Report";
}

function roleLabel(role: CompetitionDemoFixture["role"]): string {
  if (role === "student") return "Student";
  if (role === "journalist") return "Journalist";
  return "Government officer";
}
