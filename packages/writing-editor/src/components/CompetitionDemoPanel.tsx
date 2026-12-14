import { Button } from "@rukh/design-system";
import {
  COMPETITION_DEMO_DISCLOSURE,
  COMPETITION_DEMO_TITLE,
  competitionDemoFixtures,
  type CompetitionDemoFixture,
} from "../lib/competitionDemo";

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

export function CompetitionDemoPanel({
  selectedFixtureId,
  loadedFixtureId,
  onSelectFixture,
  onLoadExample,
  onRunDemoReview,
  onResetExample,
  onTryOwnText,
  reviewDurationMs,
}: Props) {
  const selectedFixture = selectedFixtureId
    ? (competitionDemoFixtures.find(
        (fixture) => fixture.id === selectedFixtureId,
      ) ?? null)
    : null;
  return (
    <section
      className="competition-demo-panel grid gap-[14px] rounded-[var(--rukh-radius-lg)] border border-border bg-muted p-[18px] shadow-sm"
      aria-label="Competition Demo Examples"
    >
      <div className="competition-demo-panel__header gap-3 flex items-start justify-between">
        <div>
          <p className="eyebrow m-0 mb-1 font-bold text-[9px] tracking-[0.12em] text-primary uppercase">
            Competition Demo Examples
          </p>
          <h2 className="m-0 mt-0.5 font-bold text-[1.1rem] text-foreground">
            {COMPETITION_DEMO_TITLE}
          </h2>
        </div>
        <span className="runtime-chip runtime-chip--info px-2.5 font-semibold inline-flex min-h-[29px] items-center rounded-full border border-border-strong bg-primary-soft text-[10px] whitespace-nowrap text-primary">
          Offline demo · Local engine
        </span>
      </div>
      <p className="quiet-note m-0 text-[0.9rem] text-muted-foreground">
        {COMPETITION_DEMO_DISCLOSURE}
      </p>
      <div
        className="competition-demo-grid gap-2.5 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))]"
        role="list"
      >
        {competitionDemoFixtures.map((fixture) => (
          <Button
            key={fixture.id}
            type="button"
            className={
              fixture.id === selectedFixtureId
                ? "competition-demo-card competition-demo-card--active p-3 gap-1.5 grid min-h-[96px] cursor-pointer rounded-[var(--rukh-radius-md)] border border-primary bg-card text-left text-foreground shadow-[var(--rukh-focus)]"
                : "competition-demo-card p-3 gap-1.5 grid min-h-[96px] cursor-pointer rounded-[var(--rukh-radius-md)] border border-border bg-card text-left text-foreground hover:border-primary hover:shadow-[var(--rukh-focus)]"
            }
            aria-pressed={fixture.id === selectedFixtureId}
            onClick={() => onSelectFixture(fixture.id)}
          >
            <strong>{shortTitle(fixture.role)}</strong>
            <span className="text-[0.9rem] text-muted-foreground">
              {fixture.title}
            </span>
          </Button>
        ))}
        <Button
          type="button"
          className={
            selectedFixtureId === null
              ? "competition-demo-card competition-demo-card--active p-3 gap-1.5 grid min-h-[96px] cursor-pointer rounded-[var(--rukh-radius-md)] border border-primary bg-card text-left text-foreground shadow-[var(--rukh-focus)]"
              : "competition-demo-card p-3 gap-1.5 grid min-h-[96px] cursor-pointer rounded-[var(--rukh-radius-md)] border border-border bg-card text-left text-foreground hover:border-primary hover:shadow-[var(--rukh-focus)]"
          }
          aria-pressed={selectedFixtureId === null}
          onClick={onTryOwnText}
        >
          <strong>Try Your Own Text</strong>
          <span className="text-[0.9rem] text-muted-foreground">
            Return to normal writing without prepared fixtures.
          </span>
        </Button>
      </div>
      {selectedFixture ? (
        <div className="competition-demo-detail gap-2 grid text-[0.9rem] text-muted-foreground">
          <p className="m-0">
            <strong>Role:</strong> {roleLabel(selectedFixture.role)}
          </p>
          <p className="m-0">{selectedFixture.description}</p>
          <p className="m-0">
            <strong>Prepared checks:</strong> Prepared spelling, grammar,
            punctuation, spacing, and clarity checks.
          </p>
          {loadedFixtureId === selectedFixture.id ? (
            <p className="m-0">
              <strong>Status:</strong> Loaded as the active local demo fixture.
            </p>
          ) : null}
          <div className="review-actions gap-2 flex flex-wrap items-center">
            <Button
              type="button"
              className="button-primary font-bold inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-[9px] border-0 bg-primary px-[15px] text-[11px] text-primary-foreground hover:bg-primary-hover max-[640px]:min-h-[44px]"
              onClick={() => onLoadExample(selectedFixture)}
            >
              Load & Run Local Review
            </Button>
            <Button
              type="button"
              className="button-secondary font-bold inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-[9px] border border-border bg-card px-[15px] text-[11px] text-foreground hover:border-border-strong hover:bg-muted disabled:opacity-55 max-[640px]:min-h-[44px]"
              onClick={onRunDemoReview}
              disabled={!selectedFixture}
            >
              Run Local Review
            </Button>
            <Button
              type="button"
              className="text-button px-2 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[11px] text-primary hover:underline max-[640px]:min-h-[44px]"
              onClick={onResetExample}
            >
              Reset example
            </Button>
          </div>
          {reviewDurationMs !== null ? (
            <p className="quiet-note m-0 text-[0.9rem] text-muted-foreground">
              Last local demo review: {reviewDurationMs.toFixed(1)} ms
            </p>
          ) : null}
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
