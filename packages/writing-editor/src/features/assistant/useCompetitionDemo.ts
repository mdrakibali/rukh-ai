import { useState } from "react";
import {
  competitionDemoFixtures,
  isCompetitionDemoModeEnabled,
  runCompetitionDemoReview,
  type CompetitionDemoFixture,
} from "../../lib/competitionDemo";

export const COMPETITION_DEMO_MODE = isCompetitionDemoModeEnabled();

export function useCompetitionDemo(setStatus: (message: string) => void) {
  const [selectedFixtureId, setSelectedFixtureId] = useState<string | null>(
    COMPETITION_DEMO_MODE ? (competitionDemoFixtures[0]?.id ?? null) : null,
  );
  const [loadedFixtureId, setLoadedFixtureId] = useState<string | null>(null);
  const [reviewDurationMs, setReviewDurationMs] = useState<number | null>(null);
  const active = COMPETITION_DEMO_MODE && loadedFixtureId !== null;

  function selectFixture(fixtureId: string | null) {
    setSelectedFixtureId(fixtureId);
    setLoadedFixtureId(null);
    setReviewDurationMs(null);
  }

  function reviewFixture(fixture: CompetitionDemoFixture) {
    const startedAt = performance.now();
    const result = runCompetitionDemoReview(fixture.id, fixture.incorrectText);
    setSelectedFixtureId(fixture.id);
    setLoadedFixtureId(fixture.id);
    setReviewDurationMs(performance.now() - startedAt);
    return result;
  }

  function getSelectedFixture(action: "run" | "reset") {
    const fixture = competitionDemoFixtures.find(
      (item) => item.id === selectedFixtureId,
    );
    if (!fixture) {
      setStatus(
        action === "run"
          ? "Select a prepared competition example before running local review."
          : "Select a prepared competition example before resetting.",
      );
    }
    return fixture;
  }

  return {
    selectedFixtureId,
    loadedFixtureId,
    reviewDurationMs,
    active,
    selectFixture,
    reviewFixture,
    getSelectedFixture,
  };
}
