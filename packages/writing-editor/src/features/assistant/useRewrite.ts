import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import type {
  RewriteIntent,
  RewriteResponse,
  Suggestion,
} from "@shared/schemas/contracts";
import { rewriteText } from "../../lib/api";
import type { ShuddhoPreferences } from "../../lib/preferences";
import { BACKEND_UNAVAILABLE_MESSAGE } from "./useBackendHealth";
import { sendFeedbackIfOnline } from "./writingFeedback";

interface RewriteSnapshot {
  text: string;
  documentTitle?: string;
  userId: string;
  selectionStart: number | null;
  selectionEnd: number | null;
}

interface RewriteResult {
  snapshot: RewriteSnapshot;
  response: RewriteResponse;
}

const useDocumentEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function useRewrite({
  latestText,
  documentTitle,
  userId,
  selection,
  preferences,
  backendConnected,
  apiBaseUrl,
  setStatus,
}: {
  latestText: RefObject<string>;
  documentTitle?: string;
  userId: string;
  selection: { start: number; end: number };
  preferences: ShuddhoPreferences;
  backendConnected: boolean;
  apiBaseUrl: string;
  setStatus: (status: string) => void;
}) {
  const [result, setResult] = useState<RewriteResult | null>(null);
  const request = useRef<AbortController | null>(null);

  const invalidate = useCallback(() => {
    request.current?.abort();
    request.current = null;
  }, []);

  const cancelRewrite = useCallback(() => {
    invalidate();
    setResult(null);
  }, [invalidate]);

  useDocumentEffect(() => {
    cancelRewrite();
    return invalidate;
  }, [
    apiBaseUrl,
    cancelRewrite,
    documentTitle,
    invalidate,
    preferences.enable_rewrites,
    preferences.tone_goal,
    preferences.writing_goal,
    userId,
  ]);

  function isSameDocument(snapshot: RewriteSnapshot) {
    return (
      snapshot.text === latestText.current &&
      snapshot.documentTitle === documentTitle &&
      snapshot.userId === userId
    );
  }

  async function handleRewrite(intent: RewriteIntent, suggestion?: Suggestion) {
    if (!preferences.enable_rewrites) {
      setStatus("Rewrites are disabled in preferences");
      return;
    }
    if (!backendConnected) {
      setStatus(BACKEND_UNAVAILABLE_MESSAGE);
      return;
    }
    const text = latestText.current;
    if (text === null) return;

    const surfaceRange = suggestion
      ? { start: suggestion.span_start, end: suggestion.span_end }
      : selection;
    const { start, end } = surfaceRange;
    if (suggestion && text.slice(start, end) !== suggestion.original_text) {
      setStatus("This suggestion is outdated; the review has been refreshed.");
      return;
    }

    // The textarea uses UTF-16 offsets. The rewrite endpoint indexes Python code points.
    const selectionStart =
      end > start ? [...text.slice(0, start)].length : null;
    const selectionEnd = end > start ? [...text.slice(0, end)].length : null;
    const snapshot = {
      text,
      documentTitle,
      userId,
      selectionStart,
      selectionEnd,
    };
    cancelRewrite();
    const controller = new AbortController();
    request.current = controller;
    const isCurrent = () =>
      request.current === controller &&
      !controller.signal.aborted &&
      isSameDocument(snapshot);
    try {
      const response = await rewriteText(
        {
          text,
          selection_start: selectionStart,
          selection_end: selectionEnd,
          intent,
          user_id: userId,
          writing_goal: preferences.writing_goal,
          tone_goal: preferences.tone_goal,
        },
        { signal: controller.signal },
      );
      if (!isCurrent()) return;
      if (
        (response.selection_start ?? null) !== snapshot.selectionStart ||
        (response.selection_end ?? null) !== snapshot.selectionEnd
      ) {
        setStatus("This rewrite is outdated; request new rewrite options.");
        return;
      }
      const options = Array.isArray(response.options) ? response.options : [];
      const warnings = Array.isArray(response.warnings)
        ? response.warnings
        : [];
      setResult({ snapshot, response: { ...response, options, warnings } });
      setStatus(options.length ? "Rewrite options ready" : warnings.join(" "));
    } catch (error) {
      if (isCurrent())
        setStatus(error instanceof Error ? error.message : "Rewrite failed");
    } finally {
      if (request.current === controller) request.current = null;
    }
  }

  function applyRewriteOption(optionText: string): string | null {
    if (!result || !isSameDocument(result.snapshot)) return null;
    const { text } = result.snapshot;
    const { response } = result;
    const { selection_start: start, selection_end: end } = response;
    const points = [...text];
    const wholeDocument = start == null && end == null;
    const validRange =
      start != null &&
      end != null &&
      Number.isInteger(start) &&
      Number.isInteger(end) &&
      start >= 0 &&
      end > start &&
      end <= points.length &&
      points.slice(start, end).join("") === response.original_text;
    if (wholeDocument ? response.original_text !== text : !validRange) {
      cancelRewrite();
      setStatus("This rewrite is outdated; request new rewrite options.");
      return null;
    }
    const nextText = wholeDocument
      ? optionText
      : `${points.slice(0, start ?? 0).join("")}${optionText}${points.slice(end ?? points.length).join("")}`;
    cancelRewrite();
    setStatus("Rewrite applied");
    void sendFeedbackIfOnline({
      suggestion_id: `rewrite:${response.intent}`,
      action: "rewrite_accepted",
      text,
      replacement: optionText,
      original_text: response.original_text,
      user_id: userId,
    });
    return nextText;
  }

  function dismissRewrite() {
    if (result && isSameDocument(result.snapshot)) {
      void sendFeedbackIfOnline({
        suggestion_id: `rewrite:${result.response.intent}`,
        action: "rewrite_dismissed",
        text: result.snapshot.text,
        original_text: result.response.original_text,
        user_id: userId,
      });
    }
    cancelRewrite();
  }

  return {
    rewriteResult:
      result && isSameDocument(result.snapshot) ? result.response : null,
    handleRewrite,
    applyRewriteOption,
    dismissRewrite,
    cancelRewrite,
  };
}
