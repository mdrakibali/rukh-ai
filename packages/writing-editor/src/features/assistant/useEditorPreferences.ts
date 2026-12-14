import { useEffect, useState } from "react";
import { getUserPreferences, saveUserPreferences } from "../../lib/api";
import {
  createDefaultPreferences,
  normalizePreferences,
  type ShuddhoPreferences,
} from "../../lib/preferences";
import type { AnalyzeMode } from "@shared/schemas/contracts";

const USER_PROFILE_ID_STORAGE_KEY = "shuddho-user-id";
const DEBUG_MODE_STORAGE_KEY = "shuddho-web-editor-debug";

export function useEditorPreferences(
  apiBaseUrl: string,
  backendAllowed: boolean,
  backendConnected: boolean,
  setStatus: (status: string) => void,
) {
  const [userId] = useState(loadOrCreateLocalUserId);
  const [preferences, setPreferences] = useState(() =>
    createDefaultPreferences(userId),
  );
  const [mode, setMode] = useState<AnalyzeMode>("standard");
  const [preferencesWarning, setPreferencesWarning] = useState<string | null>(
    null,
  );
  const [dictionaryDraft, setDictionaryDraft] = useState("");
  const [debugMode, setDebugMode] = useState(
    () =>
      typeof window !== "undefined" &&
      window.localStorage.getItem(DEBUG_MODE_STORAGE_KEY) === "1",
  );

  useEffect(() => {
    window.localStorage.setItem(USER_PROFILE_ID_STORAGE_KEY, userId);
  }, [userId]);

  useEffect(() => {
    window.localStorage.setItem(DEBUG_MODE_STORAGE_KEY, debugMode ? "1" : "0");
  }, [debugMode]);

  useEffect(() => {
    let current = true;
    async function loadPreferences() {
      if (!backendAllowed) {
        setPreferences((saved) => ({ ...saved, user_id: userId }));
        return;
      }
      try {
        const remote = await getUserPreferences(userId);
        if (!current) return;
        const remotePreferences = normalizePreferences({
          ...remote,
          user_id: userId,
        });
        setPreferences(remotePreferences);
        setPreferencesWarning(null);
        setMode(modeFromWritingGoal(remotePreferences.writing_goal));
      } catch {
        if (!current) return;
        setPreferences((saved) =>
          normalizePreferences({ ...saved, user_id: userId }),
        );
        setPreferencesWarning(
          "Backend preferences could not be loaded. Using defaults.",
        );
      }
    }

    void loadPreferences();
    return () => {
      current = false;
    };
  }, [userId, apiBaseUrl, backendAllowed]);

  function updateGoal(goal: ShuddhoPreferences["writing_goal"]) {
    setPreferences((current) => ({ ...current, writing_goal: goal }));
    setMode(modeFromWritingGoal(goal));
  }

  function updateTone(goal: ShuddhoPreferences["tone_goal"]) {
    setPreferences((current) => ({ ...current, tone_goal: goal }));
  }

  async function savePreferencesToBackend() {
    if (!backendConnected) {
      setStatus("Preferences saved locally for this session");
      return;
    }

    try {
      const saved = await saveUserPreferences(userId, preferences);
      setPreferences(normalizePreferences(saved));
      setStatus("Preferences saved");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not save preferences",
      );
    }
  }

  return {
    userId,
    preferences,
    setPreferences,
    mode,
    preferencesWarning,
    dictionaryDraft,
    setDictionaryDraft,
    debugMode,
    setDebugMode,
    updateGoal,
    updateTone,
    savePreferencesToBackend,
  };
}

function loadOrCreateLocalUserId(): string {
  if (typeof window === "undefined") return "anonymous-web-editor";
  const existing = window.localStorage.getItem(USER_PROFILE_ID_STORAGE_KEY);
  if (existing) return existing;
  const created =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `anon-${Date.now().toString(36)}`;
  window.localStorage.setItem(USER_PROFILE_ID_STORAGE_KEY, created);
  return created;
}

function modeFromWritingGoal(
  goal: ShuddhoPreferences["writing_goal"],
): AnalyzeMode {
  return goal === "formal" || goal === "academic" || goal === "business"
    ? "formal"
    : "standard";
}

export function upsertUnique(
  items: string[] | null | undefined,
  value: string,
): string[] {
  const normalized = value.trim().replace(/\s+/g, " ");
  const safeItems = Array.isArray(items) ? items : [];
  if (!normalized || safeItems.includes(normalized)) return safeItems;
  return [...safeItems, normalized];
}
