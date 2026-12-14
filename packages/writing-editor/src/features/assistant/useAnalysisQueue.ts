import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import type { AnalyzeMode } from "@shared/schemas/contracts";
import { createEmptyAnalysis } from "../../lib/analysis";
import type { ApiConfigurationState } from "../../lib/api";
import {
  EMPTY_API_CHECK_DIAGNOSTIC,
  runAnalysis,
  type AnalysisRequestState,
  type AnalysisSnapshot,
  type AnalysisUpdates,
  type ApiCheckDiagnostic,
} from "./analysisRequest";
import { createLatestAnalysisCoordinator } from "./latestAnalysis";

const ANALYSIS_DEBOUNCE_MS = 1200;
const AUTO_AI_ANALYSIS_DEBOUNCE_MS = 3000;
const useDocumentEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useAnalysisQueue({
  text,
  latestText,
  documentTitle,
  mode,
  personalDictionary,
  userId,
  configuration,
  demoActive,
  setStatus,
  recordCheckSuccess,
  recordCheckFailure,
  markMisconfigured,
}: Omit<
  AnalysisUpdates,
  "isCurrent" | "setAnalysis" | "setAnalysisState" | "setDiagnostic"
> & {
  text: string;
  latestText: RefObject<string>;
  documentTitle?: string;
  mode: AnalyzeMode;
  personalDictionary?: string[];
  userId: string;
  configuration: ApiConfigurationState;
  demoActive: boolean;
}) {
  const [analysis, setAnalysis] = useState(() =>
    createEmptyAnalysis(text, mode),
  );
  const [autoAiReview, setAutoAiReview] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [analysisState, setAnalysisState] =
    useState<AnalysisRequestState>("idle");
  const [apiCheckDiagnostic, setApiCheckDiagnostic] =
    useState<ApiCheckDiagnostic>(EMPTY_API_CHECK_DIAGNOSTIC);
  const sequence = useRef(0);
  const timer = useRef<number | null>(null);
  const [queue] = useState(() =>
    createLatestAnalysisCoordinator<AnalysisSnapshot>(
      async (snapshot, signal) => {
        const isLatest = () => sequence.current === snapshot.requestId;
        const isCurrent = () =>
          isLatest() && latestText.current === snapshot.text && !signal.aborted;
        const startedAt = performance.now();
        const setDiagnostic = (patch: Partial<ApiCheckDiagnostic>) => {
          if (!isLatest()) return;
          setApiCheckDiagnostic((current) => ({
            ...current,
            requestId: snapshot.requestId,
            durationMs: Math.round(performance.now() - startedAt),
            ...patch,
          }));
        };
        if (!isCurrent()) return;
        setAnalysisState("checking");
        setApiCheckDiagnostic({
          ...EMPTY_API_CHECK_DIAGNOSTIC,
          requestId: snapshot.requestId,
        });
        try {
          await runAnalysis(snapshot, signal, {
            isCurrent,
            setAnalysis,
            setStatus,
            setAnalysisState,
            setDiagnostic,
            recordCheckSuccess,
            recordCheckFailure,
            markMisconfigured,
          });
        } finally {
          if (isLatest()) setIsChecking(false);
        }
      },
    ),
  );

  const clearTimer = useCallback(() => {
    if (timer.current === null) return;
    window.clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const invalidate = useCallback(() => {
    sequence.current += 1;
    queue.cancel();
    clearTimer();
  }, [clearTimer, queue]);

  const cancel = useCallback(
    (reason?: string) => {
      invalidate();
      setIsChecking(false);
      setAnalysisState("idle");
      if (reason)
        setApiCheckDiagnostic({
          ...EMPTY_API_CHECK_DIAGNOSTIC,
          discardReason: reason,
        });
    },
    [invalidate],
  );

  const enqueueAnalysis = useCallback(
    (nextText: string, includeLLM: boolean) => {
      const snapshot: AnalysisSnapshot = {
        requestId: ++sequence.current,
        text: nextText,
        mode,
        personalDictionary: [...(personalDictionary ?? [])],
        userId,
        includeLLM,
        // Manual Deep AI Review uses direct requests. In-memory async job polling is unsafe on Render.
        asyncLLM: false,
        configuration,
      };
      setIsChecking(includeLLM);
      setAnalysisState(queue.active ? "queued" : "checking");
      queue.enqueue(snapshot);
    },
    [configuration, mode, personalDictionary, queue, userId],
  );

  useDocumentEffect(() => {
    if (demoActive) {
      cancel("active_demo");
      return invalidate;
    }
    cancel();
    const nextText = text;
    const includeLLM = autoAiReview;
    timer.current = window.setTimeout(
      () => {
        timer.current = null;
        enqueueAnalysis(nextText, includeLLM);
      },
      includeLLM ? AUTO_AI_ANALYSIS_DEBOUNCE_MS : ANALYSIS_DEBOUNCE_MS,
    );
    return invalidate;
  }, [
    autoAiReview,
    cancel,
    demoActive,
    documentTitle,
    enqueueAnalysis,
    invalidate,
    text,
  ]);

  function handleCheckWriting() {
    if (isChecking) return;
    clearTimer();
    setStatus("Reviewing with AI");
    enqueueAnalysis(text, true);
  }

  return {
    analysis,
    setAnalysis,
    autoAiReview,
    setAutoAiReview,
    analysisState,
    setAnalysisState,
    apiCheckDiagnostic,
    isChecking,
    handleCheckWriting,
    cancel,
  };
}
