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
import { useWritingStudio, type WritingAssistantProps } from "./features/assistant/useWritingStudio";

export { describeAnalyzeTextError } from "./features/assistant/analysisRequest";
export { createLatestAnalysisCoordinator } from "./features/assistant/latestAnalysis";
export { applySafeSuggestionBatch } from "./features/assistant/suggestionDisplay";
export {
  deriveBackendModeAfterSuccessfulCheck, deriveBackendModeFromHealth, normalizeShallowHealthAfterSuccessfulCheck,
} from "./features/assistant/useBackendHealth";

export default function WritingAssistant(props: WritingAssistantProps = {}) {
  const studio = useWritingStudio(props);
  const { text, suggestions, backend, preferences, demo, queue, rewrite, actions } = studio;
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
    <main className="app-shell rukh-writing-studio">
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
      <div className="sr-only" aria-live="polite">{studio.status}</div>
      {notice ? (
        <div className="runtime-banner" role="status">
          <strong>{studio.reviewUnavailable ? "Limited mode" : "Notice"}</strong>
          <span>{notice}</span>
          {studio.reviewUnavailable ? (
            <button type="button" className="text-button" onClick={() => void backend.retestBackendDiagnostics()}>
              Retry
            </button>
          ) : null}
        </div>
      ) : null}
      <section className="workspace rukh-writing-workspace" aria-label="Bangla writing assistant workspace">
        <section className="editor-column rukh-writing-editor-column" aria-label="Writing workspace">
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
            onApply={(suggestion, replacement) => actions.handleApplySuggestion(suggestion, replacement, suggestion)}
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
