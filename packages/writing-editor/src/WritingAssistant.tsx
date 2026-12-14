import { Button } from "@rukh/design-system";
import { useCallback, useRef, useState } from "react";
import { CompetitionDemoPanel } from "./components/CompetitionDemoPanel";
import { RewritePanel } from "./features/assistant/RewritePanel";
import { SettingsDrawer } from "./features/assistant/SettingsDrawer";
import { WritingCanvas } from "./features/assistant/WritingCanvas";
import { WritingDiagnostics } from "./features/assistant/WritingDiagnostics";
import { WritingPreferencesBar } from "./features/assistant/WritingPreferencesBar";
import { WritingReview } from "./features/assistant/WritingReview";
import { WritingToolbar } from "./features/assistant/WritingToolbar";
import { COMPETITION_DEMO_MODE } from "./features/assistant/useCompetitionDemo";
import {
  useWritingStudio,
  type WritingAssistantProps,
} from "./features/assistant/useWritingStudio";

export { describeAnalyzeTextError } from "./features/assistant/analysisRequest";
export { createLatestAnalysisCoordinator } from "./features/assistant/latestAnalysis";
export { applySafeSuggestionBatch } from "./features/assistant/suggestionDisplay";
export {
  deriveBackendModeAfterSuccessfulCheck,
  deriveBackendModeFromHealth,
  normalizeShallowHealthAfterSuccessfulCheck,
} from "./features/assistant/useBackendHealth";

export default function WritingAssistant(props: WritingAssistantProps = {}) {
  const studio = useWritingStudio(props);
  const {
    text,
    suggestions,
    backend,
    preferences,
    demo,
    queue,
    rewrite,
    actions,
  } = studio;
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileReviewOpen, setMobileReviewOpen] = useState(false);
  const closeReview = useCallback(() => setMobileReviewOpen(false), []);
  const reviewToggleRef = useRef<HTMLButtonElement>(null);
  const notice = preferences.preferencesWarning ?? studio.connectivityBanner;

  function updateApiUrl(update: () => void) {
    queue.cancel("api_configuration_changed");
    rewrite.cancelRewrite();
    update();
  }

  return (
    <main className="app-shell rukh-writing-studio min-h-0 flex h-full w-full flex-col overflow-hidden bg-background text-foreground max-[900px]:h-auto max-[900px]:min-h-[calc(100dvh-64px)] max-[900px]:overflow-visible">
      <WritingToolbar
        documentTitle={props.documentTitle}
        friendlyStatus={studio.friendlyStatus}
        wordCount={studio.wordCount}
        openSettings={() => setSettingsOpen(true)}
        competitionDemoActive={demo.active}
        handleTryOwnText={studio.exitDemo}
        handleCheckWriting={queue.handleCheckWriting}
        isChecking={queue.isChecking}
        hasText={Boolean(text.trim())}
      />
      <div className="sr-only" aria-live="polite">
        {studio.status}
      </div>
      {notice ? (
        <div
          className="runtime-banner gap-3 py-2.5 flex items-center border-b border-warning-border bg-warning-soft px-[clamp(16px,3vw,40px)] text-[12px] text-warning max-[640px]:flex-col max-[640px]:items-start"
          role="status"
        >
          <strong>
            {studio.reviewUnavailable ? "Limited mode" : "Notice"}
          </strong>
          <span>{notice}</span>
          {studio.reviewUnavailable ? (
            <Button
              type="button"
              className="text-button px-2 font-bold inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[11px] text-primary hover:underline max-[640px]:min-h-[44px]"
              onClick={() => void backend.retestBackendDiagnostics()}
            >
              Retry
            </Button>
          ) : null}
        </div>
      ) : null}
      <section
        className="workspace rukh-writing-workspace min-h-0 m-0 max-[900px]:gap-3 max-[900px]:p-3 w-full flex-1 items-stretch gap-[18px] overflow-hidden bg-background px-[22px] pt-[18px] pb-[22px] max-[1200px]:gap-[13px] max-[1200px]:px-[14px] max-[900px]:overflow-visible max-[560px]:p-[9px]"
        aria-label="Bangla writing assistant workspace"
      >
        <section
          className="editor-column rukh-writing-editor-column min-w-0 min-h-0 flex [scrollbar-width:thin] [scrollbar-color:var(--rukh-border-strong)_transparent] flex-col gap-[13px] overflow-auto pr-[2px] pb-[2px] max-[900px]:overflow-visible"
          aria-label="Writing workspace"
        >
          {COMPETITION_DEMO_MODE ? (
            <CompetitionDemoPanel
              selectedFixtureId={demo.selectedFixtureId}
              loadedFixtureId={demo.loadedFixtureId}
              onSelectFixture={demo.selectFixture}
              onLoadExample={studio.loadDemo}
              onRunDemoReview={() => studio.reviewDemo("run")}
              onResetExample={() => studio.reviewDemo("reset")}
              onTryOwnText={studio.exitDemo}
              reviewDurationMs={demo.reviewDurationMs}
            />
          ) : null}
          <WritingPreferencesBar
            preferences={preferences.preferences}
            onGoal={preferences.updateGoal}
            onTone={preferences.updateTone}
            reviewToggleRef={reviewToggleRef}
            mobileReviewOpen={mobileReviewOpen}
            onReview={() => setMobileReviewOpen(true)}
            suggestionCount={suggestions.length}
          />
          <WritingCanvas
            text={text}
            onTextChange={studio.updateText}
            suggestions={suggestions}
            isChecking={queue.isChecking}
            wordCount={studio.wordCount}
            sourceSummary={studio.sourceSummary}
            textareaRef={studio.textareaRef}
            activeId={actions.activeInlineSuggestionId}
            onHighlight={actions.highlight}
            onClose={actions.closeInline}
            onSelectionChange={studio.updateSelection}
            onApply={(suggestion, replacement) =>
              actions.handleApplySuggestion(suggestion, replacement, suggestion)
            }
            onDismiss={actions.handleDismissSuggestion}
            onRewrite={rewrite.handleRewrite}
          />
          {rewrite.rewriteResult ? (
            <RewritePanel
              rewriteResult={rewrite.rewriteResult}
              dismissRewrite={rewrite.dismissRewrite}
              applyRewriteOption={studio.applyRewrite}
            />
          ) : null}
        </section>
        <WritingReview
          suggestions={suggestions}
          activeSuggestionId={actions.selectedSuggestionId}
          open={mobileReviewOpen}
          onClose={closeReview}
          toggleRef={reviewToggleRef}
          onHighlight={actions.highlightFromReview}
          onApply={actions.handleApplySuggestion}
          onDismiss={actions.handleDismissSuggestion}
          onIgnoreForever={actions.handleIgnoreForever}
          onAddToDictionary={actions.handleAddToDictionary}
          onRewrite={rewrite.handleRewrite}
          onApplySafe={actions.handleApplySafeSuggestions}
          onDismissAll={actions.handleDismissAll}
          bulkApplyResult={actions.bulkApplyResult}
          status={studio.status}
          analysisState={queue.analysisState}
          competitionDemoActive={demo.active}
          reviewUnavailable={studio.reviewUnavailable}
          aiUnavailable={studio.aiUnavailable}
          llmStatus={studio.llmStatus}
          onRetry={backend.retestBackendDiagnostics}
          text={text}
          correctedText={studio.correctedText}
          debugMode={preferences.debugMode}
          filterReset={studio.reviewFilterReset}
        />
      </section>
      <SettingsDrawer
        open={settingsOpen}
        close={() => setSettingsOpen(false)}
        preferences={preferences.preferences}
        setPreferences={preferences.setPreferences}
        autoAiReview={queue.autoAiReview}
        setAutoAiReview={queue.setAutoAiReview}
        dictionaryDraft={preferences.dictionaryDraft}
        setDictionaryDraft={preferences.setDictionaryDraft}
        savePreferences={preferences.savePreferencesToBackend}
        diagnostics={
          <WritingDiagnostics
            debugMode={preferences.debugMode}
            setDebugMode={preferences.setDebugMode}
            apiBaseUrlDraft={backend.apiBaseUrlDraft}
            setApiBaseUrlDraft={backend.setApiBaseUrlDraft}
            applyApiBaseUrl={() => updateApiUrl(backend.applyApiBaseUrl)}
            resetApiBaseUrl={() => updateApiUrl(backend.resetApiBaseUrl)}
            diagnostics={studio.diagnostics}
            configurationSource={backend.apiConfiguration.source}
            backendMode={backend.backendMode}
            backendHealthDiagnostic={backend.backendHealthDiagnostic}
            llmStatus={studio.llmStatus}
          />
        }
      />
    </main>
  );
}
