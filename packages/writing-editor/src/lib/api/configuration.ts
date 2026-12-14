const DEFAULT_LOCAL_API_BASE_URL = "http://127.0.0.1:4000";
// Vercel rewrites this same-origin prefix to the Render API.  Keeping a
// production-safe default means a missing build-time VITE_API_BASE_URL no
// longer disables the editor, and browser CORS policy is avoided entirely.
const DEFAULT_PRODUCTION_API_BASE_URL = "/backend";
const API_BASE_URL_STORAGE_KEY = "shuddho-api-base-url";

export interface ApiConfigurationState {
  apiBaseUrl: string;
  source: "default_local" | "same_origin_proxy" | "environment" | "override";
  apiBaseUrlSource:
    "default_local" | "same_origin_proxy" | "environment" | "override";
  envApiBaseUrlPresent: boolean;
  localStorageOverridePresent: boolean;
  localStorageOverrideIgnored: boolean;
  isLocalBrowserOrigin: boolean;
  isProductionBuild: boolean;
  targetsLocalhost: boolean;
  hardWarning: string | null;
  backendAllowed: boolean;
  localFallbackEnabled: boolean;
}

let apiConfiguration = resolveApiConfiguration();

export function deriveApiConfiguration(args: {
  configuredBaseUrl?: string | null;
  storedBaseUrl?: string | null;
  browserHostname?: string | null;
  enableLocalFallback?: boolean | null;
  isProductionBuild?: boolean | null;
  allowLocalStorageOverride?: boolean | null;
}): ApiConfigurationState {
  const {
    configuredBaseUrl,
    storedBaseUrl,
    browserHostname,
    enableLocalFallback,
    isProductionBuild,
  } = args;
  const isLocalOrigin = isLocalBrowserOrigin(browserHostname);
  const isProd = Boolean(isProductionBuild);
  const configuredValue = configuredBaseUrl?.trim() || null;
  const storedValue = storedBaseUrl?.trim() || null;
  const normalizedStoredValue = storedValue
    ? normalizeApiBaseUrl(storedValue)
    : null;
  const envApiBaseUrlPresent = Boolean(configuredValue);
  const localStorageOverridePresent = Boolean(storedValue);
  // Production deployments must always use the configured backend URL.
  // A stale localStorage override from a previous debug session can otherwise
  // pin the Vercel app to an old backend and make /api/check look unavailable.
  const storedValueCanOverride = Boolean(
    normalizedStoredValue &&
    !isProd &&
    !(isLocalApiBaseUrl(normalizedStoredValue) && !isLocalOrigin),
  );
  const localStorageOverrideIgnored = Boolean(
    storedValue && !storedValueCanOverride && (isProd || configuredValue),
  );
  const rawBaseUrl = storedValueCanOverride
    ? storedValue!
    : (configuredValue ??
      (isProd ? DEFAULT_PRODUCTION_API_BASE_URL : DEFAULT_LOCAL_API_BASE_URL));
  const source = storedValueCanOverride
    ? "override"
    : configuredValue
      ? "environment"
      : isProd
        ? "same_origin_proxy"
        : "default_local";
  const apiBaseUrl = normalizeApiBaseUrl(rawBaseUrl);
  const targetsLocalhost = isLocalApiBaseUrl(apiBaseUrl);
  const localFallbackEnabled = Boolean(enableLocalFallback);
  const hardWarning =
    !isLocalOrigin && targetsLocalhost
      ? "This deployed editor is still pointing to localhost. Use a public HTTPS backend URL."
      : null;

  return {
    apiBaseUrl,
    source,
    apiBaseUrlSource: source,
    envApiBaseUrlPresent,
    localStorageOverridePresent,
    localStorageOverrideIgnored,
    isLocalBrowserOrigin: isLocalOrigin,
    isProductionBuild: isProd,
    targetsLocalhost,
    hardWarning,
    backendAllowed: hardWarning === null && apiBaseUrl.length > 0,
    localFallbackEnabled,
  };
}

export function getApiBaseUrl(): string {
  if (apiConfiguration.isProductionBuild && apiConfiguration.hardWarning) {
    console.warn(apiConfiguration.hardWarning);
  }
  return apiConfiguration.apiBaseUrl;
}

export function getApiConfiguration(): ApiConfigurationState {
  return apiConfiguration;
}

export function setApiBaseUrlOverride(nextBaseUrl: string): string {
  const trimmedValue = nextBaseUrl.trim();
  if (typeof window !== "undefined") {
    if (trimmedValue) {
      window.localStorage.setItem(API_BASE_URL_STORAGE_KEY, trimmedValue);
    } else {
      window.localStorage.removeItem(API_BASE_URL_STORAGE_KEY);
    }
    apiConfiguration = resolveApiConfiguration();
  } else {
    apiConfiguration = deriveApiConfiguration({
      configuredBaseUrl: readConfiguredBaseUrl(),
      storedBaseUrl: trimmedValue || null,
      browserHostname: readBrowserHostname(),
      enableLocalFallback: readLocalFallbackFlag(),
      isProductionBuild: readProductionFlag(),
      allowLocalStorageOverride: readApiOverrideDebugFlag(),
    });
  }
  return apiConfiguration.apiBaseUrl;
}

export function clearApiBaseUrlOverride(): string {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(API_BASE_URL_STORAGE_KEY);
  }

  apiConfiguration = resolveApiConfiguration();
  return apiConfiguration.apiBaseUrl;
}

function resolveApiConfiguration(): ApiConfigurationState {
  return deriveApiConfiguration({
    configuredBaseUrl: readConfiguredBaseUrl(),
    storedBaseUrl: readStoredApiBaseUrl(),
    browserHostname: readBrowserHostname(),
    enableLocalFallback: readLocalFallbackFlag(),
    isProductionBuild: readProductionFlag(),
    allowLocalStorageOverride: readApiOverrideDebugFlag(),
  });
}

function readConfiguredBaseUrl(): string | null {
  const importMetaEnv =
    (import.meta as ImportMeta & { env?: Record<string, string | undefined> })
      .env ?? {};
  const configuredBaseUrl = importMetaEnv.VITE_API_BASE_URL;
  return configuredBaseUrl?.trim() || null;
}

function readProductionFlag(): boolean {
  const importMetaEnv =
    (
      import.meta as ImportMeta & {
        env?: Record<string, string | boolean | undefined>;
      }
    ).env ?? {};
  return importMetaEnv.PROD === true || String(importMetaEnv.PROD) === "true";
}

function readLocalFallbackFlag(): boolean {
  return readViteBoolean("VITE_ENABLE_LOCAL_FALLBACK", false);
}

function readApiOverrideDebugFlag(): boolean {
  // Kept for compatibility with tests/callers of deriveApiConfiguration, but
  // deriveApiConfiguration intentionally ignores overrides in production.
  if (readProductionFlag()) {
    return false;
  }
  if (readViteBoolean("VITE_ALLOW_API_BASE_URL_OVERRIDE", false)) {
    return true;
  }
  if (typeof window === "undefined") {
    return false;
  }
  return window.localStorage.getItem("shuddho-web-editor-debug") === "1";
}

export function readViteBoolean(key: string, fallback: boolean): boolean {
  const importMetaEnv =
    (
      import.meta as ImportMeta & {
        env?: Record<string, string | boolean | undefined>;
      }
    ).env ?? {};
  const rawValue = importMetaEnv[key];
  if (typeof rawValue === "boolean") {
    return rawValue;
  }
  if (
    rawValue === undefined ||
    rawValue === null ||
    String(rawValue).trim() === ""
  ) {
    return fallback;
  }
  const normalized = String(rawValue).trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) {
    return true;
  }
  if (["0", "false", "no", "off"].includes(normalized)) {
    return false;
  }
  return fallback;
}

function readBrowserHostname(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window.location.hostname;
}

export function readStoredApiBaseUrl(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const storedValue = window.localStorage.getItem(API_BASE_URL_STORAGE_KEY);
  if (!storedValue) {
    return null;
  }

  const trimmedValue = storedValue.trim();
  if (!trimmedValue) {
    return null;
  }

  const normalized = normalizeApiBaseUrl(trimmedValue);
  const browserHostname = readBrowserHostname();

  if (!isLocalBrowserOrigin(browserHostname) && isLocalApiBaseUrl(normalized)) {
    window.localStorage.removeItem(API_BASE_URL_STORAGE_KEY);
    return null;
  }

  return trimmedValue;
}

export function isLocalBrowserOrigin(
  hostname: string | null | undefined,
): boolean {
  if (!hostname) {
    return false;
  }
  return /^(localhost|127\.0\.0\.1)$/i.test(hostname);
}

export function isLocalApiBaseUrl(baseUrl: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(baseUrl);
}

function normalizeApiBaseUrl(rawBaseUrl: string): string {
  const trimmedValue = rawBaseUrl.trim();
  if (!trimmedValue) {
    return "";
  }

  if (/^[a-z]+:\/\//i.test(trimmedValue) || trimmedValue.startsWith("/")) {
    return trimmedValue.replace(/\/+$/, "");
  }

  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(trimmedValue)) {
    return `http://${trimmedValue}`.replace(/\/+$/, "");
  }

  return `https://${trimmedValue}`.replace(/\/+$/, "");
}
