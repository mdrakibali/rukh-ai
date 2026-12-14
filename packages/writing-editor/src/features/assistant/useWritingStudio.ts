import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { HealthDeepResponse } from "@shared/schemas/contracts";
import sampleFixtures from "@shared/fixtures/bangla_samples.json";
import {
  createEmptyAnalysis,
  normalizeAnalyzeResponse,
} from "../../lib/analysis";
import type { CompetitionDemoFixture } from "../../lib/competitionDemo";
import { describeRuntimeState } from "../../lib/runtimeStatus";
import { isAiUnavailableStatus } from "../../lib/llmStatus";
import { getFriendlyRuntimeStatus } from "./reviewStatus";
import { describeSuggestionSources } from "./suggestionDisplay";
import {
  BACKEND_UNAVAILABLE_MESSAGE,
  backendTransportForRuntime,
  isBackendConnected,
  useBackendHealth,
} from "./useBackendHealth";
import { useAnalysisQueue } from "./useAnalysisQueue";
import {
  COMPETITION_DEMO_MODE,
  useCompetitionDemo,
} from "./useCompetitionDemo";
import { useEditorPreferences } from "./useEditorPreferences";
import { useRewrite } from "./useRewrite";
import { useSuggestionActions } from "./useSuggestionActions";

const INITIAL_TEXT =
  sampleFixtures[0]?.text ?? "আমি বাংলা লিখি।। বাংলা ভাষা খুব সুন্দর !!";
const useDocumentEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface WritingAssistantProps {
  initialText?: string;
  onTextChange?: (text: string) => void;
  documentTitle?: string;
}

export function useWritingStudio({
  initialText,
  documentTitle,
  onTextChange,
}: WritingAssistantProps) {
  const [text, setText] = useState(initialText ?? INITIAL_TEXT);
  const latestText = useRef(text);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("Ready");
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const previousDocument = useRef({ initialText, documentTitle, userId: "" });

  const backend = useBackendHealth(setStatus);
  const { backendMode, backendHealth, apiConfiguration } = backend;
  const backendConnected = isBackendConnected(backendMode);
  const preferences = useEditorPreferences(
    apiConfiguration.apiBaseUrl,
    apiConfiguration.backendAllowed,
    backendConnected,
    setStatus,
  );
  const { userId, preferences: userPreferences, mode } = preferences;
  const demo = useCompetitionDemo(setStatus);
  const queue = useAnalysisQueue({
    text,
    latestText,
    documentTitle,
    mode,
    personalDictionary: userPreferences.personal_dictionary,
    userId,
    configuration: apiConfiguration,
    demoActive: demo.active,
    setStatus,
    recordCheckSuccess: backend.recordCheckSuccess,
    recordCheckFailure: backend.recordCheckFailure,
    markMisconfigured: backend.markMisconfigured,
  });
  const rewrite = useRewrite({
    latestText,
    documentTitle,
    userId,
    selection,
    preferences: userPreferences,
    backendConnected,
    apiBaseUrl: apiConfiguration.apiBaseUrl,
    setStatus,
  });

  function updateText(value: string) {
    if (value === latestText.current) return;
    latestText.current = value;
    queue.cancel();
    rewrite.cancelRewrite();
    setText(value);
  }

  const { cancel: cancelAnalysis, setAnalysis } = queue;
  const { cancelRewrite } = rewrite;
  useDocumentEffect(() => {
    const previous = previousDocument.current;
    previousDocument.current = { initialText, documentTitle, userId };
    const initialTextChanged = previous.initialText !== initialText;
    const identityChanged =
      previous.documentTitle !== documentTitle ||
      Boolean(previous.userId && previous.userId !== userId);
    if (!initialTextChanged && !identityChanged) return;
    const nextText =
      initialTextChanged && initialText !== undefined
        ? initialText
        : latestText.current;
    if (latestText.current !== nextText) {
      // A new text render will schedule its own analysis. Title-only changes
      // already refresh the queue and keep its freshly scheduled timer.
      latestText.current = nextText;
      cancelAnalysis("document_changed");
      cancelRewrite();
      setText(nextText);
    }
    setAnalysis(createEmptyAnalysis(nextText, mode));
  }, [
    initialText,
    documentTitle,
    userId,
    mode,
    cancelAnalysis,
    cancelRewrite,
    setAnalysis,
  ]);

  useEffect(() => {
    if (latestText.current === text) onTextChange?.(text);
  }, [onTextChange, text]);

  const normalizedAnalysis = useMemo(
    () => normalizeAnalyzeResponse(queue.analysis, text, mode),
    [queue.analysis, mode, text],
  );
  const suggestions = normalizedAnalysis.suggestions;
  const actions = useSuggestionActions({
    text,
    latestText,
    suggestions,
    userId,
    textareaRef,
    setText: updateText,
    setAnalysis: queue.setAnalysis,
    setPreferences: preferences.setPreferences,
    setStatus,
  });

  const runtimeDescriptor = useMemo(
    () =>
      describeRuntimeState({
        analysis: normalizedAnalysis,
        transport: backendTransportForRuntime(backendMode),
        health:
          backendHealth?.ok === true || backendHealth?.status === "ok"
            ? (backendHealth as HealthDeepResponse)
            : null,
        hardWarning: apiConfiguration.hardWarning,
      }),
    [
      normalizedAnalysis,
      apiConfiguration.hardWarning,
      backendHealth,
      backendMode,
    ],
  );
  const sourceSummary = useMemo(
    () => describeSuggestionSources(suggestions, normalizedAnalysis),
    [suggestions, normalizedAnalysis],
  );
  const wordCount = useMemo(
    () => (text.trim() ? text.trim().split(/\s+/u).length : 0),
    [text],
  );
  const friendlyStatus = demo.active
    ? { label: "Offline demo ready", tone: "ok" as const }
    : getFriendlyRuntimeStatus({
        backendMode,
        isChecking: queue.isChecking,
        suggestionCount: suggestions.length,
        runtimeDescriptorLabel: runtimeDescriptor.label,
        llmStatus: normalizedAnalysis.llm_status ?? null,
        sourceSummary,
      });
  const connectivityBanner = demo.active
    ? null
    : (apiConfiguration.hardWarning ??
      (backendMode === "unavailable" ? BACKEND_UNAVAILABLE_MESSAGE : null));
  const reviewUnavailable =
    !demo.active &&
    (backendMode === "unavailable" || backendMode === "misconfigured");
  const aiUnavailable = isAiUnavailableStatus(
    normalizedAnalysis.llm_status,
    normalizedAnalysis.llm_requested,
  );
  const [reviewFilterReset, resetReviewFilter] = useState(0);

  function loadDemo(fixture: CompetitionDemoFixture) {
    if (!COMPETITION_DEMO_MODE) return;
    updateText(fixture.incorrectText);
    cancelAnalysis("competition_demo_started");
    actions.resetReview();
    const response = demo.reviewFixture(fixture);
    queue.setAnalysis(response);
    queue.setAnalysisState(response.suggestions.length ? "success" : "empty");
    resetReviewFilter((value) => value + 1);
    setStatus(`${response.suggestions.length} local demo suggestions ready.`);
  }

  function reviewDemo(action: "run" | "reset") {
    const fixture = demo.getSelectedFixture(action);
    if (fixture) loadDemo(fixture);
  }

  function exitDemo() {
    cancelAnalysis("competition_demo_exit");
    actions.resetReview();
    demo.selectFixture(null);
    queue.setAnalysis(createEmptyAnalysis(text, mode));
    setStatus("Try your own text. Normal production checks remain available.");
  }

  function applyRewrite(optionText: string) {
    const nextText = rewrite.applyRewriteOption(optionText);
    if (nextText !== null) updateText(nextText);
  }

  function updateSelection(start: number, end: number) {
    setSelection((current) =>
      current.start === start && current.end === end ? current : { start, end },
    );
  }

  const llmStatus = normalizedAnalysis.llm_status;
  return {
    text,
    updateText,
    textareaRef,
    updateSelection,
    status,
    backend,
    preferences,
    demo,
    queue,
    rewrite,
    actions,
    suggestions,
    wordCount,
    sourceSummary,
    friendlyStatus,
    connectivityBanner,
    reviewUnavailable,
    aiUnavailable,
    reviewFilterReset,
    applyRewrite,
    loadDemo,
    reviewDemo,
    exitDemo,
    llmStatus,
    correctedText: normalizedAnalysis.corrected_text,
    diagnostics: {
      apiBaseUrl: apiConfiguration.apiBaseUrl,
      backendMode,
      backendHealthDiagnostic: backend.backendHealthDiagnostic,
      llmDebugDiagnostic: backend.llmDebugDiagnostic,
      lastAnalysisResult: {
        suggestionCount: suggestions.length,
        localSuggestionCount: normalizedAnalysis.local_suggestion_count ?? 0,
        aiSuggestionCount: normalizedAnalysis.ai_suggestion_count ?? 0,
        llmStatus: llmStatus ?? "not_requested",
        warnings: normalizedAnalysis.runtime_warnings ?? [],
        timings:
          (normalizedAnalysis.llm as Record<string, unknown> | null | undefined)
            ?.timings ??
          normalizedAnalysis.diagnostics ??
          {},
      },
      apiCheckDiagnostic: queue.apiCheckDiagnostic,
      analysisState: queue.analysisState,
      llmDebug: backend.llmDebug,
      runtimeDescriptor: runtimeDescriptor.diagnostics,
    },
  };
}
