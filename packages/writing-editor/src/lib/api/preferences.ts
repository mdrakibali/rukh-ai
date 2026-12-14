import { fetchWithTimeout } from "@rukh/http";
import {
  DEFAULT_PREFERENCES,
  normalizePreferences,
  type ShuddhoPreferences,
} from "../preferences";
import { getApiBaseUrl, getApiConfiguration } from "./configuration";
import { safeJson } from "./transport";

export async function fetchPreferences(
  userId = DEFAULT_PREFERENCES.user_id,
): Promise<ShuddhoPreferences> {
  const defaults = normalizePreferences({ user_id: userId });
  try {
    if (!getApiConfiguration().backendAllowed) {
      return defaults;
    }

    const response = await fetchWithTimeout(
      `${getApiBaseUrl()}/api/preferences?user_id=${encodeURIComponent(userId)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      console.warn(
        `Preferences request failed with ${response.status}. Using defaults.`,
      );
      return defaults;
    }

    const data = await safeJson(response);
    return normalizePreferences({
      ...(data as Partial<ShuddhoPreferences> | null | undefined),
      user_id: userId,
    });
  } catch (error) {
    console.warn("Preferences request failed. Using defaults.", error);
    return defaults;
  }
}

export async function savePreferences(
  preferences: ShuddhoPreferences,
): Promise<ShuddhoPreferences> {
  const normalized = normalizePreferences(preferences);

  try {
    if (!getApiConfiguration().backendAllowed) {
      return normalized;
    }

    const response = await fetchWithTimeout(
      `${getApiBaseUrl()}/api/preferences?user_id=${encodeURIComponent(normalized.user_id)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(normalized),
      },
    );

    if (!response.ok) {
      throw new Error(`Save preferences failed with HTTP ${response.status}.`);
    }

    const data = await safeJson(response);
    if (data === null)
      throw new Error("Save preferences returned invalid JSON.");
    return normalizePreferences(
      data as Partial<ShuddhoPreferences> | null | undefined,
    );
  } catch (error) {
    console.warn("Save preferences failed.", error);
    throw error;
  }
}

export function getUserPreferences(
  userId: string,
): Promise<ShuddhoPreferences> {
  return fetchPreferences(userId);
}

export function saveUserPreferences(
  userId: string,
  payload: ShuddhoPreferences,
): Promise<ShuddhoPreferences> {
  return savePreferences({ ...payload, user_id: userId });
}
