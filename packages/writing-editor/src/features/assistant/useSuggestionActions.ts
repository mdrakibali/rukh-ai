import {
  useState,
  type Dispatch,
  type MutableRefObject,
  type RefObject,
  type SetStateAction,
} from "react";
import type {
  AnalyzeResponse,
  Suggestion,
  SuggestionAlternative,
} from "@shared/schemas/contracts";
import type { ShuddhoPreferences } from "../../lib/preferences";
import { getReplacementOptions } from "../../lib/suggestionAdapter";
import {
  applySuggestionBatchTransaction,
  applySuggestionTransaction,
} from "../../lib/suggestionTransaction";
import { upsertUnique } from "./useEditorPreferences";
import { sendFeedbackIfOnline } from "./writingFeedback";

export function useSuggestionActions({
  text,
  latestText,
  suggestions,
  userId,
  textareaRef,
  setText,
  setAnalysis,
  setPreferences,
  setStatus,
}: {
  text: string;
  latestText: MutableRefObject<string>;
  suggestions: Suggestion[];
  userId: string;
  textareaRef: RefObject<HTMLTextAreaElement>;
  setText: (text: string) => void;
  setAnalysis: Dispatch<SetStateAction<AnalyzeResponse>>;
  setPreferences: Dispatch<SetStateAction<ShuddhoPreferences>>;
  setStatus: (message: string) => void;
}) {
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<
    string | null
  >(null);
  const [activeInlineSuggestionId, setActiveInlineSuggestionId] = useState<
    string | null
  >(null);
  const [bulkApplyResult, setBulkApplyResult] = useState<string | null>(null);

  function highlight(suggestionId: string) {
    setActiveInlineSuggestionId(suggestionId);
    setSelectedSuggestionId(suggestionId);
  }

  function resetReview() {
    setSelectedSuggestionId(null);
    setActiveInlineSuggestionId(null);
    setBulkApplyResult(null);
  }

  function handleApplySuggestion(
    candidate: Suggestion | SuggestionAlternative,
    replacement: string,
    suggestion: Suggestion,
  ) {
    const transaction = applySuggestionTransaction(
      latestText.current,
      suggestion,
      replacement,
      suggestions,
    );
    if (!transaction.ok) {
      setStatus(transaction.message);
      setAnalysis((current) => ({ ...current, suggestions: [] }));
      setSelectedSuggestionId(null);
      setActiveInlineSuggestionId(null);
      requestAnimationFrame(() => textareaRef.current?.focus());
      return;
    }
    setText(transaction.text);
    setAnalysis((current) => ({
      ...current,
      suggestions: transaction.suggestions,
    }));
    setSelectedSuggestionId(null);
    setActiveInlineSuggestionId(null);
    requestAnimationFrame(() => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.focus();
        textarea.setSelectionRange(transaction.caret, transaction.caret);
      }
    });
    setStatus("Suggestion applied");
    void sendFeedbackIfOnline({
      suggestion_id: candidate.id,
      action: "accepted",
      text: transaction.text,
      replacement,
      feedback_key: candidate.feedback_key,
      rule_id: candidate.rule_id,
      subtype: candidate.subtype,
      source: candidate.source,
      original_text: suggestion.original_text,
      user_id: userId,
    });
  }

  function handleDismissSuggestion(suggestion: Suggestion) {
    dropSuggestion(suggestion.id);
    setStatus("Suggestion dismissed");
    void sendFeedbackIfOnline({
      suggestion_id: suggestion.id,
      action: "dismissed",
      text,
      feedback_key: suggestion.feedback_key,
      rule_id: suggestion.rule_id,
      subtype: suggestion.subtype,
      source: suggestion.source,
      original_text: suggestion.original_text,
      user_id: userId,
    });
  }

  function handleIgnoreForever(suggestion: Suggestion) {
    setPreferences((current) => ({
      ...current,
      suppressed_rule_keys: upsertUnique(
        current.suppressed_rule_keys ?? [],
        `${suggestion.rule_id}:${suggestion.subtype}`,
      ),
    }));
    dropSuggestion(suggestion.id);
    setStatus("Suggestion ignored forever");
    void sendFeedbackIfOnline({
      suggestion_id: suggestion.id,
      action: "ignore_forever",
      text,
      replacement: getReplacementOptions(suggestion)[0] ?? null,
      feedback_key: suggestion.feedback_key,
      rule_id: suggestion.rule_id,
      subtype: suggestion.subtype,
      source: suggestion.source,
      original_text: suggestion.original_text,
      suppression_key: suggestion.suppression_key,
      user_id: userId,
    });
  }

  function handleAddToDictionary(suggestion: Suggestion) {
    const entry = suggestion.original_text.trim();
    if (!entry) {
      return;
    }
    setPreferences((current) => ({
      ...current,
      personal_dictionary: upsertUnique(
        current.personal_dictionary ?? [],
        entry,
      ),
    }));
    dropSuggestion(suggestion.id);
    setStatus("Added to personal dictionary");
    void sendFeedbackIfOnline({
      suggestion_id: suggestion.id,
      action: "add_to_personal_dictionary",
      text,
      replacement: getReplacementOptions(suggestion)[0] ?? null,
      feedback_key: suggestion.feedback_key,
      rule_id: suggestion.rule_id,
      subtype: suggestion.subtype,
      source: suggestion.source,
      original_text: suggestion.original_text,
      user_dictionary_entry: entry,
      user_id: userId,
    });
  }

  function handleApplySafeSuggestions() {
    const result = applySuggestionBatchTransaction(
      latestText.current,
      suggestions,
    );
    if (result.applied === 0 && result.skipped === 0) {
      setStatus("No safe suggestions available to apply");
      setBulkApplyResult("No safe suggestions available.");
      return;
    }
    setText(result.text);
    setAnalysis((current) => ({ ...current, suggestions: result.suggestions }));
    setSelectedSuggestionId(null);
    setActiveInlineSuggestionId(null);
    const message = `${result.applied} applied, ${result.skipped} skipped`;
    setBulkApplyResult(message);
    setStatus(message);
  }

  function handleDismissAll() {
    if (!suggestions.length) {
      setStatus("No suggestions to dismiss");
      return;
    }
    setAnalysis((current) => ({ ...current, suggestions: [] }));
    setSelectedSuggestionId(null);
    setActiveInlineSuggestionId(null);
    setStatus("All suggestions dismissed");
  }

  function dropSuggestion(suggestionId: string) {
    setAnalysis((current) => ({
      ...current,
      suggestions: (Array.isArray(current.suggestions)
        ? current.suggestions
        : []
      ).filter((item) => item.id !== suggestionId),
    }));
    setSelectedSuggestionId((current) =>
      current === suggestionId ? null : current,
    );
    setActiveInlineSuggestionId((current) =>
      current === suggestionId ? null : current,
    );
  }

  return {
    selectedSuggestionId,
    activeInlineSuggestionId,
    bulkApplyResult,
    resetReview,
    highlight,
    closeInline: () => setActiveInlineSuggestionId(null),
    highlightFromReview: setActiveInlineSuggestionId,
    handleApplySuggestion,
    handleDismissSuggestion,
    handleIgnoreForever,
    handleAddToDictionary,
    handleApplySafeSuggestions,
    handleDismissAll,
  };
}
