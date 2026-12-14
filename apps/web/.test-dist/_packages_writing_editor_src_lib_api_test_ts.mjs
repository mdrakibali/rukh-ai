var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../packages/http/src/fetchWithTimeout.ts
async function fetchWithTimeout(url, options = {}, timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS) {
  return consumeResponseWithTimeout(
    url,
    options,
    timeoutMs,
    async (response) => {
      await response.clone().arrayBuffer();
      return response;
    }
  );
}
async function consumeResponseWithTimeout(url, options, timeoutMs, consume) {
  const timeoutController = new AbortController();
  const timeoutId = globalThis.setTimeout(
    () => timeoutController.abort(),
    timeoutMs
  );
  const upstreamSignal = options.signal;
  if (upstreamSignal?.aborted) {
    globalThis.clearTimeout(timeoutId);
    throw new DOMException("The operation was aborted.", "AbortError");
  }
  const abortFromUpstream = () => timeoutController.abort();
  upstreamSignal?.addEventListener("abort", abortFromUpstream, { once: true });
  try {
    const response = await fetch(url, {
      ...options,
      signal: timeoutController.signal
    });
    return await consume(response, timeoutController.signal);
  } catch (error) {
    if (timeoutController.signal.aborted && !upstreamSignal?.aborted) {
      throw new FetchTimeoutError(timeoutMs);
    }
    throw error;
  } finally {
    globalThis.clearTimeout(timeoutId);
    upstreamSignal?.removeEventListener("abort", abortFromUpstream);
  }
}
var DEFAULT_REQUEST_TIMEOUT_MS, HEALTH_REQUEST_TIMEOUT_MS, GRAMMAR_CHECK_TIMEOUT_MS, AI_REVIEW_TIMEOUT_MS, FetchTimeoutError;
var init_fetchWithTimeout = __esm({
  "../../packages/http/src/fetchWithTimeout.ts"() {
    "use strict";
    DEFAULT_REQUEST_TIMEOUT_MS = 15e3;
    HEALTH_REQUEST_TIMEOUT_MS = 2e4;
    GRAMMAR_CHECK_TIMEOUT_MS = 3e4;
    AI_REVIEW_TIMEOUT_MS = 6e4;
    FetchTimeoutError = class extends Error {
      friendly = true;
      timeoutMs;
      constructor(timeoutMs) {
        super("Request timed out. Please try again or check backend deployment.");
        this.name = "FetchTimeoutError";
        this.timeoutMs = timeoutMs;
      }
    };
  }
});

// ../../packages/writing-editor/src/lib/api/configuration.ts
function deriveApiConfiguration(args) {
  const {
    configuredBaseUrl,
    storedBaseUrl,
    browserHostname,
    enableLocalFallback,
    isProductionBuild
  } = args;
  const isLocalOrigin = isLocalBrowserOrigin(browserHostname);
  const isProd = Boolean(isProductionBuild);
  const configuredValue = configuredBaseUrl?.trim() || null;
  const storedValue = storedBaseUrl?.trim() || null;
  const normalizedStoredValue = storedValue ? normalizeApiBaseUrl(storedValue) : null;
  const envApiBaseUrlPresent = Boolean(configuredValue);
  const localStorageOverridePresent = Boolean(storedValue);
  const storedValueCanOverride = Boolean(
    normalizedStoredValue && !isProd && !(isLocalApiBaseUrl(normalizedStoredValue) && !isLocalOrigin)
  );
  const localStorageOverrideIgnored = Boolean(
    storedValue && !storedValueCanOverride && (isProd || configuredValue)
  );
  const rawBaseUrl = storedValueCanOverride ? storedValue : configuredValue ?? (isProd ? DEFAULT_PRODUCTION_API_BASE_URL : DEFAULT_LOCAL_API_BASE_URL);
  const source = storedValueCanOverride ? "override" : configuredValue ? "environment" : isProd ? "same_origin_proxy" : "default_local";
  const apiBaseUrl = normalizeApiBaseUrl(rawBaseUrl);
  const targetsLocalhost = isLocalApiBaseUrl(apiBaseUrl);
  const localFallbackEnabled = Boolean(enableLocalFallback);
  const hardWarning = !isLocalOrigin && targetsLocalhost ? "This deployed editor is still pointing to localhost. Use a public HTTPS backend URL." : null;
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
    localFallbackEnabled
  };
}
function getApiBaseUrl() {
  if (apiConfiguration.isProductionBuild && apiConfiguration.hardWarning) {
    console.warn(apiConfiguration.hardWarning);
  }
  return apiConfiguration.apiBaseUrl;
}
function getApiConfiguration() {
  return apiConfiguration;
}
function setApiBaseUrlOverride(nextBaseUrl) {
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
      allowLocalStorageOverride: readApiOverrideDebugFlag()
    });
  }
  return apiConfiguration.apiBaseUrl;
}
function clearApiBaseUrlOverride() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(API_BASE_URL_STORAGE_KEY);
  }
  apiConfiguration = resolveApiConfiguration();
  return apiConfiguration.apiBaseUrl;
}
function resolveApiConfiguration() {
  return deriveApiConfiguration({
    configuredBaseUrl: readConfiguredBaseUrl(),
    storedBaseUrl: readStoredApiBaseUrl(),
    browserHostname: readBrowserHostname(),
    enableLocalFallback: readLocalFallbackFlag(),
    isProductionBuild: readProductionFlag(),
    allowLocalStorageOverride: readApiOverrideDebugFlag()
  });
}
function readConfiguredBaseUrl() {
  const importMetaEnv = import.meta.env ?? {};
  const configuredBaseUrl = importMetaEnv.VITE_API_BASE_URL;
  return configuredBaseUrl?.trim() || null;
}
function readProductionFlag() {
  const importMetaEnv = import.meta.env ?? {};
  return importMetaEnv.PROD === true || String(importMetaEnv.PROD) === "true";
}
function readLocalFallbackFlag() {
  return readViteBoolean("VITE_ENABLE_LOCAL_FALLBACK", false);
}
function readApiOverrideDebugFlag() {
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
function readViteBoolean(key, fallback) {
  const importMetaEnv = import.meta.env ?? {};
  const rawValue = importMetaEnv[key];
  if (typeof rawValue === "boolean") {
    return rawValue;
  }
  if (rawValue === void 0 || rawValue === null || String(rawValue).trim() === "") {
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
function readBrowserHostname() {
  if (typeof window === "undefined") {
    return null;
  }
  return window.location.hostname;
}
function readStoredApiBaseUrl() {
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
function isLocalBrowserOrigin(hostname) {
  if (!hostname) {
    return false;
  }
  return /^(localhost|127\.0\.0\.1)$/i.test(hostname);
}
function isLocalApiBaseUrl(baseUrl) {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(baseUrl);
}
function normalizeApiBaseUrl(rawBaseUrl) {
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
var DEFAULT_LOCAL_API_BASE_URL, DEFAULT_PRODUCTION_API_BASE_URL, API_BASE_URL_STORAGE_KEY, apiConfiguration;
var init_configuration = __esm({
  "../../packages/writing-editor/src/lib/api/configuration.ts"() {
    "use strict";
    DEFAULT_LOCAL_API_BASE_URL = "http://127.0.0.1:4000";
    DEFAULT_PRODUCTION_API_BASE_URL = "/backend";
    API_BASE_URL_STORAGE_KEY = "shuddho-api-base-url";
    apiConfiguration = resolveApiConfiguration();
  }
});

// ../../packages/writing-editor/src/lib/suggestionAdapter.ts
function asRecord(value) {
  return value && typeof value === "object" ? value : null;
}
function stringValue(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}
function numberValue(value) {
  return typeof value === "number" && Number.isSafeInteger(value) ? value : null;
}
function stringArray(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function normalizeCategory(value) {
  const raw = stringValue(value).toLowerCase();
  if ([
    "spelling",
    "grammar",
    "punctuation",
    "spacing",
    "register",
    "clarity",
    "style",
    "rewrite_only"
  ].includes(raw)) {
    return raw;
  }
  if (raw === "fluency" || raw === "word_choice") return "clarity";
  return "grammar";
}
function normalizeGatewaySuggestionSource(source) {
  if (source === "rule" || source === "spell" || source === "model" || source === "hybrid" || source === "demo_fixture")
    return source;
  if (source === "ml" || source === "ai") return "model";
  return "rule";
}
function normalizeSeverity(value) {
  return value === "medium" || value === "high" || value === "low" ? value : "low";
}
function getReplacementOptions(suggestion) {
  const record = asRecord(suggestion);
  if (!record) return [];
  const camel = stringArray(record.replacementOptions);
  if (camel.length) return camel;
  const snake = stringArray(record.replacement_options);
  if (snake.length) return snake;
  const suggested = record.suggestedText ?? record.suggested_text;
  return typeof suggested === "string" ? [suggested] : [];
}
function codePointProjector(text) {
  let boundaries;
  return (point) => {
    if (!text) return point;
    if (!boundaries) {
      boundaries = [0];
      let utf16Offset = 0;
      for (const character of text) {
        utf16Offset += character.length;
        boundaries.push(utf16Offset);
      }
    }
    return boundaries[point] ?? null;
  };
}
function normalizeSuggestion(value, index, projectCodePoint) {
  const record = asRecord(value);
  if (!record) return null;
  const span = asRecord(record.span);
  const utf16Start = span?.utf16StartIndex;
  const utf16End = span?.utf16EndIndex;
  const hasUtf16Pair = utf16Start != null && utf16End != null;
  const hasCodePointPair = span?.codePointStartIndex != null && span?.codePointEndIndex != null;
  const metadata = asRecord(record.metadata);
  const fromPythonMerge = ["local_only", "ai_only", "merged"].includes(
    stringValue(metadata?.mergeStatus)
  );
  const hasPythonRange = !hasUtf16Pair && (hasCodePointPair || fromPythonMerge && span?.startIndex != null && span?.endIndex != null);
  let start = numberValue(
    hasUtf16Pair ? utf16Start : span?.codePointStartIndex ?? span?.startIndex ?? record.span_start
  );
  let end = numberValue(
    hasUtf16Pair ? utf16End : span?.codePointEndIndex ?? span?.endIndex ?? record.span_end
  );
  if (hasPythonRange && start !== null && end !== null) {
    start = projectCodePoint(start);
    end = projectCodePoint(end);
  }
  if (start === null || end === null || start < 0 || end < start) return null;
  const ruleId = stringValue(
    record.ruleId,
    stringValue(record.rule_id, "unknown_rule")
  );
  const original = stringValue(
    record.originalText,
    stringValue(record.original_text)
  );
  const id = stringValue(record.id, `${ruleId}-${start}-${end}-${index}`);
  const category = normalizeCategory(record.type ?? record.category);
  return {
    id,
    rule_id: ruleId,
    category,
    subtype: stringValue(record.subtype, ruleId || "suggestion"),
    span_start: start,
    span_end: end,
    original_text: original,
    replacement_options: getReplacementOptions(record),
    confidence: typeof record.confidence === "number" && Number.isFinite(record.confidence) ? record.confidence : 0,
    explanation_bn: stringValue(
      record.explanationBn,
      stringValue(record.explanation_bn)
    ),
    explanation_en: stringValue(
      record.explanationEn,
      stringValue(record.explanation_en)
    ),
    source: normalizeGatewaySuggestionSource(record.source),
    severity: normalizeSeverity(record.severity),
    feedback_key: stringValue(record.feedbackKey, stringValue(record.feedback_key)) || null,
    suppression_key: stringValue(record.suppressionKey, stringValue(record.suppression_key)) || null,
    alternatives: stringArray(record.alternatives).length ? [] : Array.isArray(record.alternatives) ? record.alternatives : [],
    source_trace: stringArray(record.source_trace),
    rewrite_intents: stringArray(
      record.rewrite_intents
    ),
    action_hints: stringArray(record.action_hints),
    provider: stringValue(record.provider) || null,
    metadata
  };
}
function normalizeGatewaySuggestions(value, text = "") {
  if (!Array.isArray(value)) return [];
  const projectCodePoint = codePointProjector(text);
  return value.flatMap((item, index) => {
    const normalized = normalizeSuggestion(item, index, projectCodePoint);
    return normalized ? [normalized] : [];
  });
}
var init_suggestionAdapter = __esm({
  "../../packages/writing-editor/src/lib/suggestionAdapter.ts"() {
    "use strict";
  }
});

// ../../packages/writing-editor/src/lib/analysis.ts
function approximateSentenceCount(text) {
  return text.split(/[.!?\u0964]+/u).map((sentence) => sentence.trim()).filter(Boolean).length;
}
function createEmptyAnalysis(text, mode, profile = "backend_rules_and_spell_only") {
  return {
    text,
    normalized_text: text,
    corrected_text: text,
    suggestions: [],
    analysis_profile: profile,
    runtime_source: profile,
    runtime_warnings: [],
    used_detector: false,
    used_corrector: false,
    backend_warning: null,
    lexicon_source: "unknown",
    lexicon_version: null,
    backend_version: null,
    sentence_count: approximateSentenceCount(text),
    request_mode_applied: mode
  };
}
function normalizeAnalyzeResponse(input, fallbackText, fallbackMode) {
  const base = createEmptyAnalysis(fallbackText, fallbackMode);
  const suggestions = normalizeGatewaySuggestions(
    input?.suggestions,
    input?.text ?? fallbackText
  );
  return {
    ...base,
    ...input || {},
    text: input?.text ?? fallbackText,
    normalized_text: input?.normalized_text ?? input?.text ?? fallbackText,
    corrected_text: input?.corrected_text ?? input?.normalized_text ?? input?.text ?? fallbackText,
    suggestions,
    runtime_warnings: Array.isArray(input?.runtime_warnings) ? input.runtime_warnings : Array.isArray(
      input?.warnings
    ) ? input.warnings : [],
    backend_warning: input?.backend_warning ?? null,
    lexicon_source: input?.lexicon_source ?? "unknown",
    lexicon_version: input?.lexicon_version ?? null,
    backend_version: input?.backend_version ?? null,
    sentence_count: typeof input?.sentence_count === "number" ? input.sentence_count : approximateSentenceCount(input?.text ?? fallbackText),
    request_mode_applied: input?.request_mode_applied ?? fallbackMode,
    llm_requested: input?.llm_requested,
    llm_attempted: input?.llm_attempted,
    llm_used: input?.llm_used,
    llm_status: input?.llm_status,
    llm_provider: input?.llm_provider,
    llm_model: input?.llm_model,
    llm_response_mode: input?.llm_response_mode,
    local_suggestion_count: input?.local_suggestion_count,
    ai_suggestion_count: input?.ai_suggestion_count,
    rejected_ai_suggestion_count: input?.rejected_ai_suggestion_count,
    diagnostics: input?.diagnostics,
    llm: input?.llm
  };
}
var init_analysis = __esm({
  "../../packages/writing-editor/src/lib/analysis.ts"() {
    "use strict";
    init_suggestionAdapter();
  }
});

// ../../packages/writing-editor/src/lib/api/check-response.ts
function gatewayCheckToAnalyzeResponse(response, payload) {
  const normalizedText = response.normalizedText ?? response.normalized_text ?? payload.text;
  const correctedText = response.correctedText ?? response.corrected_text ?? normalizedText;
  const suggestions = Array.isArray(response.suggestions) ? response.suggestions : [];
  const mode = payload.mode ?? "standard";
  const mapped = {
    text: payload.text,
    corrected_text: correctedText,
    normalized_text: normalizedText,
    analysis_profile: "gateway",
    runtime_source: "gateway",
    runtime_warnings: Array.isArray(response.warnings) ? response.warnings : [],
    warnings: Array.isArray(response.warnings) ? response.warnings : [],
    used_detector: false,
    used_corrector: false,
    backend_warning: friendlyLlmWarning(response),
    lexicon_source: "gateway",
    lexicon_version: null,
    backend_version: null,
    sentence_count: approximateSentenceCount(payload.text),
    request_mode_applied: mode,
    llm_requested: response.llm_requested,
    llm_attempted: response.llm_attempted,
    llm_used: response.llm_used,
    llm_status: response.llm_status,
    llm_provider: response.llm_provider,
    llm_model: response.llm_model,
    llm_response_mode: response.llm_response_mode,
    usage: response.usage,
    provider_attempts: response.provider_attempts,
    local_suggestion_count: response.local_suggestion_count,
    ai_suggestion_count: response.ai_suggestion_count,
    rejected_ai_suggestion_count: response.rejected_ai_suggestion_count,
    diagnostics: {
      ...response.diagnostics ?? {},
      llm: response.llm ?? response.diagnostics?.llm
    },
    llm: response.llm ?? null,
    suggestions: normalizeGatewaySuggestions(suggestions, payload.text)
  };
  return normalizeAnalyzeResponse(
    mapped,
    payload.text,
    mode
  );
}
function friendlyLlmWarning(response) {
  const status = response.llm_status;
  const llm = response.llm ?? {};
  const rawProvider = String(
    response.llm_provider ?? llm.provider ?? ""
  ).toLowerCase();
  const skipReason = String(llm.skip_reason ?? "");
  const warnings = [
    ...Array.isArray(response.warnings) ? response.warnings.map(String) : [],
    ...Array.isArray(llm.warnings) ? llm.warnings.map(String) : []
  ];
  const providerLabel = rawProvider === "gemma" ? "Gemma" : rawProvider === "deepseek" ? "DeepSeek" : "AI";
  const httpStatus = Number(llm.http_status ?? 0);
  const rejectedCount = Number(
    response.rejected_ai_suggestion_count ?? llm.rejected_ai_suggestion_count ?? 0
  );
  if (!status) return null;
  if (status === "completed") {
    return null;
  }
  if (rejectedCount > 0 || status === "completed_rejected") {
    return "AI reviewed the text, but its suggestions were rejected by validation. Showing local suggestions.";
  }
  if (status === "completed_empty")
    return "AI reviewed the text but found no extra high-confidence suggestions.";
  if (status === "skipped") {
    if (response.llm_requested === false || skipReason === "include_llm_false") {
      return "AI review was not requested. Showing local suggestions.";
    }
    return `AI review skipped: ${skipReason || "not requested"}.`;
  }
  if (status === "missing_key")
    return "AI review is not configured yet. You can keep using local suggestions.";
  if (status === "unsupported_provider")
    return "AI review configuration needs attention. You can keep using local suggestions.";
  if (status === "timeout")
    return "AI review timed out; showing local suggestions.";
  if (status === "rate_limited")
    return "AI provider rate limit/quota hit; showing local suggestions.";
  if ([
    "auth_or_forbidden",
    "credits_or_payment_required",
    "model_not_found"
  ].includes(status))
    return `${providerLabel} configuration error; showing local suggestions.`;
  if (status === "provider_error" && (httpStatus === 401 || httpStatus === 403 || warnings.some((w) => w.includes("401") || w.includes("403"))))
    return `${providerLabel} authentication failed. Check backend API key.`;
  if (status === "invalid_json")
    return `${providerLabel} returned malformed JSON, so Shuddho safely ignored it and kept local suggestions.`;
  if (status === "invalid_schema")
    return `${providerLabel} returned a response in the wrong format, so Shuddho safely kept local suggestions.`;
  if (status === "queued" || status === "attempted")
    return `Reviewing with ${providerLabel}.`;
  if (["provider_error", "network_error", "failed"].includes(status))
    return `${providerLabel} is unavailable. Showing local suggestions.`;
  if (status === "truncated")
    return "AI review was incomplete. Please try a shorter passage; local suggestions are still available.";
  if (status === "circuit_open")
    return "AI review is temporarily paused after repeated errors. You can keep using local suggestions.";
  if (status === "content_filter")
    return `${providerLabel} could not review this content. Showing local suggestions.`;
  return `LLM status: ${status}`;
}
var init_check_response = __esm({
  "../../packages/writing-editor/src/lib/api/check-response.ts"() {
    "use strict";
    init_analysis();
    init_suggestionAdapter();
  }
});

// ../../packages/writing-editor/src/lib/api/transport.ts
async function request(path, init, timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS) {
  const apiConfiguration2 = getApiConfiguration();
  if (!apiConfiguration2.backendAllowed) {
    throw new Error(
      apiConfiguration2.hardWarning ?? "Backend analysis is disabled by frontend API configuration."
    );
  }
  const url = `${getApiBaseUrl()}${path}`;
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  const method = (init.method ?? "GET").toUpperCase();
  const hasBody = init.body !== void 0 && init.body !== null;
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  if (hasBody && !isFormData && method !== "GET" && method !== "HEAD" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  let response;
  try {
    response = await fetchWithTimeout(
      url,
      {
        ...init,
        headers
      },
      timeoutMs
    );
  } catch (error) {
    throw new Error(describeRequestFailure(error, url));
  }
  if (response.status === 422 || response.status === 500) {
    const detailJson = await safeJson(response);
    const detail = detailJson ?? response.statusText;
    throw new Error(
      `Backend failed: HTTP ${response.status}; backend HTTP status error for ${url}; check response validation failed. ${typeof detail === "string" ? detail : JSON.stringify(detail)}`
    );
  }
  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    const detail = responseText.trim() || response.statusText;
    throw new Error(
      `Backend HTTP status error for ${url}: HTTP ${response.status}; ${detail}`
    );
  }
  if (response.status === 204) {
    return void 0;
  }
  const json = await safeJson(response);
  if (json === null) {
    throw new Error(
      `Backend JSON invalid for ${url}: response was not valid JSON.`
    );
  }
  return json;
}
function describeRequestFailure(error, url) {
  if (error instanceof FetchTimeoutError || error instanceof Error && error.name === "FetchTimeoutError") {
    const timeoutMs = typeof error.timeoutMs === "number" ? error.timeoutMs : "the configured timeout";
    return `Backend timeout for ${url} after ${timeoutMs}ms. Render may still be cold-starting; try again shortly.`;
  }
  if (error instanceof DOMException && error.name === "AbortError") {
    return `Request aborted for ${url}.`;
  }
  const message = error instanceof Error ? error.message : String(error ?? "Unknown network error");
  const lower = message.toLowerCase();
  if (error instanceof TypeError || lower.includes("failed to fetch") || lower.includes("networkerror")) {
    return `CORS/network failure for ${url}. Check VITE_API_BASE_URL, backend deployment, and SHUDDHO_ALLOWED_ORIGINS. ${message}`;
  }
  return `Network request failed for ${url}: ${message}`;
}
async function safeJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}
var init_transport = __esm({
  "../../packages/writing-editor/src/lib/api/transport.ts"() {
    "use strict";
    init_fetchWithTimeout();
    init_configuration();
  }
});

// ../../packages/writing-editor/src/lib/api/checks.ts
async function analyzeText(payload, options = {}) {
  const useGateway = readViteBoolean("VITE_USE_GATEWAY", true);
  const path = useGateway ? "/api/check" : "/analyze";
  if (!useGateway) {
    const response2 = await request(
      path,
      {
        method: "POST",
        signal: options.signal,
        body: JSON.stringify(payload)
      },
      GRAMMAR_CHECK_TIMEOUT_MS
    );
    return normalizeAnalyzeResponse(
      response2,
      payload.text,
      payload.mode ?? "standard"
    );
  }
  const body = buildCheckRequestBody(payload.text, options, payload);
  if (true) {
    console.info("SHUDDHO_API_CHECK_REQUEST", {
      url: `${getApiBaseUrl()}${path}`,
      includeLLM: body.options.includeLLM,
      llmMode: body.options.llmMode,
      mode: body.options.mode
    });
  }
  const startedAt = performance.now();
  const url = `${getApiBaseUrl()}${path}`;
  let httpResponse;
  try {
    httpResponse = await fetchWithTimeout(
      url,
      {
        method: "POST",
        signal: options.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      },
      options.includeLLM ? AI_REVIEW_TIMEOUT_MS : GRAMMAR_CHECK_TIMEOUT_MS
    );
  } catch (error) {
    throw new Error(describeRequestFailure(error, url));
  }
  const httpStatus = httpResponse.status;
  const json = await safeJson(httpResponse);
  if (!httpResponse.ok) {
    throw new Error(
      `Backend failed: HTTP ${httpStatus}; backend HTTP status error for ${url}; check response validation failed. ${sanitizeApiErrorDetail(json ?? httpResponse.statusText)}`
    );
  }
  if (json === null) {
    throw new Error(
      `Backend JSON invalid for ${url}: response was not valid JSON.`
    );
  }
  const validation = validateGatewayCheckResponse(json);
  if (!validation.ok) {
    throw new Error(`Backend response validation failed: ${validation.reason}`);
  }
  const response = json;
  return gatewayCheckToAnalyzeResponse(
    {
      ...response,
      diagnostics: {
        ...response.diagnostics ?? {},
        http_status: httpStatus,
        duration_ms: Math.round(performance.now() - startedAt)
      }
    },
    payload
  );
}
function buildCheckRequestBody(text, options = {}, context) {
  const includeLLM = Boolean(options.includeLLM);
  const asyncLLM = Boolean(options.asyncLLM);
  return {
    text: String(text ?? ""),
    language: "bn",
    ...context ? {
      userId: context.user_id,
      personalDictionary: context.personal_dictionary ?? [],
      writingMode: context.mode ?? "standard"
    } : {},
    options: {
      includeLLM,
      asyncLLM,
      llmMode: options.llmMode ?? (includeLLM ? "review_candidates" : "none"),
      mode: options.mode ?? (includeLLM ? "smart" : "fast")
    }
  };
}
function getLlmReviewJob(jobId, options = {}) {
  return request(
    `/api/llm/review/${encodeURIComponent(jobId)}`,
    { method: "GET", signal: options.signal },
    DEFAULT_REQUEST_TIMEOUT_MS
  );
}
async function runAiCheck(text, options = {}) {
  return request(
    "/api/ai/check",
    {
      method: "POST",
      signal: options.signal,
      body: JSON.stringify({ text, language: "bn" })
    },
    AI_REVIEW_TIMEOUT_MS
  );
}
function validateGatewayCheckResponse(input) {
  if (!input || typeof input !== "object") {
    return { ok: false, reason: "response_body_not_object" };
  }
  const record = input;
  if (!("suggestions" in record)) {
    return { ok: false, reason: "missing_suggestions_array" };
  }
  if (!Array.isArray(record.suggestions)) {
    return { ok: false, reason: "suggestions_not_array" };
  }
  return { ok: true };
}
function sanitizeApiErrorDetail(detail) {
  return String(typeof detail === "string" ? detail : JSON.stringify(detail)).replace(
    /(authorization|api[_-]?key|token)["'=:\s]+[^,"'\s}]+/gi,
    "$1=[redacted]"
  ).slice(0, 500);
}
var init_checks = __esm({
  "../../packages/writing-editor/src/lib/api/checks.ts"() {
    "use strict";
    init_fetchWithTimeout();
    init_analysis();
    init_configuration();
    init_check_response();
    init_transport();
  }
});

// ../../packages/writing-editor/src/lib/api/health.ts
function getHealth() {
  return request(
    "/health",
    {
      method: "GET"
    },
    HEALTH_REQUEST_TIMEOUT_MS
  );
}
function getHealthDeep() {
  return request(
    "/health/deep",
    {
      method: "GET"
    },
    HEALTH_REQUEST_TIMEOUT_MS
  );
}
function getLlmDebug() {
  return request(
    "/api/llm/debug",
    {
      method: "GET"
    },
    HEALTH_REQUEST_TIMEOUT_MS
  );
}
async function checkBackendHealth() {
  const apiConfiguration2 = getApiConfiguration();
  if (!apiConfiguration2.backendAllowed) {
    return {
      ok: false,
      message: apiConfiguration2.hardWarning ?? "Backend health checks are disabled by frontend API configuration."
    };
  }
  try {
    const response = await fetchWithTimeout(
      `${getApiBaseUrl()}/health`,
      {
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      },
      HEALTH_REQUEST_TIMEOUT_MS
    );
    if (!response.ok) {
      return {
        ok: false,
        message: `Backend health check failed with status ${response.status}`
      };
    }
    const health = await safeJson(response);
    if (health?.ok === true) {
      return { ok: true };
    }
    return {
      ok: false,
      message: health ? "Backend health response did not report ok:true." : "Backend health response was not valid JSON."
    };
  } catch (error) {
    return {
      ok: false,
      message: describeRequestFailure(error, `${getApiBaseUrl()}/health`)
    };
  }
}
var init_health = __esm({
  "../../packages/writing-editor/src/lib/api/health.ts"() {
    "use strict";
    init_fetchWithTimeout();
    init_configuration();
    init_transport();
  }
});

// ../../packages/writing-editor/src/lib/preferences.ts
function normalizePreferences(input) {
  const base = {
    ...DEFAULT_PREFERENCES,
    ...input || {}
  };
  return {
    ...base,
    language: "bn",
    dialect: isDialect(base.dialect) ? base.dialect : DEFAULT_PREFERENCES.dialect,
    personal_dictionary: safeStringArray(
      input?.personal_dictionary,
      DEFAULT_PREFERENCES.personal_dictionary
    ),
    suppressed_rule_keys: safeStringArray(
      input?.suppressed_rule_keys,
      DEFAULT_PREFERENCES.suppressed_rule_keys
    ),
    disabled_sites: safeStringArray(
      input?.disabled_sites,
      DEFAULT_PREFERENCES.disabled_sites
    ),
    enabledSuggestionTypes: safeStringArray(
      input?.enabledSuggestionTypes,
      DEFAULT_PREFERENCES.enabledSuggestionTypes
    ),
    disabledSuggestionTypes: safeStringArray(
      input?.disabledSuggestionTypes,
      DEFAULT_PREFERENCES.disabledSuggestionTypes
    ),
    ignoredRuleIds: safeStringArray(
      input?.ignoredRuleIds,
      DEFAULT_PREFERENCES.ignoredRuleIds
    ),
    ignoredSuggestionIds: safeStringArray(
      input?.ignoredSuggestionIds,
      DEFAULT_PREFERENCES.ignoredSuggestionIds
    ),
    ignoredSuppressionKeys: safeStringArray(
      input?.ignoredSuppressionKeys,
      DEFAULT_PREFERENCES.ignoredSuppressionKeys
    ),
    productImprovementConsent: Boolean(
      input?.productImprovementConsent ?? DEFAULT_PREFERENCES.productImprovementConsent
    )
  };
}
function safeStringArray(value, fallback) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [...fallback];
}
function isDialect(value) {
  return value === "standard" || value === "bangladesh" || value === "west_bengal" || value === "mixed";
}
var DEFAULT_PREFERENCES;
var init_preferences = __esm({
  "../../packages/writing-editor/src/lib/preferences.ts"() {
    "use strict";
    DEFAULT_PREFERENCES = {
      user_id: "anonymous-web-editor",
      preferred_language_variant: "bangla",
      writing_goal: "general",
      tone_goal: "neutral",
      suggestion_density: "balanced",
      auto_show_tone: true,
      enable_rewrites: true,
      personal_dictionary: [],
      suppressed_rule_keys: [],
      disabled_sites: [],
      language: "bn",
      dialect: "standard",
      enabledSuggestionTypes: [
        "grammar",
        "spelling",
        "punctuation",
        "spacing",
        "style",
        "tone",
        "rewrite"
      ],
      disabledSuggestionTypes: [],
      ignoredRuleIds: [],
      ignoredSuggestionIds: [],
      ignoredSuppressionKeys: [],
      productImprovementConsent: false
    };
  }
});

// ../../packages/writing-editor/src/lib/api/preferences.ts
async function fetchPreferences(userId = DEFAULT_PREFERENCES.user_id) {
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
          Accept: "application/json"
        }
      }
    );
    if (!response.ok) {
      console.warn(
        `Preferences request failed with ${response.status}. Using defaults.`
      );
      return defaults;
    }
    const data = await safeJson(response);
    return normalizePreferences({
      ...data,
      user_id: userId
    });
  } catch (error) {
    console.warn("Preferences request failed. Using defaults.", error);
    return defaults;
  }
}
async function savePreferences(preferences) {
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
          Accept: "application/json"
        },
        body: JSON.stringify(normalized)
      }
    );
    if (!response.ok) {
      throw new Error(`Save preferences failed with HTTP ${response.status}.`);
    }
    const data = await safeJson(response);
    if (data === null)
      throw new Error("Save preferences returned invalid JSON.");
    return normalizePreferences(
      data
    );
  } catch (error) {
    console.warn("Save preferences failed.", error);
    throw error;
  }
}
function getUserPreferences(userId) {
  return fetchPreferences(userId);
}
function saveUserPreferences(userId, payload) {
  return savePreferences({ ...payload, user_id: userId });
}
var init_preferences2 = __esm({
  "../../packages/writing-editor/src/lib/api/preferences.ts"() {
    "use strict";
    init_fetchWithTimeout();
    init_preferences();
    init_configuration();
    init_transport();
  }
});

// ../../packages/writing-editor/src/lib/api/writing-tools.ts
function sendFeedback(payload) {
  return request("/api/feedback", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
async function requestWritingResult(path, payload, signal) {
  const response = await request(
    path,
    { method: "POST", signal, body: JSON.stringify(payload) },
    AI_REVIEW_TIMEOUT_MS
  ).catch((error) => {
    signal?.throwIfAborted();
    throw error;
  });
  signal?.throwIfAborted();
  return "result" in response && response.result ? response.result : response;
}
function rewriteText(payload, { signal } = {}) {
  return requestWritingResult("/api/rewrite", payload, signal);
}
function analyzeTone(payload, { signal } = {}) {
  return requestWritingResult("/api/tone", payload, signal);
}
var init_writing_tools = __esm({
  "../../packages/writing-editor/src/lib/api/writing-tools.ts"() {
    "use strict";
    init_fetchWithTimeout();
    init_transport();
  }
});

// ../../packages/writing-editor/src/lib/api.ts
var api_exports = {};
__export(api_exports, {
  analyzeText: () => analyzeText,
  analyzeTone: () => analyzeTone,
  buildCheckRequestBody: () => buildCheckRequestBody,
  checkBackendHealth: () => checkBackendHealth,
  clearApiBaseUrlOverride: () => clearApiBaseUrlOverride,
  deriveApiConfiguration: () => deriveApiConfiguration,
  describeRequestFailure: () => describeRequestFailure,
  fetchPreferences: () => fetchPreferences,
  fetchWithTimeout: () => fetchWithTimeout,
  friendlyLlmWarning: () => friendlyLlmWarning,
  gatewayCheckToAnalyzeResponse: () => gatewayCheckToAnalyzeResponse,
  getApiBaseUrl: () => getApiBaseUrl,
  getApiConfiguration: () => getApiConfiguration,
  getHealth: () => getHealth,
  getHealthDeep: () => getHealthDeep,
  getLlmDebug: () => getLlmDebug,
  getLlmReviewJob: () => getLlmReviewJob,
  getUserPreferences: () => getUserPreferences,
  isLocalApiBaseUrl: () => isLocalApiBaseUrl,
  isLocalBrowserOrigin: () => isLocalBrowserOrigin,
  readStoredApiBaseUrl: () => readStoredApiBaseUrl,
  rewriteText: () => rewriteText,
  runAiCheck: () => runAiCheck,
  savePreferences: () => savePreferences,
  saveUserPreferences: () => saveUserPreferences,
  sendFeedback: () => sendFeedback,
  setApiBaseUrlOverride: () => setApiBaseUrlOverride
});
var init_api = __esm({
  "../../packages/writing-editor/src/lib/api.ts"() {
    "use strict";
    init_fetchWithTimeout();
    init_configuration();
    init_checks();
    init_check_response();
    init_health();
    init_preferences2();
    init_transport();
    init_writing_tools();
  }
});

// ../../packages/writing-editor/src/lib/api.test.ts
init_api();
init_preferences();
import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
test("deriveApiConfiguration defaults local development to the TypeScript gateway", () => {
  const localConfig = deriveApiConfiguration({
    browserHostname: "localhost",
    configuredBaseUrl: null,
    storedBaseUrl: null
  });
  assert.equal(localConfig.backendAllowed, true);
  assert.equal(localConfig.apiBaseUrl, "http://127.0.0.1:4000");
  assert.equal(localConfig.localFallbackEnabled, false);
});
test("deriveApiConfiguration uses VITE_API_BASE_URL and normalizes trailing slashes", () => {
  const config = deriveApiConfiguration({
    browserHostname: "shuddho-web-editor.vercel.app",
    configuredBaseUrl: "https://api.shuddho.example/",
    storedBaseUrl: null,
    isProductionBuild: true
  });
  assert.equal(config.backendAllowed, true);
  assert.equal(config.apiBaseUrl, "https://api.shuddho.example");
  assert.equal(config.hardWarning, null);
});
test("production VITE_API_BASE_URL takes priority over stale localStorage override", () => {
  const config = deriveApiConfiguration({
    browserHostname: "shuddho-web-editor.vercel.app",
    configuredBaseUrl: "https://shuddho-api.onrender.com",
    storedBaseUrl: "https://old-backend.example.test",
    isProductionBuild: true
  });
  assert.equal(config.apiBaseUrl, "https://shuddho-api.onrender.com");
  assert.equal(config.apiBaseUrlSource, "environment");
  assert.equal(config.envApiBaseUrlPresent, true);
  assert.equal(config.localStorageOverridePresent, true);
  assert.equal(config.localStorageOverrideIgnored, true);
  assert.equal(config.backendAllowed, true);
  assert.equal(config.hardWarning, null);
});
test("production ignores localStorage override even with explicit debug override", () => {
  const config = deriveApiConfiguration({
    browserHostname: "shuddho-web-editor.vercel.app",
    configuredBaseUrl: "https://shuddho-api.onrender.com",
    storedBaseUrl: "https://debug-backend.example.test",
    isProductionBuild: true,
    allowLocalStorageOverride: true
  });
  assert.equal(config.apiBaseUrl, "https://shuddho-api.onrender.com");
  assert.equal(config.apiBaseUrlSource, "environment");
  assert.equal(config.localStorageOverrideIgnored, true);
});
test("deriveApiConfiguration uses the same-origin proxy when production VITE_API_BASE_URL is missing", () => {
  const config = deriveApiConfiguration({
    browserHostname: "shuddho-web-editor.vercel.app",
    configuredBaseUrl: null,
    storedBaseUrl: null,
    isProductionBuild: true
  });
  assert.equal(config.backendAllowed, true);
  assert.equal(config.apiBaseUrl, "/backend");
  assert.equal(config.apiBaseUrlSource, "same_origin_proxy");
  assert.equal(config.envApiBaseUrlPresent, false);
  assert.equal(config.hardWarning, null);
});
test("Vercel configuration proxies backend routes before the SPA fallback", () => {
  const candidates = [
    join(process.cwd(), "vercel.json"),
    join(process.cwd(), "apps/web/vercel.json")
  ];
  const configPath = candidates.find(existsSync);
  assert.ok(configPath, "expected a web-editor Vercel configuration");
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  assert.equal(config.rewrites[0].source, "/backend/:path*");
  assert.equal(
    config.rewrites[0].destination,
    "https://shuddho-api.onrender.com/:path*"
  );
  assert.equal(config.rewrites[1].destination, "/index.html");
});
test("deriveApiConfiguration rejects localhost for deployed browser origins", () => {
  const deployedConfig = deriveApiConfiguration({
    browserHostname: "shuddho-web-editor.vercel.app",
    configuredBaseUrl: "http://127.0.0.1:4000",
    storedBaseUrl: null
  });
  assert.equal(deployedConfig.backendAllowed, false);
  assert.equal(
    deployedConfig.hardWarning,
    "This deployed editor is still pointing to localhost. Use a public HTTPS backend URL."
  );
  assert.equal(deployedConfig.localFallbackEnabled, false);
});
test("analyzeText calls /api/check on configured gateway base URL", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  setApiBaseUrlOverride("https://abc123.ngrok-free.app/");
  globalThis.fetch = (async (url, init) => {
    calls.push({
      url: String(url),
      body: JSON.parse(String(init?.body ?? "{}"))
    });
    return new Response(
      JSON.stringify({
        requestId: "req-1",
        language: "bn",
        normalizedText: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
        suggestions: [],
        warnings: []
      }),
      {
        status: 200,
        headers: { "content-type": "application/json" }
      }
    );
  });
  try {
    await analyzeText({
      text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      mode: "standard",
      personal_dictionary: [],
      user_id: "u1"
    });
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
  assert.equal(calls[0]?.url, "https://abc123.ngrok-free.app/api/check");
  assert.equal(calls[0]?.body.language, "bn");
  assert.deepEqual(calls[0]?.body.options, {
    includeLLM: false,
    asyncLLM: false,
    llmMode: "none",
    mode: "fast"
  });
});
test("analyzeText sends Deep AI Review candidate options", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async (url, init) => {
    calls.push({
      url: String(url),
      body: JSON.parse(String(init?.body ?? "{}"))
    });
    return new Response(
      JSON.stringify({
        requestId: "req-ai",
        language: "bn",
        normalizedText: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
        suggestions: [],
        warnings: [],
        llm_requested: true,
        llm_attempted: true,
        llm_status: "completed_empty"
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  });
  try {
    await analyzeText(
      {
        text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
        mode: "standard",
        personal_dictionary: [],
        user_id: "u1"
      },
      {
        includeLLM: true,
        asyncLLM: false,
        llmMode: "review_candidates",
        mode: "smart"
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
  assert.equal(calls[0]?.url, "https://api.example.test/api/check");
  assert.deepEqual(calls[0]?.body.options, {
    includeLLM: true,
    asyncLLM: false,
    llmMode: "review_candidates",
    mode: "smart"
  });
});
test("fetchWithTimeout rejects with friendly timeout error", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_url, init) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener(
      "abort",
      () => reject(new DOMException("aborted", "AbortError")),
      {
        once: true
      }
    );
  }));
  try {
    await assert.rejects(
      () => fetchWithTimeout("https://api.example.test/health", {}, 1),
      /Request timed out. Please try again or check backend deployment./
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
test("request diagnostics classify timeout and CORS/network failures", () => {
  assert.match(
    describeRequestFailure(
      Object.assign(new Error("Request timed out"), {
        name: "FetchTimeoutError",
        timeoutMs: 2e4
      }),
      "https://api.example.test/health"
    ),
    /Backend timeout/
  );
  assert.match(
    describeRequestFailure(
      new TypeError("Failed to fetch"),
      "https://api.example.test/health"
    ),
    /CORS\/network failure/
  );
});
test("frontend source does not reference private LLM API key variable names", () => {
  const app = existsSync(join(process.cwd(), "vite.config.ts")) ? process.cwd() : join(process.cwd(), "apps/web");
  const writing = join(app, "../../packages/writing-editor/src");
  const files = ["src/main.tsx", "vite.config.ts"].map(
    (file) => join(app, file)
  );
  files.push(
    ...readdirSync(writing, { recursive: true, withFileTypes: true }).filter(
      (entry) => entry.isFile() && /\.tsx?$/.test(entry.name) && !/\.test\./.test(entry.name)
    ).map((entry) => join(entry.parentPath, entry.name))
  );
  for (const path of files) {
    const contents = readFileSync(path, "utf8");
    const privateKeyPattern = new RegExp(
      `${"OPENAI"}_API_KEY|${"OPENROUTER"}_API_KEY`
    );
    assert.doesNotMatch(contents, privateKeyPattern);
  }
});
var writingToolCases = [
  {
    path: "/api/rewrite",
    run: (signal) => rewriteText({ text: "\u0986\u09AE\u09BF \u09B2\u09BF\u0996\u09BF\u0964", intent: "formal" }, { signal })
  },
  {
    path: "/api/tone",
    run: (signal) => analyzeTone({ text: "\u0986\u09AE\u09BF \u09B2\u09BF\u0996\u09BF\u0964" }, { signal })
  }
];
for (const { path, run } of writingToolCases) {
  test(`${path} preserves request shape and forwards cancellation through a pending response`, async (context) => {
    const controller = new AbortController();
    let requestSignal;
    let requestBody;
    const originalFetch = globalThis.fetch;
    setApiBaseUrlOverride("https://writing.example.test");
    context.after(() => {
      globalThis.fetch = originalFetch;
      setApiBaseUrlOverride("");
    });
    globalThis.fetch = (url, init) => {
      assert.ok(String(url).endsWith(path));
      assert.equal(init?.method, "POST");
      requestBody = JSON.parse(String(init?.body));
      requestSignal = init?.signal ?? void 0;
      return new Promise((_resolve, reject) => {
        requestSignal?.addEventListener(
          "abort",
          () => reject(requestSignal?.reason),
          { once: true }
        );
      });
    };
    const pending = run(controller.signal);
    controller.abort();
    await assert.rejects(pending, { name: "AbortError" });
    assert.equal(requestSignal?.aborted, true);
    assert.deepEqual(requestBody, {
      text: "\u0986\u09AE\u09BF \u09B2\u09BF\u0996\u09BF\u0964",
      ...path === "/api/rewrite" ? { intent: "formal" } : {}
    });
  });
  test(`${path} discards a late result even if fetch ignores cancellation`, async (context) => {
    const controller = new AbortController();
    const originalFetch = globalThis.fetch;
    setApiBaseUrlOverride("https://writing.example.test");
    context.after(() => {
      globalThis.fetch = originalFetch;
      setApiBaseUrlOverride("");
    });
    globalThis.fetch = async () => {
      controller.abort();
      return Response.json({ result: { warnings: [] } });
    };
    await assert.rejects(run(controller.signal), { name: "AbortError" });
  });
}
test("buildCheckRequestBody returns clean JSON payload", () => {
  const quick = buildCheckRequestBody("\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964", {
    includeLLM: false,
    asyncLLM: false,
    mode: "fast",
    llmMode: "none"
  });
  assert.deepEqual(quick, {
    text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
    language: "bn",
    options: {
      includeLLM: false,
      asyncLLM: false,
      llmMode: "none",
      mode: "fast"
    }
  });
  const deep = buildCheckRequestBody("\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964", {
    includeLLM: true,
    asyncLLM: true,
    mode: "smart",
    llmMode: "review_candidates"
  });
  assert.equal(deep.options.mode, "smart");
  assert.equal(deep.options.llmMode, "review_candidates");
});
test("analyzeText surfaces backend 422/500 detail payloads", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () => new Response(
    JSON.stringify({
      error: "canonical_payload_validation_error"
    }),
    {
      status: 422,
      headers: { "content-type": "application/json" }
    }
  ));
  try {
    await assert.rejects(
      () => analyzeText({
        text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
        mode: "standard",
        personal_dictionary: [],
        user_id: "u1"
      }),
      /Backend failed: HTTP 422/
    );
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("analyzeText surfaces invalid backend JSON diagnostics", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () => new Response("not-json", {
    status: 200,
    headers: { "content-type": "application/json" }
  }));
  try {
    await assert.rejects(
      () => analyzeText({
        text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
        mode: "standard",
        personal_dictionary: [],
        user_id: "u1"
      }),
      /Backend JSON invalid/
    );
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("sendFeedback posts full payload to /api/feedback (not /api/events)", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async (url, init) => {
    calls.push({
      url: String(url),
      body: JSON.parse(String(init?.body ?? "{}"))
    });
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "content-type": "application/json" }
    });
  });
  const payload = {
    suggestion_id: "SUGG_42",
    action: "accepted",
    text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987",
    replacement: "\u0996\u09BE\u0987\u0964",
    feedback_key: "fbk-1",
    rule_id: "bn.rule",
    subtype: "grammar_error",
    source: "rule",
    original_text: "\u0996\u09BE\u0987",
    user_id: "u-1"
  };
  try {
    await sendFeedback(payload);
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
  assert.equal(calls.length, 1);
  assert.equal(calls[0]?.url, "https://api.example.test/api/feedback");
  assert.deepEqual(calls[0]?.body, payload);
});
test("deriveApiConfiguration keeps local fallback behind an explicit dev flag", () => {
  const config = deriveApiConfiguration({
    browserHostname: "shuddho-web-editor.vercel.app",
    configuredBaseUrl: "https://api.shuddho.example",
    storedBaseUrl: null,
    enableLocalFallback: true
  });
  assert.equal(config.backendAllowed, true);
  assert.equal(config.localFallbackEnabled, true);
});
test("fetchPreferences returns DEFAULT_PREFERENCES when /api/preferences returns 404", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () => new Response(JSON.stringify({ detail: "Not found" }), {
    status: 404,
    headers: { "content-type": "application/json" }
  }));
  try {
    const preferences = await fetchPreferences();
    assert.deepEqual(preferences, DEFAULT_PREFERENCES);
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("gatewayCheckToAnalyzeResponse fills runtime_warnings from backend warnings", () => {
  const response = gatewayCheckToAnalyzeResponse(
    {
      requestId: "req-1",
      language: "bn",
      normalizedText: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      warnings: ["corrector_missing"]
    },
    {
      text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      mode: "standard",
      personal_dictionary: [],
      user_id: "u1"
    }
  );
  assert.deepEqual(response.runtime_warnings, ["corrector_missing"]);
  assert.equal(response.sentence_count, 1);
});
test("gatewayCheckToAnalyzeResponse uses empty arrays when warnings and suggestions are missing", () => {
  const response = gatewayCheckToAnalyzeResponse(
    {
      requestId: "req-1",
      language: "bn",
      normalizedText: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964"
    },
    {
      text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      mode: "standard",
      personal_dictionary: [],
      user_id: "u1"
    }
  );
  assert.deepEqual(response.runtime_warnings, []);
  assert.deepEqual(response.suggestions, []);
});
test("readStoredApiBaseUrl ignores localhost override on deployed host", () => {
  const originalWindow = globalThis.window;
  const store = /* @__PURE__ */ new Map([
    ["shuddho-api-base-url", "http://127.0.0.1:4000"]
  ]);
  Object.defineProperty(globalThis, "window", {
    value: {
      location: { hostname: "shuddho-web-editor.vercel.app" },
      localStorage: {
        getItem: (key) => store.get(key) ?? null,
        setItem: (key, value) => store.set(key, value),
        removeItem: (key) => store.delete(key)
      }
    },
    configurable: true
  });
  try {
    assert.equal(readStoredApiBaseUrl(), null);
    assert.equal(store.has("shuddho-api-base-url"), false);
  } finally {
    Object.defineProperty(globalThis, "window", {
      value: originalWindow,
      configurable: true
    });
  }
});
test("buildCheckRequestBody includeLLM flags preserve deep review mode", () => {
  const quick = buildCheckRequestBody("\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964", { includeLLM: false });
  assert.equal(quick.options.includeLLM, false);
  assert.equal(quick.options.llmMode, "none");
  assert.equal(quick.options.mode, "fast");
  const deep = buildCheckRequestBody("\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964", { includeLLM: true });
  assert.equal(deep.options.includeLLM, true);
  assert.equal(deep.options.asyncLLM, false);
  assert.equal(deep.options.llmMode, "review_candidates");
  assert.equal(deep.options.mode, "smart");
});
test("check requests keep writing preferences separate from execution mode", () => {
  const body = buildCheckRequestBody(
    "Shuddho",
    { includeLLM: false },
    {
      user_id: "profile-a",
      personal_dictionary: ["Shuddho"],
      mode: "formal"
    }
  );
  assert.equal(body.userId, "profile-a");
  assert.deepEqual(body.personalDictionary, ["Shuddho"]);
  assert.equal(body.writingMode, "formal");
  assert.equal(body.options.mode, "fast");
});
test("preference requests use the active profile for reads and writes", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async (url, init) => {
    const body = JSON.parse(String(init?.body ?? "{}"));
    calls.push({ url: String(url), body });
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "content-type": "application/json" }
    });
  });
  try {
    const read = await getUserPreferences("profile a");
    const saved = await saveUserPreferences("profile-b", DEFAULT_PREFERENCES);
    assert.equal(read.user_id, "profile a");
    assert.equal(saved.user_id, "profile-b");
    assert.equal(
      calls[0]?.url,
      "https://api.example.test/api/preferences?user_id=profile%20a"
    );
    assert.equal(
      calls[1]?.url,
      "https://api.example.test/api/preferences?user_id=profile-b"
    );
    assert.equal(calls[1]?.body.user_id, "profile-b");
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("failed preference saves are reported instead of appearing successful", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  try {
    globalThis.fetch = (async () => new Response("unavailable", { status: 503 }));
    await assert.rejects(
      () => saveUserPreferences("profile-a", DEFAULT_PREFERENCES),
      /HTTP 503/
    );
    globalThis.fetch = (async () => new Response("not-json", { status: 200 }));
    await assert.rejects(
      () => saveUserPreferences("profile-a", DEFAULT_PREFERENCES),
      /invalid JSON/
    );
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("DeepSeek errors identify the active provider and keep local editing available", () => {
  for (const status of ["invalid_json", "invalid_schema", "network_error"]) {
    const message = friendlyLlmWarning({
      llm_provider: "deepseek",
      llm_status: status
    });
    assert.match(message ?? "", /DeepSeek/);
    assert.doesNotMatch(message ?? "", /Gemma/);
    assert.match(message ?? "", /local suggestions/);
  }
});
test("gatewayCheckToAnalyzeResponse preserves llm diagnostics", () => {
  const response = gatewayCheckToAnalyzeResponse(
    {
      normalizedText: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      warnings: ["gemma_timeout"],
      llm_requested: true,
      llm_attempted: true,
      llm_used: false,
      llm_status: "timeout",
      llm_provider: "gemma",
      llm_model: "gemma-4-26b-a4b-it",
      llm_response_mode: "json_schema",
      local_suggestion_count: 1,
      ai_suggestion_count: 0,
      rejected_ai_suggestion_count: 2,
      llm: { status: "timeout", error: "gemma_timeout" },
      diagnostics: { local: { suggestion_count: 1 } }
    },
    {
      text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      mode: "standard",
      personal_dictionary: [],
      user_id: "u1"
    }
  );
  assert.equal(response.llm_status, "timeout");
  assert.equal(response.llm_provider, "gemma");
  assert.equal(response.rejected_ai_suggestion_count, 2);
  assert.deepEqual(response.diagnostics?.llm, {
    status: "timeout",
    error: "gemma_timeout"
  });
});
test("friendlyLlmWarning maps precise provider-aware LLM statuses", () => {
  assert.equal(
    friendlyLlmWarning({ llm_status: "missing_key", llm_provider: "gemma" }),
    "AI review is not configured yet. You can keep using local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({ llm_status: "missing_key", llm_provider: "deepseek" }),
    "AI review is not configured yet. You can keep using local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({ llm_status: "timeout", llm_provider: "gemma" }),
    "AI review timed out; showing local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({
      llm_status: "unsupported_provider",
      llm_provider: "gemma",
      llm_model: "gemma-4-26b-a4b-it",
      warnings: ["gemma_model_id_suspicious_use_gemma_provider"]
    }),
    "AI review configuration needs attention. You can keep using local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({ llm_status: "rate_limited", llm_provider: "gemma" }),
    "AI provider rate limit/quota hit; showing local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({
      llm_status: "completed_empty",
      llm_provider: "gemma"
    }),
    "AI reviewed the text but found no extra high-confidence suggestions."
  );
  assert.equal(
    friendlyLlmWarning({
      llm_status: "completed_rejected",
      llm_provider: "gemma",
      rejected_ai_suggestion_count: 1
    }),
    "AI reviewed the text, but its suggestions were rejected by validation. Showing local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({
      llm_status: "completed_empty",
      llm_provider: "gemma",
      rejected_ai_suggestion_count: 1
    }),
    "AI reviewed the text, but its suggestions were rejected by validation. Showing local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({ llm_status: "invalid_json", llm_provider: "gemma" }),
    "Gemma returned malformed JSON, so Shuddho safely ignored it and kept local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({ llm_status: "invalid_schema", llm_provider: "gemma" }),
    "Gemma returned a response in the wrong format, so Shuddho safely kept local suggestions."
  );
});
test("friendlyLlmWarning explains local-only skipped LLM without treating it as provider failure", () => {
  assert.equal(
    friendlyLlmWarning({
      llm_requested: false,
      llm_status: "skipped",
      llm_provider: "gemma",
      llm: { skip_reason: "include_llm_false" }
    }),
    "AI review was not requested. Showing local suggestions."
  );
  assert.equal(
    friendlyLlmWarning({
      llm_requested: false,
      llm_status: "skipped",
      llm_provider: "gemma"
    }),
    "AI review was not requested. Showing local suggestions."
  );
});
test("checkBackendHealth treats HTTP 200 plus ok true as connected", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () => new Response(JSON.stringify({ ok: true, status: "ok" }), {
    status: 200,
    headers: { "content-type": "application/json" }
  }));
  try {
    const health = await checkBackendHealth();
    assert.equal(health.ok, true);
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("checkBackendHealth rejects HTTP 200 without ok true", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () => new Response(JSON.stringify({ ok: false, status: "degraded" }), {
    status: 200,
    headers: { "content-type": "application/json" }
  }));
  try {
    const health = await checkBackendHealth();
    assert.equal(health.ok, false);
    assert.match(health.message ?? "", /ok:true/);
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
test("GET /health request does not send Content-Type", async () => {
  const { getHealth: getHealth2 } = await Promise.resolve().then(() => (init_api(), api_exports));
  const originalFetch = globalThis.fetch;
  const seenHeaders = [];
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async (_url, init) => {
    seenHeaders.push(new Headers(init?.headers));
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "content-type": "application/json" }
    });
  });
  try {
    await getHealth2();
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
  assert.equal(seenHeaders[0].has("Content-Type"), false);
  assert.equal(seenHeaders[0].get("Accept"), "application/json");
});
test("POST /api/check sends JSON Content-Type", async () => {
  const originalFetch = globalThis.fetch;
  const seenHeaders = [];
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async (_url, init) => {
    seenHeaders.push(new Headers(init?.headers));
    return new Response(
      JSON.stringify({ suggestions: [], local_suggestion_count: 0 }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  });
  try {
    await analyzeText({
      text: "\u0986\u09AE\u09BF \u09AD\u09BE\u09A4 \u0996\u09BE\u0987\u0964",
      mode: "standard",
      personal_dictionary: [],
      user_id: "u1"
    });
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
  assert.equal(seenHeaders[0].get("Content-Type"), "application/json");
  assert.equal(seenHeaders[0].get("Accept"), "application/json");
});
test("analyzeText renders five local suggestions from HTTP 200 /api/check response", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  const sample = "\u0986\u09AE\u09BF \u09AC\u09BE\u0982\u09B2\u09BE \u09B2\u09BF\u0996\u09BF  \u0964\u0964 \u09AC\u09BE\u0982\u09B2\u09BE \u09AC\u09BE\u0982\u09B2\u09BE \u09AD\u09BE\u09B7\u09BE \u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 !!";
  globalThis.fetch = (async () => new Response(
    JSON.stringify({
      requestId: "req-local-five",
      language: "bn",
      normalizedText: sample,
      correctedText: "\u0986\u09AE\u09BF \u09AC\u09BE\u0982\u09B2\u09BE \u09B2\u09BF\u0996\u09BF\u0964 \u09AC\u09BE\u0982\u09B2\u09BE \u09AD\u09BE\u09B7\u09BE \u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0!",
      local_suggestion_count: 5,
      ai_suggestion_count: 0,
      llm_requested: false,
      llm_attempted: false,
      llm_status: "skipped",
      suggestions: [
        {
          id: "s1",
          rule_id: "spacing-before-dari",
          category: "punctuation",
          span_start: 13,
          span_end: 16,
          original_text: "  \u0964",
          replacement_options: ["\u0964"],
          explanation_bn: "Remove the extra space before `\u0964`",
          source: "rule",
          severity: "low"
        },
        {
          id: "s2",
          rule_id: "double-dari",
          category: "punctuation",
          span_start: 15,
          span_end: 17,
          original_text: "\u0964\u0964",
          replacement_options: ["\u0964"],
          explanation_bn: "Replace `\u0964\u0964` with `\u0964`",
          source: "rule",
          severity: "low"
        },
        {
          id: "s3",
          rule_id: "repeated-word",
          category: "grammar",
          span_start: 18,
          span_end: 29,
          original_text: "\u09AC\u09BE\u0982\u09B2\u09BE \u09AC\u09BE\u0982\u09B2\u09BE",
          replacement_options: ["\u09AC\u09BE\u0982\u09B2\u09BE"],
          explanation_bn: "Replace repeated `\u09AC\u09BE\u0982\u09B2\u09BE \u09AC\u09BE\u0982\u09B2\u09BE` with `\u09AC\u09BE\u0982\u09B2\u09BE`",
          source: "rule",
          severity: "medium"
        },
        {
          id: "s4",
          rule_id: "space-before-bang",
          category: "punctuation",
          span_start: 47,
          span_end: 49,
          original_text: " !",
          replacement_options: ["!"],
          explanation_bn: "Remove the space before `!`",
          source: "rule",
          severity: "low"
        },
        {
          id: "s5",
          rule_id: "double-bang",
          category: "punctuation",
          span_start: 48,
          span_end: 50,
          original_text: "!!",
          replacement_options: ["!"],
          explanation_bn: "Replace `!!` with `!`",
          source: "rule",
          severity: "low"
        }
      ],
      warnings: [],
      diagnostics: { http_status: 200 }
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  ));
  try {
    const result = await analyzeText(
      {
        text: sample,
        mode: "standard",
        personal_dictionary: [],
        user_id: "u1"
      },
      { includeLLM: false, asyncLLM: false, llmMode: "none", mode: "fast" }
    );
    assert.equal(result.suggestions.length, 5);
    assert.match(
      result.suggestions.map((s) => s.explanation_bn).join("\n"),
      /বাংলা বাংলা/
    );
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvaHR0cC9zcmMvZmV0Y2hXaXRoVGltZW91dC50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy93cml0aW5nLWVkaXRvci9zcmMvbGliL2FwaS9jb25maWd1cmF0aW9uLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL3dyaXRpbmctZWRpdG9yL3NyYy9saWIvc3VnZ2VzdGlvbkFkYXB0ZXIudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvd3JpdGluZy1lZGl0b3Ivc3JjL2xpYi9hbmFseXNpcy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy93cml0aW5nLWVkaXRvci9zcmMvbGliL2FwaS9jaGVjay1yZXNwb25zZS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy93cml0aW5nLWVkaXRvci9zcmMvbGliL2FwaS90cmFuc3BvcnQudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvd3JpdGluZy1lZGl0b3Ivc3JjL2xpYi9hcGkvY2hlY2tzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL3dyaXRpbmctZWRpdG9yL3NyYy9saWIvYXBpL2hlYWx0aC50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy93cml0aW5nLWVkaXRvci9zcmMvbGliL3ByZWZlcmVuY2VzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL3dyaXRpbmctZWRpdG9yL3NyYy9saWIvYXBpL3ByZWZlcmVuY2VzLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL3dyaXRpbmctZWRpdG9yL3NyYy9saWIvYXBpL3dyaXRpbmctdG9vbHMudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvd3JpdGluZy1lZGl0b3Ivc3JjL2xpYi9hcGkudHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvd3JpdGluZy1lZGl0b3Ivc3JjL2xpYi9hcGkudGVzdC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiZXhwb3J0IGNvbnN0IERFRkFVTFRfUkVRVUVTVF9USU1FT1VUX01TID0gMTUwMDA7XG5leHBvcnQgY29uc3QgSEVBTFRIX1JFUVVFU1RfVElNRU9VVF9NUyA9IDIwMDAwO1xuZXhwb3J0IGNvbnN0IEdSQU1NQVJfQ0hFQ0tfVElNRU9VVF9NUyA9IDMwMDAwO1xuZXhwb3J0IGNvbnN0IEFJX1JFVklFV19USU1FT1VUX01TID0gNjAwMDA7XG5cbmV4cG9ydCBjbGFzcyBGZXRjaFRpbWVvdXRFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgcmVhZG9ubHkgZnJpZW5kbHkgPSB0cnVlO1xuICByZWFkb25seSB0aW1lb3V0TXM6IG51bWJlcjtcblxuICBjb25zdHJ1Y3Rvcih0aW1lb3V0TXM6IG51bWJlcikge1xuICAgIHN1cGVyKFwiUmVxdWVzdCB0aW1lZCBvdXQuIFBsZWFzZSB0cnkgYWdhaW4gb3IgY2hlY2sgYmFja2VuZCBkZXBsb3ltZW50LlwiKTtcbiAgICB0aGlzLm5hbWUgPSBcIkZldGNoVGltZW91dEVycm9yXCI7XG4gICAgdGhpcy50aW1lb3V0TXMgPSB0aW1lb3V0TXM7XG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZldGNoV2l0aFRpbWVvdXQoXG4gIHVybDogc3RyaW5nLFxuICBvcHRpb25zOiBSZXF1ZXN0SW5pdCA9IHt9LFxuICB0aW1lb3V0TXMgPSBERUZBVUxUX1JFUVVFU1RfVElNRU9VVF9NUyxcbik6IFByb21pc2U8UmVzcG9uc2U+IHtcbiAgcmV0dXJuIGNvbnN1bWVSZXNwb25zZVdpdGhUaW1lb3V0KFxuICAgIHVybCxcbiAgICBvcHRpb25zLFxuICAgIHRpbWVvdXRNcyxcbiAgICBhc3luYyAocmVzcG9uc2UpID0+IHtcbiAgICAgIC8vIEJ1ZmZlcmVkIGNhbGxlcnMgbmVlZCB0aGUgZGVhZGxpbmUgdG8gY292ZXIgdGhlIHdob2xlIGJvZHkgYW5kIHN0aWxsXG4gICAgICAvLyBleHBlY3QgdGhlIG9yaWdpbmFsIHJlc3BvbnNlIHRvIGJlIGF2YWlsYWJsZSBmb3IgdGhlaXIgb3duIGRlY29kaW5nLlxuICAgICAgYXdhaXQgcmVzcG9uc2UuY2xvbmUoKS5hcnJheUJ1ZmZlcigpO1xuICAgICAgcmV0dXJuIHJlc3BvbnNlO1xuICAgIH0sXG4gICk7XG59XG5cbi8qKiBLZWVwcyB0aGUgZGVhZGxpbmUgYWN0aXZlIHdoaWxlIGEgY2FsbGVyIGNvbnN1bWVzIHRoZSByZXNwb25zZS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjb25zdW1lUmVzcG9uc2VXaXRoVGltZW91dDxUPihcbiAgdXJsOiBzdHJpbmcsXG4gIG9wdGlvbnM6IFJlcXVlc3RJbml0LFxuICB0aW1lb3V0TXM6IG51bWJlcixcbiAgY29uc3VtZTogKHJlc3BvbnNlOiBSZXNwb25zZSwgc2lnbmFsOiBBYm9ydFNpZ25hbCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBjb25zdCB0aW1lb3V0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgdGltZW91dElkID0gZ2xvYmFsVGhpcy5zZXRUaW1lb3V0KFxuICAgICgpID0+IHRpbWVvdXRDb250cm9sbGVyLmFib3J0KCksXG4gICAgdGltZW91dE1zLFxuICApO1xuICBjb25zdCB1cHN0cmVhbVNpZ25hbCA9IG9wdGlvbnMuc2lnbmFsO1xuXG4gIGlmICh1cHN0cmVhbVNpZ25hbD8uYWJvcnRlZCkge1xuICAgIGdsb2JhbFRoaXMuY2xlYXJUaW1lb3V0KHRpbWVvdXRJZCk7XG4gICAgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbihcIlRoZSBvcGVyYXRpb24gd2FzIGFib3J0ZWQuXCIsIFwiQWJvcnRFcnJvclwiKTtcbiAgfVxuXG4gIGNvbnN0IGFib3J0RnJvbVVwc3RyZWFtID0gKCkgPT4gdGltZW91dENvbnRyb2xsZXIuYWJvcnQoKTtcbiAgdXBzdHJlYW1TaWduYWw/LmFkZEV2ZW50TGlzdGVuZXIoXCJhYm9ydFwiLCBhYm9ydEZyb21VcHN0cmVhbSwgeyBvbmNlOiB0cnVlIH0pO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwsIHtcbiAgICAgIC4uLm9wdGlvbnMsXG4gICAgICBzaWduYWw6IHRpbWVvdXRDb250cm9sbGVyLnNpZ25hbCxcbiAgICB9KTtcbiAgICByZXR1cm4gYXdhaXQgY29uc3VtZShyZXNwb25zZSwgdGltZW91dENvbnRyb2xsZXIuc2lnbmFsKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBpZiAodGltZW91dENvbnRyb2xsZXIuc2lnbmFsLmFib3J0ZWQgJiYgIXVwc3RyZWFtU2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgICB0aHJvdyBuZXcgRmV0Y2hUaW1lb3V0RXJyb3IodGltZW91dE1zKTtcbiAgICB9XG4gICAgdGhyb3cgZXJyb3I7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5jbGVhclRpbWVvdXQodGltZW91dElkKTtcbiAgICB1cHN0cmVhbVNpZ25hbD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsIGFib3J0RnJvbVVwc3RyZWFtKTtcbiAgfVxufVxuIiwgImNvbnN0IERFRkFVTFRfTE9DQUxfQVBJX0JBU0VfVVJMID0gXCJodHRwOi8vMTI3LjAuMC4xOjQwMDBcIjtcbi8vIFZlcmNlbCByZXdyaXRlcyB0aGlzIHNhbWUtb3JpZ2luIHByZWZpeCB0byB0aGUgUmVuZGVyIEFQSS4gIEtlZXBpbmcgYVxuLy8gcHJvZHVjdGlvbi1zYWZlIGRlZmF1bHQgbWVhbnMgYSBtaXNzaW5nIGJ1aWxkLXRpbWUgVklURV9BUElfQkFTRV9VUkwgbm9cbi8vIGxvbmdlciBkaXNhYmxlcyB0aGUgZWRpdG9yLCBhbmQgYnJvd3NlciBDT1JTIHBvbGljeSBpcyBhdm9pZGVkIGVudGlyZWx5LlxuY29uc3QgREVGQVVMVF9QUk9EVUNUSU9OX0FQSV9CQVNFX1VSTCA9IFwiL2JhY2tlbmRcIjtcbmNvbnN0IEFQSV9CQVNFX1VSTF9TVE9SQUdFX0tFWSA9IFwic2h1ZGRoby1hcGktYmFzZS11cmxcIjtcblxuZXhwb3J0IGludGVyZmFjZSBBcGlDb25maWd1cmF0aW9uU3RhdGUge1xuICBhcGlCYXNlVXJsOiBzdHJpbmc7XG4gIHNvdXJjZTogXCJkZWZhdWx0X2xvY2FsXCIgfCBcInNhbWVfb3JpZ2luX3Byb3h5XCIgfCBcImVudmlyb25tZW50XCIgfCBcIm92ZXJyaWRlXCI7XG4gIGFwaUJhc2VVcmxTb3VyY2U6XG4gICAgXCJkZWZhdWx0X2xvY2FsXCIgfCBcInNhbWVfb3JpZ2luX3Byb3h5XCIgfCBcImVudmlyb25tZW50XCIgfCBcIm92ZXJyaWRlXCI7XG4gIGVudkFwaUJhc2VVcmxQcmVzZW50OiBib29sZWFuO1xuICBsb2NhbFN0b3JhZ2VPdmVycmlkZVByZXNlbnQ6IGJvb2xlYW47XG4gIGxvY2FsU3RvcmFnZU92ZXJyaWRlSWdub3JlZDogYm9vbGVhbjtcbiAgaXNMb2NhbEJyb3dzZXJPcmlnaW46IGJvb2xlYW47XG4gIGlzUHJvZHVjdGlvbkJ1aWxkOiBib29sZWFuO1xuICB0YXJnZXRzTG9jYWxob3N0OiBib29sZWFuO1xuICBoYXJkV2FybmluZzogc3RyaW5nIHwgbnVsbDtcbiAgYmFja2VuZEFsbG93ZWQ6IGJvb2xlYW47XG4gIGxvY2FsRmFsbGJhY2tFbmFibGVkOiBib29sZWFuO1xufVxuXG5sZXQgYXBpQ29uZmlndXJhdGlvbiA9IHJlc29sdmVBcGlDb25maWd1cmF0aW9uKCk7XG5cbmV4cG9ydCBmdW5jdGlvbiBkZXJpdmVBcGlDb25maWd1cmF0aW9uKGFyZ3M6IHtcbiAgY29uZmlndXJlZEJhc2VVcmw/OiBzdHJpbmcgfCBudWxsO1xuICBzdG9yZWRCYXNlVXJsPzogc3RyaW5nIHwgbnVsbDtcbiAgYnJvd3Nlckhvc3RuYW1lPzogc3RyaW5nIHwgbnVsbDtcbiAgZW5hYmxlTG9jYWxGYWxsYmFjaz86IGJvb2xlYW4gfCBudWxsO1xuICBpc1Byb2R1Y3Rpb25CdWlsZD86IGJvb2xlYW4gfCBudWxsO1xuICBhbGxvd0xvY2FsU3RvcmFnZU92ZXJyaWRlPzogYm9vbGVhbiB8IG51bGw7XG59KTogQXBpQ29uZmlndXJhdGlvblN0YXRlIHtcbiAgY29uc3Qge1xuICAgIGNvbmZpZ3VyZWRCYXNlVXJsLFxuICAgIHN0b3JlZEJhc2VVcmwsXG4gICAgYnJvd3Nlckhvc3RuYW1lLFxuICAgIGVuYWJsZUxvY2FsRmFsbGJhY2ssXG4gICAgaXNQcm9kdWN0aW9uQnVpbGQsXG4gIH0gPSBhcmdzO1xuICBjb25zdCBpc0xvY2FsT3JpZ2luID0gaXNMb2NhbEJyb3dzZXJPcmlnaW4oYnJvd3Nlckhvc3RuYW1lKTtcbiAgY29uc3QgaXNQcm9kID0gQm9vbGVhbihpc1Byb2R1Y3Rpb25CdWlsZCk7XG4gIGNvbnN0IGNvbmZpZ3VyZWRWYWx1ZSA9IGNvbmZpZ3VyZWRCYXNlVXJsPy50cmltKCkgfHwgbnVsbDtcbiAgY29uc3Qgc3RvcmVkVmFsdWUgPSBzdG9yZWRCYXNlVXJsPy50cmltKCkgfHwgbnVsbDtcbiAgY29uc3Qgbm9ybWFsaXplZFN0b3JlZFZhbHVlID0gc3RvcmVkVmFsdWVcbiAgICA/IG5vcm1hbGl6ZUFwaUJhc2VVcmwoc3RvcmVkVmFsdWUpXG4gICAgOiBudWxsO1xuICBjb25zdCBlbnZBcGlCYXNlVXJsUHJlc2VudCA9IEJvb2xlYW4oY29uZmlndXJlZFZhbHVlKTtcbiAgY29uc3QgbG9jYWxTdG9yYWdlT3ZlcnJpZGVQcmVzZW50ID0gQm9vbGVhbihzdG9yZWRWYWx1ZSk7XG4gIC8vIFByb2R1Y3Rpb24gZGVwbG95bWVudHMgbXVzdCBhbHdheXMgdXNlIHRoZSBjb25maWd1cmVkIGJhY2tlbmQgVVJMLlxuICAvLyBBIHN0YWxlIGxvY2FsU3RvcmFnZSBvdmVycmlkZSBmcm9tIGEgcHJldmlvdXMgZGVidWcgc2Vzc2lvbiBjYW4gb3RoZXJ3aXNlXG4gIC8vIHBpbiB0aGUgVmVyY2VsIGFwcCB0byBhbiBvbGQgYmFja2VuZCBhbmQgbWFrZSAvYXBpL2NoZWNrIGxvb2sgdW5hdmFpbGFibGUuXG4gIGNvbnN0IHN0b3JlZFZhbHVlQ2FuT3ZlcnJpZGUgPSBCb29sZWFuKFxuICAgIG5vcm1hbGl6ZWRTdG9yZWRWYWx1ZSAmJlxuICAgICFpc1Byb2QgJiZcbiAgICAhKGlzTG9jYWxBcGlCYXNlVXJsKG5vcm1hbGl6ZWRTdG9yZWRWYWx1ZSkgJiYgIWlzTG9jYWxPcmlnaW4pLFxuICApO1xuICBjb25zdCBsb2NhbFN0b3JhZ2VPdmVycmlkZUlnbm9yZWQgPSBCb29sZWFuKFxuICAgIHN0b3JlZFZhbHVlICYmICFzdG9yZWRWYWx1ZUNhbk92ZXJyaWRlICYmIChpc1Byb2QgfHwgY29uZmlndXJlZFZhbHVlKSxcbiAgKTtcbiAgY29uc3QgcmF3QmFzZVVybCA9IHN0b3JlZFZhbHVlQ2FuT3ZlcnJpZGVcbiAgICA/IHN0b3JlZFZhbHVlIVxuICAgIDogKGNvbmZpZ3VyZWRWYWx1ZSA/P1xuICAgICAgKGlzUHJvZCA/IERFRkFVTFRfUFJPRFVDVElPTl9BUElfQkFTRV9VUkwgOiBERUZBVUxUX0xPQ0FMX0FQSV9CQVNFX1VSTCkpO1xuICBjb25zdCBzb3VyY2UgPSBzdG9yZWRWYWx1ZUNhbk92ZXJyaWRlXG4gICAgPyBcIm92ZXJyaWRlXCJcbiAgICA6IGNvbmZpZ3VyZWRWYWx1ZVxuICAgICAgPyBcImVudmlyb25tZW50XCJcbiAgICAgIDogaXNQcm9kXG4gICAgICAgID8gXCJzYW1lX29yaWdpbl9wcm94eVwiXG4gICAgICAgIDogXCJkZWZhdWx0X2xvY2FsXCI7XG4gIGNvbnN0IGFwaUJhc2VVcmwgPSBub3JtYWxpemVBcGlCYXNlVXJsKHJhd0Jhc2VVcmwpO1xuICBjb25zdCB0YXJnZXRzTG9jYWxob3N0ID0gaXNMb2NhbEFwaUJhc2VVcmwoYXBpQmFzZVVybCk7XG4gIGNvbnN0IGxvY2FsRmFsbGJhY2tFbmFibGVkID0gQm9vbGVhbihlbmFibGVMb2NhbEZhbGxiYWNrKTtcbiAgY29uc3QgaGFyZFdhcm5pbmcgPVxuICAgICFpc0xvY2FsT3JpZ2luICYmIHRhcmdldHNMb2NhbGhvc3RcbiAgICAgID8gXCJUaGlzIGRlcGxveWVkIGVkaXRvciBpcyBzdGlsbCBwb2ludGluZyB0byBsb2NhbGhvc3QuIFVzZSBhIHB1YmxpYyBIVFRQUyBiYWNrZW5kIFVSTC5cIlxuICAgICAgOiBudWxsO1xuXG4gIHJldHVybiB7XG4gICAgYXBpQmFzZVVybCxcbiAgICBzb3VyY2UsXG4gICAgYXBpQmFzZVVybFNvdXJjZTogc291cmNlLFxuICAgIGVudkFwaUJhc2VVcmxQcmVzZW50LFxuICAgIGxvY2FsU3RvcmFnZU92ZXJyaWRlUHJlc2VudCxcbiAgICBsb2NhbFN0b3JhZ2VPdmVycmlkZUlnbm9yZWQsXG4gICAgaXNMb2NhbEJyb3dzZXJPcmlnaW46IGlzTG9jYWxPcmlnaW4sXG4gICAgaXNQcm9kdWN0aW9uQnVpbGQ6IGlzUHJvZCxcbiAgICB0YXJnZXRzTG9jYWxob3N0LFxuICAgIGhhcmRXYXJuaW5nLFxuICAgIGJhY2tlbmRBbGxvd2VkOiBoYXJkV2FybmluZyA9PT0gbnVsbCAmJiBhcGlCYXNlVXJsLmxlbmd0aCA+IDAsXG4gICAgbG9jYWxGYWxsYmFja0VuYWJsZWQsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRBcGlCYXNlVXJsKCk6IHN0cmluZyB7XG4gIGlmIChhcGlDb25maWd1cmF0aW9uLmlzUHJvZHVjdGlvbkJ1aWxkICYmIGFwaUNvbmZpZ3VyYXRpb24uaGFyZFdhcm5pbmcpIHtcbiAgICBjb25zb2xlLndhcm4oYXBpQ29uZmlndXJhdGlvbi5oYXJkV2FybmluZyk7XG4gIH1cbiAgcmV0dXJuIGFwaUNvbmZpZ3VyYXRpb24uYXBpQmFzZVVybDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEFwaUNvbmZpZ3VyYXRpb24oKTogQXBpQ29uZmlndXJhdGlvblN0YXRlIHtcbiAgcmV0dXJuIGFwaUNvbmZpZ3VyYXRpb247XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUobmV4dEJhc2VVcmw6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IHRyaW1tZWRWYWx1ZSA9IG5leHRCYXNlVXJsLnRyaW0oKTtcbiAgaWYgKHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBpZiAodHJpbW1lZFZhbHVlKSB7XG4gICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oQVBJX0JBU0VfVVJMX1NUT1JBR0VfS0VZLCB0cmltbWVkVmFsdWUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oQVBJX0JBU0VfVVJMX1NUT1JBR0VfS0VZKTtcbiAgICB9XG4gICAgYXBpQ29uZmlndXJhdGlvbiA9IHJlc29sdmVBcGlDb25maWd1cmF0aW9uKCk7XG4gIH0gZWxzZSB7XG4gICAgYXBpQ29uZmlndXJhdGlvbiA9IGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgICAgY29uZmlndXJlZEJhc2VVcmw6IHJlYWRDb25maWd1cmVkQmFzZVVybCgpLFxuICAgICAgc3RvcmVkQmFzZVVybDogdHJpbW1lZFZhbHVlIHx8IG51bGwsXG4gICAgICBicm93c2VySG9zdG5hbWU6IHJlYWRCcm93c2VySG9zdG5hbWUoKSxcbiAgICAgIGVuYWJsZUxvY2FsRmFsbGJhY2s6IHJlYWRMb2NhbEZhbGxiYWNrRmxhZygpLFxuICAgICAgaXNQcm9kdWN0aW9uQnVpbGQ6IHJlYWRQcm9kdWN0aW9uRmxhZygpLFxuICAgICAgYWxsb3dMb2NhbFN0b3JhZ2VPdmVycmlkZTogcmVhZEFwaU92ZXJyaWRlRGVidWdGbGFnKCksXG4gICAgfSk7XG4gIH1cbiAgcmV0dXJuIGFwaUNvbmZpZ3VyYXRpb24uYXBpQmFzZVVybDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyQXBpQmFzZVVybE92ZXJyaWRlKCk6IHN0cmluZyB7XG4gIGlmICh0eXBlb2Ygd2luZG93ICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKEFQSV9CQVNFX1VSTF9TVE9SQUdFX0tFWSk7XG4gIH1cblxuICBhcGlDb25maWd1cmF0aW9uID0gcmVzb2x2ZUFwaUNvbmZpZ3VyYXRpb24oKTtcbiAgcmV0dXJuIGFwaUNvbmZpZ3VyYXRpb24uYXBpQmFzZVVybDtcbn1cblxuZnVuY3Rpb24gcmVzb2x2ZUFwaUNvbmZpZ3VyYXRpb24oKTogQXBpQ29uZmlndXJhdGlvblN0YXRlIHtcbiAgcmV0dXJuIGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgIGNvbmZpZ3VyZWRCYXNlVXJsOiByZWFkQ29uZmlndXJlZEJhc2VVcmwoKSxcbiAgICBzdG9yZWRCYXNlVXJsOiByZWFkU3RvcmVkQXBpQmFzZVVybCgpLFxuICAgIGJyb3dzZXJIb3N0bmFtZTogcmVhZEJyb3dzZXJIb3N0bmFtZSgpLFxuICAgIGVuYWJsZUxvY2FsRmFsbGJhY2s6IHJlYWRMb2NhbEZhbGxiYWNrRmxhZygpLFxuICAgIGlzUHJvZHVjdGlvbkJ1aWxkOiByZWFkUHJvZHVjdGlvbkZsYWcoKSxcbiAgICBhbGxvd0xvY2FsU3RvcmFnZU92ZXJyaWRlOiByZWFkQXBpT3ZlcnJpZGVEZWJ1Z0ZsYWcoKSxcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRDb25maWd1cmVkQmFzZVVybCgpOiBzdHJpbmcgfCBudWxsIHtcbiAgY29uc3QgaW1wb3J0TWV0YUVudiA9XG4gICAgKGltcG9ydC5tZXRhIGFzIEltcG9ydE1ldGEgJiB7IGVudj86IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IHVuZGVmaW5lZD4gfSlcbiAgICAgIC5lbnYgPz8ge307XG4gIGNvbnN0IGNvbmZpZ3VyZWRCYXNlVXJsID0gaW1wb3J0TWV0YUVudi5WSVRFX0FQSV9CQVNFX1VSTDtcbiAgcmV0dXJuIGNvbmZpZ3VyZWRCYXNlVXJsPy50cmltKCkgfHwgbnVsbDtcbn1cblxuZnVuY3Rpb24gcmVhZFByb2R1Y3Rpb25GbGFnKCk6IGJvb2xlYW4ge1xuICBjb25zdCBpbXBvcnRNZXRhRW52ID1cbiAgICAoXG4gICAgICBpbXBvcnQubWV0YSBhcyBJbXBvcnRNZXRhICYge1xuICAgICAgICBlbnY/OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBib29sZWFuIHwgdW5kZWZpbmVkPjtcbiAgICAgIH1cbiAgICApLmVudiA/PyB7fTtcbiAgcmV0dXJuIGltcG9ydE1ldGFFbnYuUFJPRCA9PT0gdHJ1ZSB8fCBTdHJpbmcoaW1wb3J0TWV0YUVudi5QUk9EKSA9PT0gXCJ0cnVlXCI7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbEZhbGxiYWNrRmxhZygpOiBib29sZWFuIHtcbiAgcmV0dXJuIHJlYWRWaXRlQm9vbGVhbihcIlZJVEVfRU5BQkxFX0xPQ0FMX0ZBTExCQUNLXCIsIGZhbHNlKTtcbn1cblxuZnVuY3Rpb24gcmVhZEFwaU92ZXJyaWRlRGVidWdGbGFnKCk6IGJvb2xlYW4ge1xuICAvLyBLZXB0IGZvciBjb21wYXRpYmlsaXR5IHdpdGggdGVzdHMvY2FsbGVycyBvZiBkZXJpdmVBcGlDb25maWd1cmF0aW9uLCBidXRcbiAgLy8gZGVyaXZlQXBpQ29uZmlndXJhdGlvbiBpbnRlbnRpb25hbGx5IGlnbm9yZXMgb3ZlcnJpZGVzIGluIHByb2R1Y3Rpb24uXG4gIGlmIChyZWFkUHJvZHVjdGlvbkZsYWcoKSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAocmVhZFZpdGVCb29sZWFuKFwiVklURV9BTExPV19BUElfQkFTRV9VUkxfT1ZFUlJJREVcIiwgZmFsc2UpKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShcInNodWRkaG8td2ViLWVkaXRvci1kZWJ1Z1wiKSA9PT0gXCIxXCI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWFkVml0ZUJvb2xlYW4oa2V5OiBzdHJpbmcsIGZhbGxiYWNrOiBib29sZWFuKTogYm9vbGVhbiB7XG4gIGNvbnN0IGltcG9ydE1ldGFFbnYgPVxuICAgIChcbiAgICAgIGltcG9ydC5tZXRhIGFzIEltcG9ydE1ldGEgJiB7XG4gICAgICAgIGVudj86IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IGJvb2xlYW4gfCB1bmRlZmluZWQ+O1xuICAgICAgfVxuICAgICkuZW52ID8/IHt9O1xuICBjb25zdCByYXdWYWx1ZSA9IGltcG9ydE1ldGFFbnZba2V5XTtcbiAgaWYgKHR5cGVvZiByYXdWYWx1ZSA9PT0gXCJib29sZWFuXCIpIHtcbiAgICByZXR1cm4gcmF3VmFsdWU7XG4gIH1cbiAgaWYgKFxuICAgIHJhd1ZhbHVlID09PSB1bmRlZmluZWQgfHxcbiAgICByYXdWYWx1ZSA9PT0gbnVsbCB8fFxuICAgIFN0cmluZyhyYXdWYWx1ZSkudHJpbSgpID09PSBcIlwiXG4gICkge1xuICAgIHJldHVybiBmYWxsYmFjaztcbiAgfVxuICBjb25zdCBub3JtYWxpemVkID0gU3RyaW5nKHJhd1ZhbHVlKS50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgaWYgKFtcIjFcIiwgXCJ0cnVlXCIsIFwieWVzXCIsIFwib25cIl0uaW5jbHVkZXMobm9ybWFsaXplZCkpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBpZiAoW1wiMFwiLCBcImZhbHNlXCIsIFwibm9cIiwgXCJvZmZcIl0uaW5jbHVkZXMobm9ybWFsaXplZCkpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIGZhbGxiYWNrO1xufVxuXG5mdW5jdGlvbiByZWFkQnJvd3Nlckhvc3RuYW1lKCk6IHN0cmluZyB8IG51bGwge1xuICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIHJldHVybiB3aW5kb3cubG9jYXRpb24uaG9zdG5hbWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWFkU3RvcmVkQXBpQmFzZVVybCgpOiBzdHJpbmcgfCBudWxsIHtcbiAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGNvbnN0IHN0b3JlZFZhbHVlID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKEFQSV9CQVNFX1VSTF9TVE9SQUdFX0tFWSk7XG4gIGlmICghc3RvcmVkVmFsdWUpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGNvbnN0IHRyaW1tZWRWYWx1ZSA9IHN0b3JlZFZhbHVlLnRyaW0oKTtcbiAgaWYgKCF0cmltbWVkVmFsdWUpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGNvbnN0IG5vcm1hbGl6ZWQgPSBub3JtYWxpemVBcGlCYXNlVXJsKHRyaW1tZWRWYWx1ZSk7XG4gIGNvbnN0IGJyb3dzZXJIb3N0bmFtZSA9IHJlYWRCcm93c2VySG9zdG5hbWUoKTtcblxuICBpZiAoIWlzTG9jYWxCcm93c2VyT3JpZ2luKGJyb3dzZXJIb3N0bmFtZSkgJiYgaXNMb2NhbEFwaUJhc2VVcmwobm9ybWFsaXplZCkpIHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oQVBJX0JBU0VfVVJMX1NUT1JBR0VfS0VZKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHJldHVybiB0cmltbWVkVmFsdWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0xvY2FsQnJvd3Nlck9yaWdpbihcbiAgaG9zdG5hbWU6IHN0cmluZyB8IG51bGwgfCB1bmRlZmluZWQsXG4pOiBib29sZWFuIHtcbiAgaWYgKCFob3N0bmFtZSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gL14obG9jYWxob3N0fDEyN1xcLjBcXC4wXFwuMSkkL2kudGVzdChob3N0bmFtZSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0xvY2FsQXBpQmFzZVVybChiYXNlVXJsOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIC9eaHR0cHM/OlxcL1xcLyhsb2NhbGhvc3R8MTI3XFwuMFxcLjBcXC4xKSg6XFxkKyk/JC9pLnRlc3QoYmFzZVVybCk7XG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZUFwaUJhc2VVcmwocmF3QmFzZVVybDogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgdHJpbW1lZFZhbHVlID0gcmF3QmFzZVVybC50cmltKCk7XG4gIGlmICghdHJpbW1lZFZhbHVlKSB7XG4gICAgcmV0dXJuIFwiXCI7XG4gIH1cblxuICBpZiAoL15bYS16XSs6XFwvXFwvL2kudGVzdCh0cmltbWVkVmFsdWUpIHx8IHRyaW1tZWRWYWx1ZS5zdGFydHNXaXRoKFwiL1wiKSkge1xuICAgIHJldHVybiB0cmltbWVkVmFsdWUucmVwbGFjZSgvXFwvKyQvLCBcIlwiKTtcbiAgfVxuXG4gIGlmICgvXihsb2NhbGhvc3R8MTI3XFwuMFxcLjBcXC4xKSg6XFxkKyk/JC9pLnRlc3QodHJpbW1lZFZhbHVlKSkge1xuICAgIHJldHVybiBgaHR0cDovLyR7dHJpbW1lZFZhbHVlfWAucmVwbGFjZSgvXFwvKyQvLCBcIlwiKTtcbiAgfVxuXG4gIHJldHVybiBgaHR0cHM6Ly8ke3RyaW1tZWRWYWx1ZX1gLnJlcGxhY2UoL1xcLyskLywgXCJcIik7XG59XG4iLCAiaW1wb3J0IHR5cGUge1xuICBTdWdnZXN0aW9uLFxuICBTdWdnZXN0aW9uQ2F0ZWdvcnksXG4gIFN1Z2dlc3Rpb25TZXZlcml0eSxcbiAgU3VnZ2VzdGlvblNvdXJjZSxcbn0gZnJvbSBcIkBzaGFyZWQvc2NoZW1hcy9jb250cmFjdHNcIjtcblxuZnVuY3Rpb24gYXNSZWNvcmQodmFsdWU6IHVua25vd24pOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGwge1xuICByZXR1cm4gdmFsdWUgJiYgdHlwZW9mIHZhbHVlID09PSBcIm9iamVjdFwiXG4gICAgPyAodmFsdWUgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgOiBudWxsO1xufVxuXG5mdW5jdGlvbiBzdHJpbmdWYWx1ZSh2YWx1ZTogdW5rbm93biwgZmFsbGJhY2sgPSBcIlwiKTogc3RyaW5nIHtcbiAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIiA/IHZhbHVlIDogZmFsbGJhY2s7XG59XG5cbmZ1bmN0aW9uIG51bWJlclZhbHVlKHZhbHVlOiB1bmtub3duKTogbnVtYmVyIHwgbnVsbCB7XG4gIHJldHVybiB0eXBlb2YgdmFsdWUgPT09IFwibnVtYmVyXCIgJiYgTnVtYmVyLmlzU2FmZUludGVnZXIodmFsdWUpXG4gICAgPyB2YWx1ZVxuICAgIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gc3RyaW5nQXJyYXkodmFsdWU6IHVua25vd24pOiBzdHJpbmdbXSB7XG4gIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKVxuICAgID8gdmFsdWUuZmlsdGVyKChpdGVtKTogaXRlbSBpcyBzdHJpbmcgPT4gdHlwZW9mIGl0ZW0gPT09IFwic3RyaW5nXCIpXG4gICAgOiBbXTtcbn1cblxuZnVuY3Rpb24gbm9ybWFsaXplQ2F0ZWdvcnkodmFsdWU6IHVua25vd24pOiBTdWdnZXN0aW9uQ2F0ZWdvcnkge1xuICBjb25zdCByYXcgPSBzdHJpbmdWYWx1ZSh2YWx1ZSkudG9Mb3dlckNhc2UoKTtcbiAgaWYgKFxuICAgIFtcbiAgICAgIFwic3BlbGxpbmdcIixcbiAgICAgIFwiZ3JhbW1hclwiLFxuICAgICAgXCJwdW5jdHVhdGlvblwiLFxuICAgICAgXCJzcGFjaW5nXCIsXG4gICAgICBcInJlZ2lzdGVyXCIsXG4gICAgICBcImNsYXJpdHlcIixcbiAgICAgIFwic3R5bGVcIixcbiAgICAgIFwicmV3cml0ZV9vbmx5XCIsXG4gICAgXS5pbmNsdWRlcyhyYXcpXG4gICkge1xuICAgIHJldHVybiByYXcgYXMgU3VnZ2VzdGlvbkNhdGVnb3J5O1xuICB9XG4gIGlmIChyYXcgPT09IFwiZmx1ZW5jeVwiIHx8IHJhdyA9PT0gXCJ3b3JkX2Nob2ljZVwiKSByZXR1cm4gXCJjbGFyaXR5XCI7XG4gIHJldHVybiBcImdyYW1tYXJcIjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG5vcm1hbGl6ZUdhdGV3YXlTdWdnZXN0aW9uU291cmNlKFxuICBzb3VyY2U6IHVua25vd24sXG4pOiBTdWdnZXN0aW9uU291cmNlIHtcbiAgaWYgKFxuICAgIHNvdXJjZSA9PT0gXCJydWxlXCIgfHxcbiAgICBzb3VyY2UgPT09IFwic3BlbGxcIiB8fFxuICAgIHNvdXJjZSA9PT0gXCJtb2RlbFwiIHx8XG4gICAgc291cmNlID09PSBcImh5YnJpZFwiIHx8XG4gICAgc291cmNlID09PSBcImRlbW9fZml4dHVyZVwiXG4gIClcbiAgICByZXR1cm4gc291cmNlO1xuICBpZiAoc291cmNlID09PSBcIm1sXCIgfHwgc291cmNlID09PSBcImFpXCIpIHJldHVybiBcIm1vZGVsXCI7XG4gIHJldHVybiBcInJ1bGVcIjtcbn1cblxuZnVuY3Rpb24gbm9ybWFsaXplU2V2ZXJpdHkodmFsdWU6IHVua25vd24pOiBTdWdnZXN0aW9uU2V2ZXJpdHkge1xuICByZXR1cm4gdmFsdWUgPT09IFwibWVkaXVtXCIgfHwgdmFsdWUgPT09IFwiaGlnaFwiIHx8IHZhbHVlID09PSBcImxvd1wiXG4gICAgPyB2YWx1ZVxuICAgIDogXCJsb3dcIjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFJlcGxhY2VtZW50T3B0aW9ucyhzdWdnZXN0aW9uOiB1bmtub3duKTogc3RyaW5nW10ge1xuICBjb25zdCByZWNvcmQgPSBhc1JlY29yZChzdWdnZXN0aW9uKTtcbiAgaWYgKCFyZWNvcmQpIHJldHVybiBbXTtcbiAgY29uc3QgY2FtZWwgPSBzdHJpbmdBcnJheShyZWNvcmQucmVwbGFjZW1lbnRPcHRpb25zKTtcbiAgaWYgKGNhbWVsLmxlbmd0aCkgcmV0dXJuIGNhbWVsO1xuICBjb25zdCBzbmFrZSA9IHN0cmluZ0FycmF5KHJlY29yZC5yZXBsYWNlbWVudF9vcHRpb25zKTtcbiAgaWYgKHNuYWtlLmxlbmd0aCkgcmV0dXJuIHNuYWtlO1xuICBjb25zdCBzdWdnZXN0ZWQgPSByZWNvcmQuc3VnZ2VzdGVkVGV4dCA/PyByZWNvcmQuc3VnZ2VzdGVkX3RleHQ7XG4gIHJldHVybiB0eXBlb2Ygc3VnZ2VzdGVkID09PSBcInN0cmluZ1wiID8gW3N1Z2dlc3RlZF0gOiBbXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFByaW1hcnlSZXBsYWNlbWVudChzdWdnZXN0aW9uOiB1bmtub3duKTogc3RyaW5nIHtcbiAgcmV0dXJuIGdldFJlcGxhY2VtZW50T3B0aW9ucyhzdWdnZXN0aW9uKVswXSA/PyBcIlwiO1xufVxuXG5mdW5jdGlvbiBjb2RlUG9pbnRQcm9qZWN0b3IodGV4dDogc3RyaW5nKSB7XG4gIGxldCBib3VuZGFyaWVzOiBudW1iZXJbXSB8IHVuZGVmaW5lZDtcbiAgcmV0dXJuIChwb2ludDogbnVtYmVyKTogbnVtYmVyIHwgbnVsbCA9PiB7XG4gICAgaWYgKCF0ZXh0KSByZXR1cm4gcG9pbnQ7XG4gICAgaWYgKCFib3VuZGFyaWVzKSB7XG4gICAgICBib3VuZGFyaWVzID0gWzBdO1xuICAgICAgbGV0IHV0ZjE2T2Zmc2V0ID0gMDtcbiAgICAgIGZvciAoY29uc3QgY2hhcmFjdGVyIG9mIHRleHQpIHtcbiAgICAgICAgdXRmMTZPZmZzZXQgKz0gY2hhcmFjdGVyLmxlbmd0aDtcbiAgICAgICAgYm91bmRhcmllcy5wdXNoKHV0ZjE2T2Zmc2V0KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJvdW5kYXJpZXNbcG9pbnRdID8/IG51bGw7XG4gIH07XG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZVN1Z2dlc3Rpb24oXG4gIHZhbHVlOiB1bmtub3duLFxuICBpbmRleDogbnVtYmVyLFxuICBwcm9qZWN0Q29kZVBvaW50OiBSZXR1cm5UeXBlPHR5cGVvZiBjb2RlUG9pbnRQcm9qZWN0b3I+LFxuKTogU3VnZ2VzdGlvbiB8IG51bGwge1xuICBjb25zdCByZWNvcmQgPSBhc1JlY29yZCh2YWx1ZSk7XG4gIGlmICghcmVjb3JkKSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgc3BhbiA9IGFzUmVjb3JkKHJlY29yZC5zcGFuKTtcbiAgLy8gVGhlIGVkaXRvciBvcGVyYXRlcyBvbiBKYXZhU2NyaXB0IFVURi0xNiBvZmZzZXRzLCBub3QgVW5pY29kZSBjb2RlIHBvaW50cy5cbiAgLy8gUHJlZmVyIGEgY29tcGxldGUgcGFpciBzbyBwYXJ0aWFsIG1ldGFkYXRhIGNhbm5vdCBtaXggY29vcmRpbmF0ZSBzeXN0ZW1zLlxuICBjb25zdCB1dGYxNlN0YXJ0ID0gc3Bhbj8udXRmMTZTdGFydEluZGV4O1xuICBjb25zdCB1dGYxNkVuZCA9IHNwYW4/LnV0ZjE2RW5kSW5kZXg7XG4gIGNvbnN0IGhhc1V0ZjE2UGFpciA9IHV0ZjE2U3RhcnQgIT0gbnVsbCAmJiB1dGYxNkVuZCAhPSBudWxsO1xuICBjb25zdCBoYXNDb2RlUG9pbnRQYWlyID1cbiAgICBzcGFuPy5jb2RlUG9pbnRTdGFydEluZGV4ICE9IG51bGwgJiYgc3Bhbj8uY29kZVBvaW50RW5kSW5kZXggIT0gbnVsbDtcbiAgY29uc3QgbWV0YWRhdGEgPSBhc1JlY29yZChyZWNvcmQubWV0YWRhdGEpO1xuICAvLyBGYXN0QVBJJ3MgbWVyZ2Ugb3V0cHV0IHVzZXMgUHl0aG9uIG9mZnNldHMgaW4gdGhlIGNhbm9uaWNhbCBzdGFydC9lbmQgcGFpci5cbiAgY29uc3QgZnJvbVB5dGhvbk1lcmdlID0gW1wibG9jYWxfb25seVwiLCBcImFpX29ubHlcIiwgXCJtZXJnZWRcIl0uaW5jbHVkZXMoXG4gICAgc3RyaW5nVmFsdWUobWV0YWRhdGE/Lm1lcmdlU3RhdHVzKSxcbiAgKTtcbiAgY29uc3QgaGFzUHl0aG9uUmFuZ2UgPVxuICAgICFoYXNVdGYxNlBhaXIgJiZcbiAgICAoaGFzQ29kZVBvaW50UGFpciB8fFxuICAgICAgKGZyb21QeXRob25NZXJnZSAmJiBzcGFuPy5zdGFydEluZGV4ICE9IG51bGwgJiYgc3Bhbj8uZW5kSW5kZXggIT0gbnVsbCkpO1xuICBsZXQgc3RhcnQgPSBudW1iZXJWYWx1ZShcbiAgICBoYXNVdGYxNlBhaXJcbiAgICAgID8gdXRmMTZTdGFydFxuICAgICAgOiAoc3Bhbj8uY29kZVBvaW50U3RhcnRJbmRleCA/PyBzcGFuPy5zdGFydEluZGV4ID8/IHJlY29yZC5zcGFuX3N0YXJ0KSxcbiAgKTtcbiAgbGV0IGVuZCA9IG51bWJlclZhbHVlKFxuICAgIGhhc1V0ZjE2UGFpclxuICAgICAgPyB1dGYxNkVuZFxuICAgICAgOiAoc3Bhbj8uY29kZVBvaW50RW5kSW5kZXggPz8gc3Bhbj8uZW5kSW5kZXggPz8gcmVjb3JkLnNwYW5fZW5kKSxcbiAgKTtcbiAgaWYgKGhhc1B5dGhvblJhbmdlICYmIHN0YXJ0ICE9PSBudWxsICYmIGVuZCAhPT0gbnVsbCkge1xuICAgIHN0YXJ0ID0gcHJvamVjdENvZGVQb2ludChzdGFydCk7XG4gICAgZW5kID0gcHJvamVjdENvZGVQb2ludChlbmQpO1xuICB9XG4gIGlmIChzdGFydCA9PT0gbnVsbCB8fCBlbmQgPT09IG51bGwgfHwgc3RhcnQgPCAwIHx8IGVuZCA8IHN0YXJ0KSByZXR1cm4gbnVsbDtcblxuICBjb25zdCBydWxlSWQgPSBzdHJpbmdWYWx1ZShcbiAgICByZWNvcmQucnVsZUlkLFxuICAgIHN0cmluZ1ZhbHVlKHJlY29yZC5ydWxlX2lkLCBcInVua25vd25fcnVsZVwiKSxcbiAgKTtcbiAgY29uc3Qgb3JpZ2luYWwgPSBzdHJpbmdWYWx1ZShcbiAgICByZWNvcmQub3JpZ2luYWxUZXh0LFxuICAgIHN0cmluZ1ZhbHVlKHJlY29yZC5vcmlnaW5hbF90ZXh0KSxcbiAgKTtcbiAgY29uc3QgaWQgPSBzdHJpbmdWYWx1ZShyZWNvcmQuaWQsIGAke3J1bGVJZH0tJHtzdGFydH0tJHtlbmR9LSR7aW5kZXh9YCk7XG4gIGNvbnN0IGNhdGVnb3J5ID0gbm9ybWFsaXplQ2F0ZWdvcnkocmVjb3JkLnR5cGUgPz8gcmVjb3JkLmNhdGVnb3J5KTtcbiAgcmV0dXJuIHtcbiAgICBpZCxcbiAgICBydWxlX2lkOiBydWxlSWQsXG4gICAgY2F0ZWdvcnksXG4gICAgc3VidHlwZTogc3RyaW5nVmFsdWUocmVjb3JkLnN1YnR5cGUsIHJ1bGVJZCB8fCBcInN1Z2dlc3Rpb25cIiksXG4gICAgc3Bhbl9zdGFydDogc3RhcnQsXG4gICAgc3Bhbl9lbmQ6IGVuZCxcbiAgICBvcmlnaW5hbF90ZXh0OiBvcmlnaW5hbCxcbiAgICByZXBsYWNlbWVudF9vcHRpb25zOiBnZXRSZXBsYWNlbWVudE9wdGlvbnMocmVjb3JkKSxcbiAgICBjb25maWRlbmNlOlxuICAgICAgdHlwZW9mIHJlY29yZC5jb25maWRlbmNlID09PSBcIm51bWJlclwiICYmXG4gICAgICBOdW1iZXIuaXNGaW5pdGUocmVjb3JkLmNvbmZpZGVuY2UpXG4gICAgICAgID8gcmVjb3JkLmNvbmZpZGVuY2VcbiAgICAgICAgOiAwLFxuICAgIGV4cGxhbmF0aW9uX2JuOiBzdHJpbmdWYWx1ZShcbiAgICAgIHJlY29yZC5leHBsYW5hdGlvbkJuLFxuICAgICAgc3RyaW5nVmFsdWUocmVjb3JkLmV4cGxhbmF0aW9uX2JuKSxcbiAgICApLFxuICAgIGV4cGxhbmF0aW9uX2VuOiBzdHJpbmdWYWx1ZShcbiAgICAgIHJlY29yZC5leHBsYW5hdGlvbkVuLFxuICAgICAgc3RyaW5nVmFsdWUocmVjb3JkLmV4cGxhbmF0aW9uX2VuKSxcbiAgICApLFxuICAgIHNvdXJjZTogbm9ybWFsaXplR2F0ZXdheVN1Z2dlc3Rpb25Tb3VyY2UocmVjb3JkLnNvdXJjZSksXG4gICAgc2V2ZXJpdHk6IG5vcm1hbGl6ZVNldmVyaXR5KHJlY29yZC5zZXZlcml0eSksXG4gICAgZmVlZGJhY2tfa2V5OlxuICAgICAgc3RyaW5nVmFsdWUocmVjb3JkLmZlZWRiYWNrS2V5LCBzdHJpbmdWYWx1ZShyZWNvcmQuZmVlZGJhY2tfa2V5KSkgfHwgbnVsbCxcbiAgICBzdXBwcmVzc2lvbl9rZXk6XG4gICAgICBzdHJpbmdWYWx1ZShyZWNvcmQuc3VwcHJlc3Npb25LZXksIHN0cmluZ1ZhbHVlKHJlY29yZC5zdXBwcmVzc2lvbl9rZXkpKSB8fFxuICAgICAgbnVsbCxcbiAgICBhbHRlcm5hdGl2ZXM6IHN0cmluZ0FycmF5KHJlY29yZC5hbHRlcm5hdGl2ZXMpLmxlbmd0aFxuICAgICAgPyBbXVxuICAgICAgOiBBcnJheS5pc0FycmF5KHJlY29yZC5hbHRlcm5hdGl2ZXMpXG4gICAgICAgID8gKHJlY29yZC5hbHRlcm5hdGl2ZXMgYXMgU3VnZ2VzdGlvbltcImFsdGVybmF0aXZlc1wiXSlcbiAgICAgICAgOiBbXSxcbiAgICBzb3VyY2VfdHJhY2U6IHN0cmluZ0FycmF5KHJlY29yZC5zb3VyY2VfdHJhY2UpLFxuICAgIHJld3JpdGVfaW50ZW50czogc3RyaW5nQXJyYXkoXG4gICAgICByZWNvcmQucmV3cml0ZV9pbnRlbnRzLFxuICAgICkgYXMgU3VnZ2VzdGlvbltcInJld3JpdGVfaW50ZW50c1wiXSxcbiAgICBhY3Rpb25faGludHM6IHN0cmluZ0FycmF5KHJlY29yZC5hY3Rpb25faGludHMpLFxuICAgIHByb3ZpZGVyOiBzdHJpbmdWYWx1ZShyZWNvcmQucHJvdmlkZXIpIHx8IG51bGwsXG4gICAgbWV0YWRhdGEsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpemVHYXRld2F5U3VnZ2VzdGlvbihcbiAgdmFsdWU6IHVua25vd24sXG4gIGluZGV4OiBudW1iZXIsXG4gIHRleHQgPSBcIlwiLFxuKTogU3VnZ2VzdGlvbiB8IG51bGwge1xuICByZXR1cm4gbm9ybWFsaXplU3VnZ2VzdGlvbih2YWx1ZSwgaW5kZXgsIGNvZGVQb2ludFByb2plY3Rvcih0ZXh0KSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpemVHYXRld2F5U3VnZ2VzdGlvbnMoXG4gIHZhbHVlOiB1bmtub3duLFxuICB0ZXh0ID0gXCJcIixcbik6IFN1Z2dlc3Rpb25bXSB7XG4gIGlmICghQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHJldHVybiBbXTtcbiAgY29uc3QgcHJvamVjdENvZGVQb2ludCA9IGNvZGVQb2ludFByb2plY3Rvcih0ZXh0KTtcbiAgcmV0dXJuIHZhbHVlLmZsYXRNYXAoKGl0ZW0sIGluZGV4KSA9PiB7XG4gICAgY29uc3Qgbm9ybWFsaXplZCA9IG5vcm1hbGl6ZVN1Z2dlc3Rpb24oaXRlbSwgaW5kZXgsIHByb2plY3RDb2RlUG9pbnQpO1xuICAgIHJldHVybiBub3JtYWxpemVkID8gW25vcm1hbGl6ZWRdIDogW107XG4gIH0pO1xufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgQW5hbHl6ZU1vZGUsXG4gIEFuYWx5emVSZXNwb25zZSxcbiAgU3VnZ2VzdGlvbixcbn0gZnJvbSBcIkBzaGFyZWQvc2NoZW1hcy9jb250cmFjdHNcIjtcbmltcG9ydCB7IG5vcm1hbGl6ZUdhdGV3YXlTdWdnZXN0aW9ucyB9IGZyb20gXCIuL3N1Z2dlc3Rpb25BZGFwdGVyXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBhcHByb3hpbWF0ZVNlbnRlbmNlQ291bnQodGV4dDogc3RyaW5nKTogbnVtYmVyIHtcbiAgcmV0dXJuIHRleHRcbiAgICAuc3BsaXQoL1suIT9cXHUwOTY0XSsvdSlcbiAgICAubWFwKChzZW50ZW5jZSkgPT4gc2VudGVuY2UudHJpbSgpKVxuICAgIC5maWx0ZXIoQm9vbGVhbikubGVuZ3RoO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRW1wdHlBbmFseXNpcyhcbiAgdGV4dDogc3RyaW5nLFxuICBtb2RlOiBBbmFseXplTW9kZSxcbiAgcHJvZmlsZTogQW5hbHl6ZVJlc3BvbnNlW1wiYW5hbHlzaXNfcHJvZmlsZVwiXSA9IFwiYmFja2VuZF9ydWxlc19hbmRfc3BlbGxfb25seVwiLFxuKTogQW5hbHl6ZVJlc3BvbnNlIHtcbiAgcmV0dXJuIHtcbiAgICB0ZXh0LFxuICAgIG5vcm1hbGl6ZWRfdGV4dDogdGV4dCxcbiAgICBjb3JyZWN0ZWRfdGV4dDogdGV4dCxcbiAgICBzdWdnZXN0aW9uczogW10sXG4gICAgYW5hbHlzaXNfcHJvZmlsZTogcHJvZmlsZSxcbiAgICBydW50aW1lX3NvdXJjZTogcHJvZmlsZSxcbiAgICBydW50aW1lX3dhcm5pbmdzOiBbXSxcbiAgICB1c2VkX2RldGVjdG9yOiBmYWxzZSxcbiAgICB1c2VkX2NvcnJlY3RvcjogZmFsc2UsXG4gICAgYmFja2VuZF93YXJuaW5nOiBudWxsLFxuICAgIGxleGljb25fc291cmNlOiBcInVua25vd25cIixcbiAgICBsZXhpY29uX3ZlcnNpb246IG51bGwsXG4gICAgYmFja2VuZF92ZXJzaW9uOiBudWxsLFxuICAgIHNlbnRlbmNlX2NvdW50OiBhcHByb3hpbWF0ZVNlbnRlbmNlQ291bnQodGV4dCksXG4gICAgcmVxdWVzdF9tb2RlX2FwcGxpZWQ6IG1vZGUsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpemVBbmFseXplUmVzcG9uc2UoXG4gIGlucHV0OiBQYXJ0aWFsPEFuYWx5emVSZXNwb25zZT4gfCBudWxsIHwgdW5kZWZpbmVkLFxuICBmYWxsYmFja1RleHQ6IHN0cmluZyxcbiAgZmFsbGJhY2tNb2RlOiBBbmFseXplTW9kZSxcbik6IEFuYWx5emVSZXNwb25zZSB7XG4gIGNvbnN0IGJhc2UgPSBjcmVhdGVFbXB0eUFuYWx5c2lzKGZhbGxiYWNrVGV4dCwgZmFsbGJhY2tNb2RlKTtcblxuICBjb25zdCBzdWdnZXN0aW9ucyA9IG5vcm1hbGl6ZUdhdGV3YXlTdWdnZXN0aW9ucyhcbiAgICBpbnB1dD8uc3VnZ2VzdGlvbnMsXG4gICAgaW5wdXQ/LnRleHQgPz8gZmFsbGJhY2tUZXh0LFxuICApO1xuXG4gIHJldHVybiB7XG4gICAgLi4uYmFzZSxcbiAgICAuLi4oaW5wdXQgfHwge30pLFxuICAgIHRleHQ6IGlucHV0Py50ZXh0ID8/IGZhbGxiYWNrVGV4dCxcbiAgICBub3JtYWxpemVkX3RleHQ6IGlucHV0Py5ub3JtYWxpemVkX3RleHQgPz8gaW5wdXQ/LnRleHQgPz8gZmFsbGJhY2tUZXh0LFxuICAgIGNvcnJlY3RlZF90ZXh0OlxuICAgICAgaW5wdXQ/LmNvcnJlY3RlZF90ZXh0ID8/XG4gICAgICBpbnB1dD8ubm9ybWFsaXplZF90ZXh0ID8/XG4gICAgICBpbnB1dD8udGV4dCA/P1xuICAgICAgZmFsbGJhY2tUZXh0LFxuICAgIHN1Z2dlc3Rpb25zLFxuICAgIHJ1bnRpbWVfd2FybmluZ3M6IEFycmF5LmlzQXJyYXkoaW5wdXQ/LnJ1bnRpbWVfd2FybmluZ3MpXG4gICAgICA/IGlucHV0LnJ1bnRpbWVfd2FybmluZ3NcbiAgICAgIDogQXJyYXkuaXNBcnJheShcbiAgICAgICAgICAgIChpbnB1dCBhcyB7IHdhcm5pbmdzPzogdW5rbm93biB9IHwgbnVsbCB8IHVuZGVmaW5lZCk/Lndhcm5pbmdzLFxuICAgICAgICAgIClcbiAgICAgICAgPyAoaW5wdXQgYXMgeyB3YXJuaW5nczogc3RyaW5nW10gfSkud2FybmluZ3NcbiAgICAgICAgOiBbXSxcbiAgICBiYWNrZW5kX3dhcm5pbmc6IGlucHV0Py5iYWNrZW5kX3dhcm5pbmcgPz8gbnVsbCxcbiAgICBsZXhpY29uX3NvdXJjZTogaW5wdXQ/LmxleGljb25fc291cmNlID8/IFwidW5rbm93blwiLFxuICAgIGxleGljb25fdmVyc2lvbjogaW5wdXQ/LmxleGljb25fdmVyc2lvbiA/PyBudWxsLFxuICAgIGJhY2tlbmRfdmVyc2lvbjogaW5wdXQ/LmJhY2tlbmRfdmVyc2lvbiA/PyBudWxsLFxuICAgIHNlbnRlbmNlX2NvdW50OlxuICAgICAgdHlwZW9mIGlucHV0Py5zZW50ZW5jZV9jb3VudCA9PT0gXCJudW1iZXJcIlxuICAgICAgICA/IGlucHV0LnNlbnRlbmNlX2NvdW50XG4gICAgICAgIDogYXBwcm94aW1hdGVTZW50ZW5jZUNvdW50KGlucHV0Py50ZXh0ID8/IGZhbGxiYWNrVGV4dCksXG4gICAgcmVxdWVzdF9tb2RlX2FwcGxpZWQ6IGlucHV0Py5yZXF1ZXN0X21vZGVfYXBwbGllZCA/PyBmYWxsYmFja01vZGUsXG4gICAgbGxtX3JlcXVlc3RlZDogaW5wdXQ/LmxsbV9yZXF1ZXN0ZWQsXG4gICAgbGxtX2F0dGVtcHRlZDogaW5wdXQ/LmxsbV9hdHRlbXB0ZWQsXG4gICAgbGxtX3VzZWQ6IGlucHV0Py5sbG1fdXNlZCxcbiAgICBsbG1fc3RhdHVzOiBpbnB1dD8ubGxtX3N0YXR1cyxcbiAgICBsbG1fcHJvdmlkZXI6IGlucHV0Py5sbG1fcHJvdmlkZXIsXG4gICAgbGxtX21vZGVsOiBpbnB1dD8ubGxtX21vZGVsLFxuICAgIGxsbV9yZXNwb25zZV9tb2RlOiBpbnB1dD8ubGxtX3Jlc3BvbnNlX21vZGUsXG4gICAgbG9jYWxfc3VnZ2VzdGlvbl9jb3VudDogaW5wdXQ/LmxvY2FsX3N1Z2dlc3Rpb25fY291bnQsXG4gICAgYWlfc3VnZ2VzdGlvbl9jb3VudDogaW5wdXQ/LmFpX3N1Z2dlc3Rpb25fY291bnQsXG4gICAgcmVqZWN0ZWRfYWlfc3VnZ2VzdGlvbl9jb3VudDogaW5wdXQ/LnJlamVjdGVkX2FpX3N1Z2dlc3Rpb25fY291bnQsXG4gICAgZGlhZ25vc3RpY3M6IGlucHV0Py5kaWFnbm9zdGljcyxcbiAgICBsbG06IGlucHV0Py5sbG0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYWZlU3VnZ2VzdGlvbnMoXG4gIGlucHV0OiBQYXJ0aWFsPEFuYWx5emVSZXNwb25zZT4gfCBudWxsIHwgdW5kZWZpbmVkLFxuKTogU3VnZ2VzdGlvbltdIHtcbiAgcmV0dXJuIG5vcm1hbGl6ZUdhdGV3YXlTdWdnZXN0aW9ucyhpbnB1dD8uc3VnZ2VzdGlvbnMsIGlucHV0Py50ZXh0ID8/IFwiXCIpO1xufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgQW5hbHl6ZVJlcXVlc3QsXG4gIEFuYWx5emVSZXNwb25zZSxcbn0gZnJvbSBcIkBzaGFyZWQvc2NoZW1hcy9jb250cmFjdHNcIjtcbmltcG9ydCB7XG4gIGFwcHJveGltYXRlU2VudGVuY2VDb3VudCxcbiAgbm9ybWFsaXplQW5hbHl6ZVJlc3BvbnNlLFxufSBmcm9tIFwiLi4vYW5hbHlzaXNcIjtcbmltcG9ydCB7IG5vcm1hbGl6ZUdhdGV3YXlTdWdnZXN0aW9ucyB9IGZyb20gXCIuLi9zdWdnZXN0aW9uQWRhcHRlclwiO1xuaW1wb3J0IHR5cGUgeyBHYXRld2F5Q2hlY2tSZXNwb25zZSB9IGZyb20gXCIuL2NoZWNrLXR5cGVzXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBnYXRld2F5Q2hlY2tUb0FuYWx5emVSZXNwb25zZShcbiAgcmVzcG9uc2U6IEdhdGV3YXlDaGVja1Jlc3BvbnNlLFxuICBwYXlsb2FkOiBBbmFseXplUmVxdWVzdCxcbik6IEFuYWx5emVSZXNwb25zZSB7XG4gIGNvbnN0IG5vcm1hbGl6ZWRUZXh0ID1cbiAgICByZXNwb25zZS5ub3JtYWxpemVkVGV4dCA/PyByZXNwb25zZS5ub3JtYWxpemVkX3RleHQgPz8gcGF5bG9hZC50ZXh0O1xuICBjb25zdCBjb3JyZWN0ZWRUZXh0ID1cbiAgICByZXNwb25zZS5jb3JyZWN0ZWRUZXh0ID8/IHJlc3BvbnNlLmNvcnJlY3RlZF90ZXh0ID8/IG5vcm1hbGl6ZWRUZXh0O1xuICBjb25zdCBzdWdnZXN0aW9ucyA9IEFycmF5LmlzQXJyYXkocmVzcG9uc2Uuc3VnZ2VzdGlvbnMpXG4gICAgPyByZXNwb25zZS5zdWdnZXN0aW9uc1xuICAgIDogW107XG4gIGNvbnN0IG1vZGUgPSBwYXlsb2FkLm1vZGUgPz8gXCJzdGFuZGFyZFwiO1xuXG4gIGNvbnN0IG1hcHBlZCA9IHtcbiAgICB0ZXh0OiBwYXlsb2FkLnRleHQsXG4gICAgY29ycmVjdGVkX3RleHQ6IGNvcnJlY3RlZFRleHQsXG4gICAgbm9ybWFsaXplZF90ZXh0OiBub3JtYWxpemVkVGV4dCxcbiAgICBhbmFseXNpc19wcm9maWxlOiBcImdhdGV3YXlcIixcbiAgICBydW50aW1lX3NvdXJjZTogXCJnYXRld2F5XCIsXG4gICAgcnVudGltZV93YXJuaW5nczogQXJyYXkuaXNBcnJheShyZXNwb25zZS53YXJuaW5ncykgPyByZXNwb25zZS53YXJuaW5ncyA6IFtdLFxuICAgIHdhcm5pbmdzOiBBcnJheS5pc0FycmF5KHJlc3BvbnNlLndhcm5pbmdzKSA/IHJlc3BvbnNlLndhcm5pbmdzIDogW10sXG4gICAgdXNlZF9kZXRlY3RvcjogZmFsc2UsXG4gICAgdXNlZF9jb3JyZWN0b3I6IGZhbHNlLFxuICAgIGJhY2tlbmRfd2FybmluZzogZnJpZW5kbHlMbG1XYXJuaW5nKHJlc3BvbnNlKSxcbiAgICBsZXhpY29uX3NvdXJjZTogXCJnYXRld2F5XCIsXG4gICAgbGV4aWNvbl92ZXJzaW9uOiBudWxsLFxuICAgIGJhY2tlbmRfdmVyc2lvbjogbnVsbCxcbiAgICBzZW50ZW5jZV9jb3VudDogYXBwcm94aW1hdGVTZW50ZW5jZUNvdW50KHBheWxvYWQudGV4dCksXG4gICAgcmVxdWVzdF9tb2RlX2FwcGxpZWQ6IG1vZGUsXG4gICAgbGxtX3JlcXVlc3RlZDogcmVzcG9uc2UubGxtX3JlcXVlc3RlZCxcbiAgICBsbG1fYXR0ZW1wdGVkOiByZXNwb25zZS5sbG1fYXR0ZW1wdGVkLFxuICAgIGxsbV91c2VkOiByZXNwb25zZS5sbG1fdXNlZCxcbiAgICBsbG1fc3RhdHVzOiByZXNwb25zZS5sbG1fc3RhdHVzLFxuICAgIGxsbV9wcm92aWRlcjogcmVzcG9uc2UubGxtX3Byb3ZpZGVyLFxuICAgIGxsbV9tb2RlbDogcmVzcG9uc2UubGxtX21vZGVsLFxuICAgIGxsbV9yZXNwb25zZV9tb2RlOiByZXNwb25zZS5sbG1fcmVzcG9uc2VfbW9kZSxcbiAgICB1c2FnZTogcmVzcG9uc2UudXNhZ2UsXG4gICAgcHJvdmlkZXJfYXR0ZW1wdHM6IHJlc3BvbnNlLnByb3ZpZGVyX2F0dGVtcHRzLFxuICAgIGxvY2FsX3N1Z2dlc3Rpb25fY291bnQ6IHJlc3BvbnNlLmxvY2FsX3N1Z2dlc3Rpb25fY291bnQsXG4gICAgYWlfc3VnZ2VzdGlvbl9jb3VudDogcmVzcG9uc2UuYWlfc3VnZ2VzdGlvbl9jb3VudCxcbiAgICByZWplY3RlZF9haV9zdWdnZXN0aW9uX2NvdW50OiByZXNwb25zZS5yZWplY3RlZF9haV9zdWdnZXN0aW9uX2NvdW50LFxuICAgIGRpYWdub3N0aWNzOiB7XG4gICAgICAuLi4ocmVzcG9uc2UuZGlhZ25vc3RpY3MgPz8ge30pLFxuICAgICAgbGxtOlxuICAgICAgICByZXNwb25zZS5sbG0gPz9cbiAgICAgICAgKHJlc3BvbnNlLmRpYWdub3N0aWNzIGFzIHsgbGxtPzogdW5rbm93biB9IHwgdW5kZWZpbmVkKT8ubGxtLFxuICAgIH0sXG4gICAgbGxtOiByZXNwb25zZS5sbG0gPz8gbnVsbCxcbiAgICBzdWdnZXN0aW9uczogbm9ybWFsaXplR2F0ZXdheVN1Z2dlc3Rpb25zKHN1Z2dlc3Rpb25zLCBwYXlsb2FkLnRleHQpLFxuICB9O1xuXG4gIHJldHVybiBub3JtYWxpemVBbmFseXplUmVzcG9uc2UoXG4gICAgbWFwcGVkIGFzIFBhcnRpYWw8QW5hbHl6ZVJlc3BvbnNlPixcbiAgICBwYXlsb2FkLnRleHQsXG4gICAgbW9kZSxcbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZyaWVuZGx5TGxtV2FybmluZyhcbiAgcmVzcG9uc2U6IEdhdGV3YXlDaGVja1Jlc3BvbnNlLFxuKTogc3RyaW5nIHwgbnVsbCB7XG4gIGNvbnN0IHN0YXR1cyA9IHJlc3BvbnNlLmxsbV9zdGF0dXM7XG4gIGNvbnN0IGxsbSA9IChyZXNwb25zZS5sbG0gPz8ge30pIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBjb25zdCByYXdQcm92aWRlciA9IFN0cmluZyhcbiAgICByZXNwb25zZS5sbG1fcHJvdmlkZXIgPz8gbGxtLnByb3ZpZGVyID8/IFwiXCIsXG4gICkudG9Mb3dlckNhc2UoKTtcbiAgY29uc3Qgc2tpcFJlYXNvbiA9IFN0cmluZyhsbG0uc2tpcF9yZWFzb24gPz8gXCJcIik7XG4gIGNvbnN0IHdhcm5pbmdzID0gW1xuICAgIC4uLihBcnJheS5pc0FycmF5KHJlc3BvbnNlLndhcm5pbmdzKSA/IHJlc3BvbnNlLndhcm5pbmdzLm1hcChTdHJpbmcpIDogW10pLFxuICAgIC4uLihBcnJheS5pc0FycmF5KGxsbS53YXJuaW5ncykgPyBsbG0ud2FybmluZ3MubWFwKFN0cmluZykgOiBbXSksXG4gIF07XG4gIGNvbnN0IHByb3ZpZGVyTGFiZWwgPVxuICAgIHJhd1Byb3ZpZGVyID09PSBcImdlbW1hXCJcbiAgICAgID8gXCJHZW1tYVwiXG4gICAgICA6IHJhd1Byb3ZpZGVyID09PSBcImRlZXBzZWVrXCJcbiAgICAgICAgPyBcIkRlZXBTZWVrXCJcbiAgICAgICAgOiBcIkFJXCI7XG4gIGNvbnN0IGh0dHBTdGF0dXMgPSBOdW1iZXIobGxtLmh0dHBfc3RhdHVzID8/IDApO1xuICBjb25zdCByZWplY3RlZENvdW50ID0gTnVtYmVyKFxuICAgIHJlc3BvbnNlLnJlamVjdGVkX2FpX3N1Z2dlc3Rpb25fY291bnQgPz9cbiAgICAgIGxsbS5yZWplY3RlZF9haV9zdWdnZXN0aW9uX2NvdW50ID8/XG4gICAgICAwLFxuICApO1xuICBpZiAoIXN0YXR1cykgcmV0dXJuIG51bGw7XG4gIGlmIChzdGF0dXMgPT09IFwiY29tcGxldGVkXCIpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBpZiAocmVqZWN0ZWRDb3VudCA+IDAgfHwgc3RhdHVzID09PSBcImNvbXBsZXRlZF9yZWplY3RlZFwiKSB7XG4gICAgcmV0dXJuIFwiQUkgcmV2aWV3ZWQgdGhlIHRleHQsIGJ1dCBpdHMgc3VnZ2VzdGlvbnMgd2VyZSByZWplY3RlZCBieSB2YWxpZGF0aW9uLiBTaG93aW5nIGxvY2FsIHN1Z2dlc3Rpb25zLlwiO1xuICB9XG4gIGlmIChzdGF0dXMgPT09IFwiY29tcGxldGVkX2VtcHR5XCIpXG4gICAgcmV0dXJuIFwiQUkgcmV2aWV3ZWQgdGhlIHRleHQgYnV0IGZvdW5kIG5vIGV4dHJhIGhpZ2gtY29uZmlkZW5jZSBzdWdnZXN0aW9ucy5cIjtcbiAgaWYgKHN0YXR1cyA9PT0gXCJza2lwcGVkXCIpIHtcbiAgICBpZiAoXG4gICAgICByZXNwb25zZS5sbG1fcmVxdWVzdGVkID09PSBmYWxzZSB8fFxuICAgICAgc2tpcFJlYXNvbiA9PT0gXCJpbmNsdWRlX2xsbV9mYWxzZVwiXG4gICAgKSB7XG4gICAgICByZXR1cm4gXCJBSSByZXZpZXcgd2FzIG5vdCByZXF1ZXN0ZWQuIFNob3dpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCI7XG4gICAgfVxuICAgIHJldHVybiBgQUkgcmV2aWV3IHNraXBwZWQ6ICR7c2tpcFJlYXNvbiB8fCBcIm5vdCByZXF1ZXN0ZWRcIn0uYDtcbiAgfVxuICBpZiAoc3RhdHVzID09PSBcIm1pc3Npbmdfa2V5XCIpXG4gICAgcmV0dXJuIFwiQUkgcmV2aWV3IGlzIG5vdCBjb25maWd1cmVkIHlldC4gWW91IGNhbiBrZWVwIHVzaW5nIGxvY2FsIHN1Z2dlc3Rpb25zLlwiO1xuICBpZiAoc3RhdHVzID09PSBcInVuc3VwcG9ydGVkX3Byb3ZpZGVyXCIpXG4gICAgcmV0dXJuIFwiQUkgcmV2aWV3IGNvbmZpZ3VyYXRpb24gbmVlZHMgYXR0ZW50aW9uLiBZb3UgY2FuIGtlZXAgdXNpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCI7XG4gIGlmIChzdGF0dXMgPT09IFwidGltZW91dFwiKVxuICAgIHJldHVybiBcIkFJIHJldmlldyB0aW1lZCBvdXQ7IHNob3dpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCI7XG4gIGlmIChzdGF0dXMgPT09IFwicmF0ZV9saW1pdGVkXCIpXG4gICAgcmV0dXJuIFwiQUkgcHJvdmlkZXIgcmF0ZSBsaW1pdC9xdW90YSBoaXQ7IHNob3dpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCI7XG4gIGlmIChcbiAgICBbXG4gICAgICBcImF1dGhfb3JfZm9yYmlkZGVuXCIsXG4gICAgICBcImNyZWRpdHNfb3JfcGF5bWVudF9yZXF1aXJlZFwiLFxuICAgICAgXCJtb2RlbF9ub3RfZm91bmRcIixcbiAgICBdLmluY2x1ZGVzKHN0YXR1cylcbiAgKVxuICAgIHJldHVybiBgJHtwcm92aWRlckxhYmVsfSBjb25maWd1cmF0aW9uIGVycm9yOyBzaG93aW5nIGxvY2FsIHN1Z2dlc3Rpb25zLmA7XG4gIGlmIChcbiAgICBzdGF0dXMgPT09IFwicHJvdmlkZXJfZXJyb3JcIiAmJlxuICAgIChodHRwU3RhdHVzID09PSA0MDEgfHxcbiAgICAgIGh0dHBTdGF0dXMgPT09IDQwMyB8fFxuICAgICAgd2FybmluZ3Muc29tZSgodykgPT4gdy5pbmNsdWRlcyhcIjQwMVwiKSB8fCB3LmluY2x1ZGVzKFwiNDAzXCIpKSlcbiAgKVxuICAgIHJldHVybiBgJHtwcm92aWRlckxhYmVsfSBhdXRoZW50aWNhdGlvbiBmYWlsZWQuIENoZWNrIGJhY2tlbmQgQVBJIGtleS5gO1xuICBpZiAoc3RhdHVzID09PSBcImludmFsaWRfanNvblwiKVxuICAgIHJldHVybiBgJHtwcm92aWRlckxhYmVsfSByZXR1cm5lZCBtYWxmb3JtZWQgSlNPTiwgc28gU2h1ZGRobyBzYWZlbHkgaWdub3JlZCBpdCBhbmQga2VwdCBsb2NhbCBzdWdnZXN0aW9ucy5gO1xuICBpZiAoc3RhdHVzID09PSBcImludmFsaWRfc2NoZW1hXCIpXG4gICAgcmV0dXJuIGAke3Byb3ZpZGVyTGFiZWx9IHJldHVybmVkIGEgcmVzcG9uc2UgaW4gdGhlIHdyb25nIGZvcm1hdCwgc28gU2h1ZGRobyBzYWZlbHkga2VwdCBsb2NhbCBzdWdnZXN0aW9ucy5gO1xuICBpZiAoc3RhdHVzID09PSBcInF1ZXVlZFwiIHx8IHN0YXR1cyA9PT0gXCJhdHRlbXB0ZWRcIilcbiAgICByZXR1cm4gYFJldmlld2luZyB3aXRoICR7cHJvdmlkZXJMYWJlbH0uYDtcbiAgaWYgKFtcInByb3ZpZGVyX2Vycm9yXCIsIFwibmV0d29ya19lcnJvclwiLCBcImZhaWxlZFwiXS5pbmNsdWRlcyhzdGF0dXMpKVxuICAgIHJldHVybiBgJHtwcm92aWRlckxhYmVsfSBpcyB1bmF2YWlsYWJsZS4gU2hvd2luZyBsb2NhbCBzdWdnZXN0aW9ucy5gO1xuICBpZiAoc3RhdHVzID09PSBcInRydW5jYXRlZFwiKVxuICAgIHJldHVybiBcIkFJIHJldmlldyB3YXMgaW5jb21wbGV0ZS4gUGxlYXNlIHRyeSBhIHNob3J0ZXIgcGFzc2FnZTsgbG9jYWwgc3VnZ2VzdGlvbnMgYXJlIHN0aWxsIGF2YWlsYWJsZS5cIjtcbiAgaWYgKHN0YXR1cyA9PT0gXCJjaXJjdWl0X29wZW5cIilcbiAgICByZXR1cm4gXCJBSSByZXZpZXcgaXMgdGVtcG9yYXJpbHkgcGF1c2VkIGFmdGVyIHJlcGVhdGVkIGVycm9ycy4gWW91IGNhbiBrZWVwIHVzaW5nIGxvY2FsIHN1Z2dlc3Rpb25zLlwiO1xuICBpZiAoc3RhdHVzID09PSBcImNvbnRlbnRfZmlsdGVyXCIpXG4gICAgcmV0dXJuIGAke3Byb3ZpZGVyTGFiZWx9IGNvdWxkIG5vdCByZXZpZXcgdGhpcyBjb250ZW50LiBTaG93aW5nIGxvY2FsIHN1Z2dlc3Rpb25zLmA7XG4gIHJldHVybiBgTExNIHN0YXR1czogJHtzdGF0dXN9YDtcbn1cbiIsICJpbXBvcnQge1xuICBERUZBVUxUX1JFUVVFU1RfVElNRU9VVF9NUyxcbiAgRmV0Y2hUaW1lb3V0RXJyb3IsXG4gIGZldGNoV2l0aFRpbWVvdXQsXG59IGZyb20gXCJAcnVraC9odHRwXCI7XG5pbXBvcnQgeyBnZXRBcGlCYXNlVXJsLCBnZXRBcGlDb25maWd1cmF0aW9uIH0gZnJvbSBcIi4vY29uZmlndXJhdGlvblwiO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVxdWVzdDxUUmVzcG9uc2U+KFxuICBwYXRoOiBzdHJpbmcsXG4gIGluaXQ6IFJlcXVlc3RJbml0LFxuICB0aW1lb3V0TXMgPSBERUZBVUxUX1JFUVVFU1RfVElNRU9VVF9NUyxcbik6IFByb21pc2U8VFJlc3BvbnNlPiB7XG4gIGNvbnN0IGFwaUNvbmZpZ3VyYXRpb24gPSBnZXRBcGlDb25maWd1cmF0aW9uKCk7XG4gIGlmICghYXBpQ29uZmlndXJhdGlvbi5iYWNrZW5kQWxsb3dlZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIGFwaUNvbmZpZ3VyYXRpb24uaGFyZFdhcm5pbmcgPz9cbiAgICAgICAgXCJCYWNrZW5kIGFuYWx5c2lzIGlzIGRpc2FibGVkIGJ5IGZyb250ZW5kIEFQSSBjb25maWd1cmF0aW9uLlwiLFxuICAgICk7XG4gIH1cblxuICBjb25zdCB1cmwgPSBgJHtnZXRBcGlCYXNlVXJsKCl9JHtwYXRofWA7XG4gIGNvbnN0IGhlYWRlcnMgPSBuZXcgSGVhZGVycyhpbml0LmhlYWRlcnMpO1xuICBoZWFkZXJzLnNldChcIkFjY2VwdFwiLCBcImFwcGxpY2F0aW9uL2pzb25cIik7XG4gIGNvbnN0IG1ldGhvZCA9IChpbml0Lm1ldGhvZCA/PyBcIkdFVFwiKS50b1VwcGVyQ2FzZSgpO1xuICBjb25zdCBoYXNCb2R5ID0gaW5pdC5ib2R5ICE9PSB1bmRlZmluZWQgJiYgaW5pdC5ib2R5ICE9PSBudWxsO1xuICBjb25zdCBpc0Zvcm1EYXRhID1cbiAgICB0eXBlb2YgRm9ybURhdGEgIT09IFwidW5kZWZpbmVkXCIgJiYgaW5pdC5ib2R5IGluc3RhbmNlb2YgRm9ybURhdGE7XG4gIGlmIChcbiAgICBoYXNCb2R5ICYmXG4gICAgIWlzRm9ybURhdGEgJiZcbiAgICBtZXRob2QgIT09IFwiR0VUXCIgJiZcbiAgICBtZXRob2QgIT09IFwiSEVBRFwiICYmXG4gICAgIWhlYWRlcnMuaGFzKFwiQ29udGVudC1UeXBlXCIpXG4gICkge1xuICAgIGhlYWRlcnMuc2V0KFwiQ29udGVudC1UeXBlXCIsIFwiYXBwbGljYXRpb24vanNvblwiKTtcbiAgfVxuXG4gIGxldCByZXNwb25zZTogUmVzcG9uc2U7XG4gIHRyeSB7XG4gICAgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaFdpdGhUaW1lb3V0KFxuICAgICAgdXJsLFxuICAgICAge1xuICAgICAgICAuLi5pbml0LFxuICAgICAgICBoZWFkZXJzLFxuICAgICAgfSxcbiAgICAgIHRpbWVvdXRNcyxcbiAgICApO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHRocm93IG5ldyBFcnJvcihkZXNjcmliZVJlcXVlc3RGYWlsdXJlKGVycm9yLCB1cmwpKTtcbiAgfVxuXG4gIGlmIChyZXNwb25zZS5zdGF0dXMgPT09IDQyMiB8fCByZXNwb25zZS5zdGF0dXMgPT09IDUwMCkge1xuICAgIGNvbnN0IGRldGFpbEpzb24gPSBhd2FpdCBzYWZlSnNvbihyZXNwb25zZSk7XG4gICAgY29uc3QgZGV0YWlsID0gZGV0YWlsSnNvbiA/PyByZXNwb25zZS5zdGF0dXNUZXh0O1xuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIGBCYWNrZW5kIGZhaWxlZDogSFRUUCAke3Jlc3BvbnNlLnN0YXR1c307IGJhY2tlbmQgSFRUUCBzdGF0dXMgZXJyb3IgZm9yICR7dXJsfTsgY2hlY2sgcmVzcG9uc2UgdmFsaWRhdGlvbiBmYWlsZWQuICR7dHlwZW9mIGRldGFpbCA9PT0gXCJzdHJpbmdcIiA/IGRldGFpbCA6IEpTT04uc3RyaW5naWZ5KGRldGFpbCl9YCxcbiAgICApO1xuICB9XG5cbiAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgIGNvbnN0IHJlc3BvbnNlVGV4dCA9IGF3YWl0IHJlc3BvbnNlLnRleHQoKS5jYXRjaCgoKSA9PiBcIlwiKTtcbiAgICBjb25zdCBkZXRhaWwgPSByZXNwb25zZVRleHQudHJpbSgpIHx8IHJlc3BvbnNlLnN0YXR1c1RleHQ7XG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgYEJhY2tlbmQgSFRUUCBzdGF0dXMgZXJyb3IgZm9yICR7dXJsfTogSFRUUCAke3Jlc3BvbnNlLnN0YXR1c307ICR7ZGV0YWlsfWAsXG4gICAgKTtcbiAgfVxuXG4gIGlmIChyZXNwb25zZS5zdGF0dXMgPT09IDIwNCkge1xuICAgIHJldHVybiB1bmRlZmluZWQgYXMgVFJlc3BvbnNlO1xuICB9XG5cbiAgY29uc3QganNvbiA9IGF3YWl0IHNhZmVKc29uKHJlc3BvbnNlKTtcbiAgaWYgKGpzb24gPT09IG51bGwpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBgQmFja2VuZCBKU09OIGludmFsaWQgZm9yICR7dXJsfTogcmVzcG9uc2Ugd2FzIG5vdCB2YWxpZCBKU09OLmAsXG4gICAgKTtcbiAgfVxuICByZXR1cm4ganNvbiBhcyBUUmVzcG9uc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkZXNjcmliZVJlcXVlc3RGYWlsdXJlKGVycm9yOiB1bmtub3duLCB1cmw6IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmIChcbiAgICBlcnJvciBpbnN0YW5jZW9mIEZldGNoVGltZW91dEVycm9yIHx8XG4gICAgKGVycm9yIGluc3RhbmNlb2YgRXJyb3IgJiYgZXJyb3IubmFtZSA9PT0gXCJGZXRjaFRpbWVvdXRFcnJvclwiKVxuICApIHtcbiAgICBjb25zdCB0aW1lb3V0TXMgPVxuICAgICAgdHlwZW9mIChlcnJvciBhcyB7IHRpbWVvdXRNcz86IHVua25vd24gfSkudGltZW91dE1zID09PSBcIm51bWJlclwiXG4gICAgICAgID8gKGVycm9yIGFzIHVua25vd24gYXMgeyB0aW1lb3V0TXM6IG51bWJlciB9KS50aW1lb3V0TXNcbiAgICAgICAgOiBcInRoZSBjb25maWd1cmVkIHRpbWVvdXRcIjtcbiAgICByZXR1cm4gYEJhY2tlbmQgdGltZW91dCBmb3IgJHt1cmx9IGFmdGVyICR7dGltZW91dE1zfW1zLiBSZW5kZXIgbWF5IHN0aWxsIGJlIGNvbGQtc3RhcnRpbmc7IHRyeSBhZ2FpbiBzaG9ydGx5LmA7XG4gIH1cbiAgaWYgKGVycm9yIGluc3RhbmNlb2YgRE9NRXhjZXB0aW9uICYmIGVycm9yLm5hbWUgPT09IFwiQWJvcnRFcnJvclwiKSB7XG4gICAgcmV0dXJuIGBSZXF1ZXN0IGFib3J0ZWQgZm9yICR7dXJsfS5gO1xuICB9XG4gIGNvbnN0IG1lc3NhZ2UgPVxuICAgIGVycm9yIGluc3RhbmNlb2YgRXJyb3JcbiAgICAgID8gZXJyb3IubWVzc2FnZVxuICAgICAgOiBTdHJpbmcoZXJyb3IgPz8gXCJVbmtub3duIG5ldHdvcmsgZXJyb3JcIik7XG4gIGNvbnN0IGxvd2VyID0gbWVzc2FnZS50b0xvd2VyQ2FzZSgpO1xuICBpZiAoXG4gICAgZXJyb3IgaW5zdGFuY2VvZiBUeXBlRXJyb3IgfHxcbiAgICBsb3dlci5pbmNsdWRlcyhcImZhaWxlZCB0byBmZXRjaFwiKSB8fFxuICAgIGxvd2VyLmluY2x1ZGVzKFwibmV0d29ya2Vycm9yXCIpXG4gICkge1xuICAgIHJldHVybiBgQ09SUy9uZXR3b3JrIGZhaWx1cmUgZm9yICR7dXJsfS4gQ2hlY2sgVklURV9BUElfQkFTRV9VUkwsIGJhY2tlbmQgZGVwbG95bWVudCwgYW5kIFNIVURESE9fQUxMT1dFRF9PUklHSU5TLiAke21lc3NhZ2V9YDtcbiAgfVxuICByZXR1cm4gYE5ldHdvcmsgcmVxdWVzdCBmYWlsZWQgZm9yICR7dXJsfTogJHttZXNzYWdlfWA7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYWZlSnNvbihyZXNwb25zZTogUmVzcG9uc2UpOiBQcm9taXNlPHVua25vd24+IHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgQW5hbHl6ZVJlcXVlc3QsXG4gIEFuYWx5emVSZXNwb25zZSxcbn0gZnJvbSBcIkBzaGFyZWQvc2NoZW1hcy9jb250cmFjdHNcIjtcbmltcG9ydCB7XG4gIEFJX1JFVklFV19USU1FT1VUX01TLFxuICBERUZBVUxUX1JFUVVFU1RfVElNRU9VVF9NUyxcbiAgZmV0Y2hXaXRoVGltZW91dCxcbiAgR1JBTU1BUl9DSEVDS19USU1FT1VUX01TLFxufSBmcm9tIFwiQHJ1a2gvaHR0cFwiO1xuaW1wb3J0IHsgbm9ybWFsaXplQW5hbHl6ZVJlc3BvbnNlIH0gZnJvbSBcIi4uL2FuYWx5c2lzXCI7XG5pbXBvcnQgeyBnZXRBcGlCYXNlVXJsLCByZWFkVml0ZUJvb2xlYW4gfSBmcm9tIFwiLi9jb25maWd1cmF0aW9uXCI7XG5pbXBvcnQgeyBnYXRld2F5Q2hlY2tUb0FuYWx5emVSZXNwb25zZSB9IGZyb20gXCIuL2NoZWNrLXJlc3BvbnNlXCI7XG5pbXBvcnQgdHlwZSB7XG4gIEFpQ2hlY2tBcGlSZXNwb25zZSxcbiAgQW5hbHl6ZUdhdGV3YXlPcHRpb25zLFxuICBBbmFseXplT3B0aW9ucyxcbiAgR2F0ZXdheUNoZWNrUmVzcG9uc2UsXG4gIExsbVJldmlld0pvYlJlc3BvbnNlLFxufSBmcm9tIFwiLi9jaGVjay10eXBlc1wiO1xuaW1wb3J0IHsgZGVzY3JpYmVSZXF1ZXN0RmFpbHVyZSwgcmVxdWVzdCwgc2FmZUpzb24gfSBmcm9tIFwiLi90cmFuc3BvcnRcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGFuYWx5emVUZXh0KFxuICBwYXlsb2FkOiBBbmFseXplUmVxdWVzdCxcbiAgb3B0aW9uczogQW5hbHl6ZUdhdGV3YXlPcHRpb25zID0ge30sXG4pOiBQcm9taXNlPEFuYWx5emVSZXNwb25zZT4ge1xuICBjb25zdCB1c2VHYXRld2F5ID0gcmVhZFZpdGVCb29sZWFuKFwiVklURV9VU0VfR0FURVdBWVwiLCB0cnVlKTtcbiAgY29uc3QgcGF0aCA9IHVzZUdhdGV3YXkgPyBcIi9hcGkvY2hlY2tcIiA6IFwiL2FuYWx5emVcIjtcblxuICBpZiAoIXVzZUdhdGV3YXkpIHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IHJlcXVlc3Q8UGFydGlhbDxBbmFseXplUmVzcG9uc2U+PihcbiAgICAgIHBhdGgsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIHNpZ25hbDogb3B0aW9ucy5zaWduYWwsXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHBheWxvYWQpLFxuICAgICAgfSxcbiAgICAgIEdSQU1NQVJfQ0hFQ0tfVElNRU9VVF9NUyxcbiAgICApO1xuICAgIHJldHVybiBub3JtYWxpemVBbmFseXplUmVzcG9uc2UoXG4gICAgICByZXNwb25zZSxcbiAgICAgIHBheWxvYWQudGV4dCxcbiAgICAgIHBheWxvYWQubW9kZSA/PyBcInN0YW5kYXJkXCIsXG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IGJvZHkgPSBidWlsZENoZWNrUmVxdWVzdEJvZHkocGF5bG9hZC50ZXh0LCBvcHRpb25zLCBwYXlsb2FkKTtcbiAgaWYgKChpbXBvcnQubWV0YSBhcyBJbXBvcnRNZXRhICYgeyBlbnY/OiB7IERFVj86IGJvb2xlYW4gfSB9KS5lbnY/LkRFVikge1xuICAgIGNvbnNvbGUuaW5mbyhcIlNIVURESE9fQVBJX0NIRUNLX1JFUVVFU1RcIiwge1xuICAgICAgdXJsOiBgJHtnZXRBcGlCYXNlVXJsKCl9JHtwYXRofWAsXG4gICAgICBpbmNsdWRlTExNOiBib2R5Lm9wdGlvbnMuaW5jbHVkZUxMTSxcbiAgICAgIGxsbU1vZGU6IGJvZHkub3B0aW9ucy5sbG1Nb2RlLFxuICAgICAgbW9kZTogYm9keS5vcHRpb25zLm1vZGUsXG4gICAgfSk7XG4gIH1cblxuICBjb25zdCBzdGFydGVkQXQgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgY29uc3QgdXJsID0gYCR7Z2V0QXBpQmFzZVVybCgpfSR7cGF0aH1gO1xuICBsZXQgaHR0cFJlc3BvbnNlOiBSZXNwb25zZTtcbiAgdHJ5IHtcbiAgICBodHRwUmVzcG9uc2UgPSBhd2FpdCBmZXRjaFdpdGhUaW1lb3V0KFxuICAgICAgdXJsLFxuICAgICAge1xuICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICBzaWduYWw6IG9wdGlvbnMuc2lnbmFsLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgQWNjZXB0OiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoYm9keSksXG4gICAgICB9LFxuICAgICAgb3B0aW9ucy5pbmNsdWRlTExNID8gQUlfUkVWSUVXX1RJTUVPVVRfTVMgOiBHUkFNTUFSX0NIRUNLX1RJTUVPVVRfTVMsXG4gICAgKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoZGVzY3JpYmVSZXF1ZXN0RmFpbHVyZShlcnJvciwgdXJsKSk7XG4gIH1cblxuICBjb25zdCBodHRwU3RhdHVzID0gaHR0cFJlc3BvbnNlLnN0YXR1cztcbiAgY29uc3QganNvbiA9IGF3YWl0IHNhZmVKc29uKGh0dHBSZXNwb25zZSk7XG4gIGlmICghaHR0cFJlc3BvbnNlLm9rKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgYEJhY2tlbmQgZmFpbGVkOiBIVFRQICR7aHR0cFN0YXR1c307IGJhY2tlbmQgSFRUUCBzdGF0dXMgZXJyb3IgZm9yICR7dXJsfTsgY2hlY2sgcmVzcG9uc2UgdmFsaWRhdGlvbiBmYWlsZWQuICR7c2FuaXRpemVBcGlFcnJvckRldGFpbChqc29uID8/IGh0dHBSZXNwb25zZS5zdGF0dXNUZXh0KX1gLFxuICAgICk7XG4gIH1cbiAgaWYgKGpzb24gPT09IG51bGwpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBgQmFja2VuZCBKU09OIGludmFsaWQgZm9yICR7dXJsfTogcmVzcG9uc2Ugd2FzIG5vdCB2YWxpZCBKU09OLmAsXG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IHZhbGlkYXRpb24gPSB2YWxpZGF0ZUdhdGV3YXlDaGVja1Jlc3BvbnNlKGpzb24pO1xuICBpZiAoIXZhbGlkYXRpb24ub2spIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYEJhY2tlbmQgcmVzcG9uc2UgdmFsaWRhdGlvbiBmYWlsZWQ6ICR7dmFsaWRhdGlvbi5yZWFzb259YCk7XG4gIH1cblxuICBjb25zdCByZXNwb25zZSA9IGpzb24gYXMgR2F0ZXdheUNoZWNrUmVzcG9uc2U7XG4gIHJldHVybiBnYXRld2F5Q2hlY2tUb0FuYWx5emVSZXNwb25zZShcbiAgICB7XG4gICAgICAuLi5yZXNwb25zZSxcbiAgICAgIGRpYWdub3N0aWNzOiB7XG4gICAgICAgIC4uLihyZXNwb25zZS5kaWFnbm9zdGljcyA/PyB7fSksXG4gICAgICAgIGh0dHBfc3RhdHVzOiBodHRwU3RhdHVzLFxuICAgICAgICBkdXJhdGlvbl9tczogTWF0aC5yb3VuZChwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0ZWRBdCksXG4gICAgICB9LFxuICAgIH0sXG4gICAgcGF5bG9hZCxcbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ2hlY2tSZXF1ZXN0Qm9keShcbiAgdGV4dDogc3RyaW5nLFxuICBvcHRpb25zOiBBbmFseXplT3B0aW9ucyA9IHt9LFxuICBjb250ZXh0PzogUGljazxBbmFseXplUmVxdWVzdCwgXCJ1c2VyX2lkXCIgfCBcInBlcnNvbmFsX2RpY3Rpb25hcnlcIiB8IFwibW9kZVwiPixcbikge1xuICBjb25zdCBpbmNsdWRlTExNID0gQm9vbGVhbihvcHRpb25zLmluY2x1ZGVMTE0pO1xuICBjb25zdCBhc3luY0xMTSA9IEJvb2xlYW4ob3B0aW9ucy5hc3luY0xMTSk7XG4gIHJldHVybiB7XG4gICAgdGV4dDogU3RyaW5nKHRleHQgPz8gXCJcIiksXG4gICAgbGFuZ3VhZ2U6IFwiYm5cIixcbiAgICAuLi4oY29udGV4dFxuICAgICAgPyB7XG4gICAgICAgICAgdXNlcklkOiBjb250ZXh0LnVzZXJfaWQsXG4gICAgICAgICAgcGVyc29uYWxEaWN0aW9uYXJ5OiBjb250ZXh0LnBlcnNvbmFsX2RpY3Rpb25hcnkgPz8gW10sXG4gICAgICAgICAgd3JpdGluZ01vZGU6IGNvbnRleHQubW9kZSA/PyBcInN0YW5kYXJkXCIsXG4gICAgICAgIH1cbiAgICAgIDoge30pLFxuICAgIG9wdGlvbnM6IHtcbiAgICAgIGluY2x1ZGVMTE0sXG4gICAgICBhc3luY0xMTSxcbiAgICAgIGxsbU1vZGU6IG9wdGlvbnMubGxtTW9kZSA/PyAoaW5jbHVkZUxMTSA/IFwicmV2aWV3X2NhbmRpZGF0ZXNcIiA6IFwibm9uZVwiKSxcbiAgICAgIG1vZGU6IG9wdGlvbnMubW9kZSA/PyAoaW5jbHVkZUxMTSA/IFwic21hcnRcIiA6IFwiZmFzdFwiKSxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TGxtUmV2aWV3Sm9iKFxuICBqb2JJZDogc3RyaW5nLFxuICBvcHRpb25zOiB7IHNpZ25hbD86IEFib3J0U2lnbmFsIH0gPSB7fSxcbik6IFByb21pc2U8TGxtUmV2aWV3Sm9iUmVzcG9uc2U+IHtcbiAgcmV0dXJuIHJlcXVlc3Q8TGxtUmV2aWV3Sm9iUmVzcG9uc2U+KFxuICAgIGAvYXBpL2xsbS9yZXZpZXcvJHtlbmNvZGVVUklDb21wb25lbnQoam9iSWQpfWAsXG4gICAgeyBtZXRob2Q6IFwiR0VUXCIsIHNpZ25hbDogb3B0aW9ucy5zaWduYWwgfSxcbiAgICBERUZBVUxUX1JFUVVFU1RfVElNRU9VVF9NUyxcbiAgKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJ1bkFpQ2hlY2soXG4gIHRleHQ6IHN0cmluZyxcbiAgb3B0aW9uczogeyBzaWduYWw/OiBBYm9ydFNpZ25hbCB9ID0ge30sXG4pOiBQcm9taXNlPEFpQ2hlY2tBcGlSZXNwb25zZT4ge1xuICByZXR1cm4gcmVxdWVzdDxBaUNoZWNrQXBpUmVzcG9uc2U+KFxuICAgIFwiL2FwaS9haS9jaGVja1wiLFxuICAgIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBzaWduYWw6IG9wdGlvbnMuc2lnbmFsLFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyB0ZXh0LCBsYW5ndWFnZTogXCJiblwiIH0pLFxuICAgIH0sXG4gICAgQUlfUkVWSUVXX1RJTUVPVVRfTVMsXG4gICk7XG59XG5cbmZ1bmN0aW9uIHZhbGlkYXRlR2F0ZXdheUNoZWNrUmVzcG9uc2UoXG4gIGlucHV0OiB1bmtub3duLFxuKTogeyBvazogdHJ1ZSB9IHwgeyBvazogZmFsc2U7IHJlYXNvbjogc3RyaW5nIH0ge1xuICBpZiAoIWlucHV0IHx8IHR5cGVvZiBpbnB1dCAhPT0gXCJvYmplY3RcIikge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBcInJlc3BvbnNlX2JvZHlfbm90X29iamVjdFwiIH07XG4gIH1cbiAgY29uc3QgcmVjb3JkID0gaW5wdXQgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIGlmICghKFwic3VnZ2VzdGlvbnNcIiBpbiByZWNvcmQpKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246IFwibWlzc2luZ19zdWdnZXN0aW9uc19hcnJheVwiIH07XG4gIH1cbiAgaWYgKCFBcnJheS5pc0FycmF5KHJlY29yZC5zdWdnZXN0aW9ucykpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogXCJzdWdnZXN0aW9uc19ub3RfYXJyYXlcIiB9O1xuICB9XG4gIHJldHVybiB7IG9rOiB0cnVlIH07XG59XG5cbmZ1bmN0aW9uIHNhbml0aXplQXBpRXJyb3JEZXRhaWwoZGV0YWlsOiB1bmtub3duKTogc3RyaW5nIHtcbiAgcmV0dXJuIFN0cmluZyh0eXBlb2YgZGV0YWlsID09PSBcInN0cmluZ1wiID8gZGV0YWlsIDogSlNPTi5zdHJpbmdpZnkoZGV0YWlsKSlcbiAgICAucmVwbGFjZShcbiAgICAgIC8oYXV0aG9yaXphdGlvbnxhcGlbXy1dP2tleXx0b2tlbilbXCInPTpcXHNdK1teLFwiJ1xcc31dKy9naSxcbiAgICAgIFwiJDE9W3JlZGFjdGVkXVwiLFxuICAgIClcbiAgICAuc2xpY2UoMCwgNTAwKTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IEhlYWx0aERlZXBSZXNwb25zZSB9IGZyb20gXCJAc2hhcmVkL3NjaGVtYXMvY29udHJhY3RzXCI7XG5pbXBvcnQgeyBmZXRjaFdpdGhUaW1lb3V0LCBIRUFMVEhfUkVRVUVTVF9USU1FT1VUX01TIH0gZnJvbSBcIkBydWtoL2h0dHBcIjtcbmltcG9ydCB7IGdldEFwaUJhc2VVcmwsIGdldEFwaUNvbmZpZ3VyYXRpb24gfSBmcm9tIFwiLi9jb25maWd1cmF0aW9uXCI7XG5pbXBvcnQgeyBkZXNjcmliZVJlcXVlc3RGYWlsdXJlLCByZXF1ZXN0LCBzYWZlSnNvbiB9IGZyb20gXCIuL3RyYW5zcG9ydFwiO1xuXG5leHBvcnQgdHlwZSBCYWNrZW5kSGVhbHRoUmVzcG9uc2UgPSBQYXJ0aWFsPEhlYWx0aERlZXBSZXNwb25zZT4gJiB7XG4gIG9rPzogYm9vbGVhbjtcbiAgc2VydmljZT86IHN0cmluZztcbiAgcHJvdmlkZXI/OiBzdHJpbmc7XG59O1xuXG5leHBvcnQgdHlwZSBMbG1EZWJ1Z1Jlc3BvbnNlID0ge1xuICBlbmFibGVkPzogYm9vbGVhbjtcbiAgY29uZmlndXJlZD86IGJvb2xlYW47XG4gIHByb3ZpZGVyPzogc3RyaW5nO1xuICBtb2RlbD86IHN0cmluZztcbiAgc3RhdHVzPzogc3RyaW5nO1xuICB3YXJuaW5ncz86IHN0cmluZ1tdO1xuICBhcGlfa2V5X3ByZXNlbnQ/OiBib29sZWFuO1xuICBvbl9jaGVjaz86IHN0cmluZztcbiAgdGltZW91dF9zZXR0aW5ncz86IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBjaXJjdWl0X3N0YXRlPzogc3RyaW5nO1xuICBjaXJjdWl0X29wZW4/OiBib29sZWFuO1xuICBba2V5OiBzdHJpbmddOiB1bmtub3duO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEhlYWx0aCgpOiBQcm9taXNlPEJhY2tlbmRIZWFsdGhSZXNwb25zZT4ge1xuICByZXR1cm4gcmVxdWVzdDxCYWNrZW5kSGVhbHRoUmVzcG9uc2U+KFxuICAgIFwiL2hlYWx0aFwiLFxuICAgIHtcbiAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICB9LFxuICAgIEhFQUxUSF9SRVFVRVNUX1RJTUVPVVRfTVMsXG4gICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRIZWFsdGhEZWVwKCk6IFByb21pc2U8QmFja2VuZEhlYWx0aFJlc3BvbnNlPiB7XG4gIHJldHVybiByZXF1ZXN0PEJhY2tlbmRIZWFsdGhSZXNwb25zZT4oXG4gICAgXCIvaGVhbHRoL2RlZXBcIixcbiAgICB7XG4gICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgfSxcbiAgICBIRUFMVEhfUkVRVUVTVF9USU1FT1VUX01TLFxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TGxtRGVidWcoKTogUHJvbWlzZTxMbG1EZWJ1Z1Jlc3BvbnNlPiB7XG4gIHJldHVybiByZXF1ZXN0PExsbURlYnVnUmVzcG9uc2U+KFxuICAgIFwiL2FwaS9sbG0vZGVidWdcIixcbiAgICB7XG4gICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgfSxcbiAgICBIRUFMVEhfUkVRVUVTVF9USU1FT1VUX01TLFxuICApO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY2hlY2tCYWNrZW5kSGVhbHRoKCk6IFByb21pc2U8e1xuICBvazogYm9vbGVhbjtcbiAgbWVzc2FnZT86IHN0cmluZztcbn0+IHtcbiAgY29uc3QgYXBpQ29uZmlndXJhdGlvbiA9IGdldEFwaUNvbmZpZ3VyYXRpb24oKTtcbiAgaWYgKCFhcGlDb25maWd1cmF0aW9uLmJhY2tlbmRBbGxvd2VkKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG9rOiBmYWxzZSxcbiAgICAgIG1lc3NhZ2U6XG4gICAgICAgIGFwaUNvbmZpZ3VyYXRpb24uaGFyZFdhcm5pbmcgPz9cbiAgICAgICAgXCJCYWNrZW5kIGhlYWx0aCBjaGVja3MgYXJlIGRpc2FibGVkIGJ5IGZyb250ZW5kIEFQSSBjb25maWd1cmF0aW9uLlwiLFxuICAgIH07XG4gIH1cblxuICB0cnkge1xuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2hXaXRoVGltZW91dChcbiAgICAgIGAke2dldEFwaUJhc2VVcmwoKX0vaGVhbHRoYCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgQWNjZXB0OiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICBIRUFMVEhfUkVRVUVTVF9USU1FT1VUX01TLFxuICAgICk7XG5cbiAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIG1lc3NhZ2U6IGBCYWNrZW5kIGhlYWx0aCBjaGVjayBmYWlsZWQgd2l0aCBzdGF0dXMgJHtyZXNwb25zZS5zdGF0dXN9YCxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgY29uc3QgaGVhbHRoID0gKGF3YWl0IHNhZmVKc29uKHJlc3BvbnNlKSkgYXMgQmFja2VuZEhlYWx0aFJlc3BvbnNlIHwgbnVsbDtcbiAgICBpZiAoaGVhbHRoPy5vayA9PT0gdHJ1ZSkge1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgb2s6IGZhbHNlLFxuICAgICAgbWVzc2FnZTogaGVhbHRoXG4gICAgICAgID8gXCJCYWNrZW5kIGhlYWx0aCByZXNwb25zZSBkaWQgbm90IHJlcG9ydCBvazp0cnVlLlwiXG4gICAgICAgIDogXCJCYWNrZW5kIGhlYWx0aCByZXNwb25zZSB3YXMgbm90IHZhbGlkIEpTT04uXCIsXG4gICAgfTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4ge1xuICAgICAgb2s6IGZhbHNlLFxuICAgICAgbWVzc2FnZTogZGVzY3JpYmVSZXF1ZXN0RmFpbHVyZShlcnJvciwgYCR7Z2V0QXBpQmFzZVVybCgpfS9oZWFsdGhgKSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBVc2VyUHJlZmVyZW5jZXMgfSBmcm9tIFwiQHNoYXJlZC9zY2hlbWFzL2NvbnRyYWN0c1wiO1xuXG5leHBvcnQgdHlwZSBTaHVkZGhvUHJlZmVyZW5jZXMgPSBVc2VyUHJlZmVyZW5jZXMgJiB7XG4gIGxhbmd1YWdlOiBcImJuXCI7XG4gIGRpYWxlY3Q6IFwic3RhbmRhcmRcIiB8IFwiYmFuZ2xhZGVzaFwiIHwgXCJ3ZXN0X2JlbmdhbFwiIHwgXCJtaXhlZFwiO1xuICBlbmFibGVkU3VnZ2VzdGlvblR5cGVzOiBzdHJpbmdbXTtcbiAgZGlzYWJsZWRTdWdnZXN0aW9uVHlwZXM6IHN0cmluZ1tdO1xuICBpZ25vcmVkUnVsZUlkczogc3RyaW5nW107XG4gIGlnbm9yZWRTdWdnZXN0aW9uSWRzOiBzdHJpbmdbXTtcbiAgaWdub3JlZFN1cHByZXNzaW9uS2V5czogc3RyaW5nW107XG4gIHByb2R1Y3RJbXByb3ZlbWVudENvbnNlbnQ6IGJvb2xlYW47XG59O1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9QUkVGRVJFTkNFUzogU2h1ZGRob1ByZWZlcmVuY2VzID0ge1xuICB1c2VyX2lkOiBcImFub255bW91cy13ZWItZWRpdG9yXCIsXG4gIHByZWZlcnJlZF9sYW5ndWFnZV92YXJpYW50OiBcImJhbmdsYVwiLFxuICB3cml0aW5nX2dvYWw6IFwiZ2VuZXJhbFwiLFxuICB0b25lX2dvYWw6IFwibmV1dHJhbFwiLFxuICBzdWdnZXN0aW9uX2RlbnNpdHk6IFwiYmFsYW5jZWRcIixcbiAgYXV0b19zaG93X3RvbmU6IHRydWUsXG4gIGVuYWJsZV9yZXdyaXRlczogdHJ1ZSxcbiAgcGVyc29uYWxfZGljdGlvbmFyeTogW10sXG4gIHN1cHByZXNzZWRfcnVsZV9rZXlzOiBbXSxcbiAgZGlzYWJsZWRfc2l0ZXM6IFtdLFxuICBsYW5ndWFnZTogXCJiblwiLFxuICBkaWFsZWN0OiBcInN0YW5kYXJkXCIsXG4gIGVuYWJsZWRTdWdnZXN0aW9uVHlwZXM6IFtcbiAgICBcImdyYW1tYXJcIixcbiAgICBcInNwZWxsaW5nXCIsXG4gICAgXCJwdW5jdHVhdGlvblwiLFxuICAgIFwic3BhY2luZ1wiLFxuICAgIFwic3R5bGVcIixcbiAgICBcInRvbmVcIixcbiAgICBcInJld3JpdGVcIixcbiAgXSxcbiAgZGlzYWJsZWRTdWdnZXN0aW9uVHlwZXM6IFtdLFxuICBpZ25vcmVkUnVsZUlkczogW10sXG4gIGlnbm9yZWRTdWdnZXN0aW9uSWRzOiBbXSxcbiAgaWdub3JlZFN1cHByZXNzaW9uS2V5czogW10sXG4gIHByb2R1Y3RJbXByb3ZlbWVudENvbnNlbnQ6IGZhbHNlLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZURlZmF1bHRQcmVmZXJlbmNlcyhcbiAgdXNlcklkID0gREVGQVVMVF9QUkVGRVJFTkNFUy51c2VyX2lkLFxuKTogU2h1ZGRob1ByZWZlcmVuY2VzIHtcbiAgcmV0dXJuIG5vcm1hbGl6ZVByZWZlcmVuY2VzKHsgdXNlcl9pZDogdXNlcklkIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXplUHJlZmVyZW5jZXMoXG4gIGlucHV0OiBQYXJ0aWFsPFNodWRkaG9QcmVmZXJlbmNlcz4gfCBudWxsIHwgdW5kZWZpbmVkLFxuKTogU2h1ZGRob1ByZWZlcmVuY2VzIHtcbiAgY29uc3QgYmFzZSA9IHtcbiAgICAuLi5ERUZBVUxUX1BSRUZFUkVOQ0VTLFxuICAgIC4uLihpbnB1dCB8fCB7fSksXG4gIH07XG5cbiAgcmV0dXJuIHtcbiAgICAuLi5iYXNlLFxuICAgIGxhbmd1YWdlOiBcImJuXCIsXG4gICAgZGlhbGVjdDogaXNEaWFsZWN0KGJhc2UuZGlhbGVjdClcbiAgICAgID8gYmFzZS5kaWFsZWN0XG4gICAgICA6IERFRkFVTFRfUFJFRkVSRU5DRVMuZGlhbGVjdCxcbiAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBzYWZlU3RyaW5nQXJyYXkoXG4gICAgICBpbnB1dD8ucGVyc29uYWxfZGljdGlvbmFyeSxcbiAgICAgIERFRkFVTFRfUFJFRkVSRU5DRVMucGVyc29uYWxfZGljdGlvbmFyeSxcbiAgICApLFxuICAgIHN1cHByZXNzZWRfcnVsZV9rZXlzOiBzYWZlU3RyaW5nQXJyYXkoXG4gICAgICBpbnB1dD8uc3VwcHJlc3NlZF9ydWxlX2tleXMsXG4gICAgICBERUZBVUxUX1BSRUZFUkVOQ0VTLnN1cHByZXNzZWRfcnVsZV9rZXlzLFxuICAgICksXG4gICAgZGlzYWJsZWRfc2l0ZXM6IHNhZmVTdHJpbmdBcnJheShcbiAgICAgIGlucHV0Py5kaXNhYmxlZF9zaXRlcyxcbiAgICAgIERFRkFVTFRfUFJFRkVSRU5DRVMuZGlzYWJsZWRfc2l0ZXMsXG4gICAgKSxcbiAgICBlbmFibGVkU3VnZ2VzdGlvblR5cGVzOiBzYWZlU3RyaW5nQXJyYXkoXG4gICAgICBpbnB1dD8uZW5hYmxlZFN1Z2dlc3Rpb25UeXBlcyxcbiAgICAgIERFRkFVTFRfUFJFRkVSRU5DRVMuZW5hYmxlZFN1Z2dlc3Rpb25UeXBlcyxcbiAgICApLFxuICAgIGRpc2FibGVkU3VnZ2VzdGlvblR5cGVzOiBzYWZlU3RyaW5nQXJyYXkoXG4gICAgICBpbnB1dD8uZGlzYWJsZWRTdWdnZXN0aW9uVHlwZXMsXG4gICAgICBERUZBVUxUX1BSRUZFUkVOQ0VTLmRpc2FibGVkU3VnZ2VzdGlvblR5cGVzLFxuICAgICksXG4gICAgaWdub3JlZFJ1bGVJZHM6IHNhZmVTdHJpbmdBcnJheShcbiAgICAgIGlucHV0Py5pZ25vcmVkUnVsZUlkcyxcbiAgICAgIERFRkFVTFRfUFJFRkVSRU5DRVMuaWdub3JlZFJ1bGVJZHMsXG4gICAgKSxcbiAgICBpZ25vcmVkU3VnZ2VzdGlvbklkczogc2FmZVN0cmluZ0FycmF5KFxuICAgICAgaW5wdXQ/Lmlnbm9yZWRTdWdnZXN0aW9uSWRzLFxuICAgICAgREVGQVVMVF9QUkVGRVJFTkNFUy5pZ25vcmVkU3VnZ2VzdGlvbklkcyxcbiAgICApLFxuICAgIGlnbm9yZWRTdXBwcmVzc2lvbktleXM6IHNhZmVTdHJpbmdBcnJheShcbiAgICAgIGlucHV0Py5pZ25vcmVkU3VwcHJlc3Npb25LZXlzLFxuICAgICAgREVGQVVMVF9QUkVGRVJFTkNFUy5pZ25vcmVkU3VwcHJlc3Npb25LZXlzLFxuICAgICksXG4gICAgcHJvZHVjdEltcHJvdmVtZW50Q29uc2VudDogQm9vbGVhbihcbiAgICAgIGlucHV0Py5wcm9kdWN0SW1wcm92ZW1lbnRDb25zZW50ID8/XG4gICAgICBERUZBVUxUX1BSRUZFUkVOQ0VTLnByb2R1Y3RJbXByb3ZlbWVudENvbnNlbnQsXG4gICAgKSxcbiAgfTtcbn1cblxuZnVuY3Rpb24gc2FmZVN0cmluZ0FycmF5KHZhbHVlOiB1bmtub3duLCBmYWxsYmFjazogc3RyaW5nW10pOiBzdHJpbmdbXSB7XG4gIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKVxuICAgID8gdmFsdWUuZmlsdGVyKChpdGVtKTogaXRlbSBpcyBzdHJpbmcgPT4gdHlwZW9mIGl0ZW0gPT09IFwic3RyaW5nXCIpXG4gICAgOiBbLi4uZmFsbGJhY2tdO1xufVxuXG5mdW5jdGlvbiBpc0RpYWxlY3QodmFsdWU6IHVua25vd24pOiB2YWx1ZSBpcyBTaHVkZGhvUHJlZmVyZW5jZXNbXCJkaWFsZWN0XCJdIHtcbiAgcmV0dXJuIChcbiAgICB2YWx1ZSA9PT0gXCJzdGFuZGFyZFwiIHx8XG4gICAgdmFsdWUgPT09IFwiYmFuZ2xhZGVzaFwiIHx8XG4gICAgdmFsdWUgPT09IFwid2VzdF9iZW5nYWxcIiB8fFxuICAgIHZhbHVlID09PSBcIm1peGVkXCJcbiAgKTtcbn1cbiIsICJpbXBvcnQgeyBmZXRjaFdpdGhUaW1lb3V0IH0gZnJvbSBcIkBydWtoL2h0dHBcIjtcbmltcG9ydCB7XG4gIERFRkFVTFRfUFJFRkVSRU5DRVMsXG4gIG5vcm1hbGl6ZVByZWZlcmVuY2VzLFxuICB0eXBlIFNodWRkaG9QcmVmZXJlbmNlcyxcbn0gZnJvbSBcIi4uL3ByZWZlcmVuY2VzXCI7XG5pbXBvcnQgeyBnZXRBcGlCYXNlVXJsLCBnZXRBcGlDb25maWd1cmF0aW9uIH0gZnJvbSBcIi4vY29uZmlndXJhdGlvblwiO1xuaW1wb3J0IHsgc2FmZUpzb24gfSBmcm9tIFwiLi90cmFuc3BvcnRcIjtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZldGNoUHJlZmVyZW5jZXMoXG4gIHVzZXJJZCA9IERFRkFVTFRfUFJFRkVSRU5DRVMudXNlcl9pZCxcbik6IFByb21pc2U8U2h1ZGRob1ByZWZlcmVuY2VzPiB7XG4gIGNvbnN0IGRlZmF1bHRzID0gbm9ybWFsaXplUHJlZmVyZW5jZXMoeyB1c2VyX2lkOiB1c2VySWQgfSk7XG4gIHRyeSB7XG4gICAgaWYgKCFnZXRBcGlDb25maWd1cmF0aW9uKCkuYmFja2VuZEFsbG93ZWQpIHtcbiAgICAgIHJldHVybiBkZWZhdWx0cztcbiAgICB9XG5cbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoV2l0aFRpbWVvdXQoXG4gICAgICBgJHtnZXRBcGlCYXNlVXJsKCl9L2FwaS9wcmVmZXJlbmNlcz91c2VyX2lkPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHVzZXJJZCl9YCxcbiAgICAgIHtcbiAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgQWNjZXB0OiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgKTtcblxuICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgYFByZWZlcmVuY2VzIHJlcXVlc3QgZmFpbGVkIHdpdGggJHtyZXNwb25zZS5zdGF0dXN9LiBVc2luZyBkZWZhdWx0cy5gLFxuICAgICAgKTtcbiAgICAgIHJldHVybiBkZWZhdWx0cztcbiAgICB9XG5cbiAgICBjb25zdCBkYXRhID0gYXdhaXQgc2FmZUpzb24ocmVzcG9uc2UpO1xuICAgIHJldHVybiBub3JtYWxpemVQcmVmZXJlbmNlcyh7XG4gICAgICAuLi4oZGF0YSBhcyBQYXJ0aWFsPFNodWRkaG9QcmVmZXJlbmNlcz4gfCBudWxsIHwgdW5kZWZpbmVkKSxcbiAgICAgIHVzZXJfaWQ6IHVzZXJJZCxcbiAgICB9KTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLndhcm4oXCJQcmVmZXJlbmNlcyByZXF1ZXN0IGZhaWxlZC4gVXNpbmcgZGVmYXVsdHMuXCIsIGVycm9yKTtcbiAgICByZXR1cm4gZGVmYXVsdHM7XG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVQcmVmZXJlbmNlcyhcbiAgcHJlZmVyZW5jZXM6IFNodWRkaG9QcmVmZXJlbmNlcyxcbik6IFByb21pc2U8U2h1ZGRob1ByZWZlcmVuY2VzPiB7XG4gIGNvbnN0IG5vcm1hbGl6ZWQgPSBub3JtYWxpemVQcmVmZXJlbmNlcyhwcmVmZXJlbmNlcyk7XG5cbiAgdHJ5IHtcbiAgICBpZiAoIWdldEFwaUNvbmZpZ3VyYXRpb24oKS5iYWNrZW5kQWxsb3dlZCkge1xuICAgICAgcmV0dXJuIG5vcm1hbGl6ZWQ7XG4gICAgfVxuXG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaFdpdGhUaW1lb3V0KFxuICAgICAgYCR7Z2V0QXBpQmFzZVVybCgpfS9hcGkvcHJlZmVyZW5jZXM/dXNlcl9pZD0ke2VuY29kZVVSSUNvbXBvbmVudChub3JtYWxpemVkLnVzZXJfaWQpfWAsXG4gICAgICB7XG4gICAgICAgIG1ldGhvZDogXCJQVVRcIixcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgIEFjY2VwdDogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgIH0sXG4gICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KG5vcm1hbGl6ZWQpLFxuICAgICAgfSxcbiAgICApO1xuXG4gICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBTYXZlIHByZWZlcmVuY2VzIGZhaWxlZCB3aXRoIEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9LmApO1xuICAgIH1cblxuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBzYWZlSnNvbihyZXNwb25zZSk7XG4gICAgaWYgKGRhdGEgPT09IG51bGwpXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJTYXZlIHByZWZlcmVuY2VzIHJldHVybmVkIGludmFsaWQgSlNPTi5cIik7XG4gICAgcmV0dXJuIG5vcm1hbGl6ZVByZWZlcmVuY2VzKFxuICAgICAgZGF0YSBhcyBQYXJ0aWFsPFNodWRkaG9QcmVmZXJlbmNlcz4gfCBudWxsIHwgdW5kZWZpbmVkLFxuICAgICk7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS53YXJuKFwiU2F2ZSBwcmVmZXJlbmNlcyBmYWlsZWQuXCIsIGVycm9yKTtcbiAgICB0aHJvdyBlcnJvcjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VXNlclByZWZlcmVuY2VzKFxuICB1c2VySWQ6IHN0cmluZyxcbik6IFByb21pc2U8U2h1ZGRob1ByZWZlcmVuY2VzPiB7XG4gIHJldHVybiBmZXRjaFByZWZlcmVuY2VzKHVzZXJJZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlVXNlclByZWZlcmVuY2VzKFxuICB1c2VySWQ6IHN0cmluZyxcbiAgcGF5bG9hZDogU2h1ZGRob1ByZWZlcmVuY2VzLFxuKTogUHJvbWlzZTxTaHVkZGhvUHJlZmVyZW5jZXM+IHtcbiAgcmV0dXJuIHNhdmVQcmVmZXJlbmNlcyh7IC4uLnBheWxvYWQsIHVzZXJfaWQ6IHVzZXJJZCB9KTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7XG4gIEZlZWRiYWNrUmVxdWVzdCxcbiAgUmV3cml0ZVJlcXVlc3QsXG4gIFJld3JpdGVSZXNwb25zZSxcbiAgVG9uZUFuYWx5c2lzUmVxdWVzdCxcbiAgVG9uZUFuYWx5c2lzUmVzcG9uc2UsXG59IGZyb20gXCJAc2hhcmVkL3NjaGVtYXMvY29udHJhY3RzXCI7XG5pbXBvcnQgeyBBSV9SRVZJRVdfVElNRU9VVF9NUyB9IGZyb20gXCJAcnVraC9odHRwXCI7XG5pbXBvcnQgeyByZXF1ZXN0IH0gZnJvbSBcIi4vdHJhbnNwb3J0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBzZW5kRmVlZGJhY2socGF5bG9hZDogRmVlZGJhY2tSZXF1ZXN0KTogUHJvbWlzZTx2b2lkPiB7XG4gIHJldHVybiByZXF1ZXN0PHZvaWQ+KFwiL2FwaS9mZWVkYmFja1wiLCB7XG4gICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICBib2R5OiBKU09OLnN0cmluZ2lmeShwYXlsb2FkKSxcbiAgfSk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlcXVlc3RXcml0aW5nUmVzdWx0PFQgZXh0ZW5kcyBvYmplY3Q+KFxuICBwYXRoOiBzdHJpbmcsXG4gIHBheWxvYWQ6IFJld3JpdGVSZXF1ZXN0IHwgVG9uZUFuYWx5c2lzUmVxdWVzdCxcbiAgc2lnbmFsPzogQWJvcnRTaWduYWwsXG4pOiBQcm9taXNlPFQ+IHtcbiAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCByZXF1ZXN0PHsgcmVzdWx0PzogVCB9IHwgVD4oXG4gICAgcGF0aCxcbiAgICB7IG1ldGhvZDogXCJQT1NUXCIsIHNpZ25hbCwgYm9keTogSlNPTi5zdHJpbmdpZnkocGF5bG9hZCkgfSxcbiAgICBBSV9SRVZJRVdfVElNRU9VVF9NUyxcbiAgKS5jYXRjaCgoZXJyb3I6IHVua25vd24pID0+IHtcbiAgICBzaWduYWw/LnRocm93SWZBYm9ydGVkKCk7XG4gICAgdGhyb3cgZXJyb3I7XG4gIH0pO1xuICBzaWduYWw/LnRocm93SWZBYm9ydGVkKCk7XG4gIHJldHVybiAoXG4gICAgXCJyZXN1bHRcIiBpbiByZXNwb25zZSAmJiByZXNwb25zZS5yZXN1bHQgPyByZXNwb25zZS5yZXN1bHQgOiByZXNwb25zZVxuICApIGFzIFQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXdyaXRlVGV4dChcbiAgcGF5bG9hZDogUmV3cml0ZVJlcXVlc3QsXG4gIHsgc2lnbmFsIH06IHsgc2lnbmFsPzogQWJvcnRTaWduYWwgfSA9IHt9LFxuKTogUHJvbWlzZTxSZXdyaXRlUmVzcG9uc2U+IHtcbiAgcmV0dXJuIHJlcXVlc3RXcml0aW5nUmVzdWx0KFwiL2FwaS9yZXdyaXRlXCIsIHBheWxvYWQsIHNpZ25hbCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhbmFseXplVG9uZShcbiAgcGF5bG9hZDogVG9uZUFuYWx5c2lzUmVxdWVzdCxcbiAgeyBzaWduYWwgfTogeyBzaWduYWw/OiBBYm9ydFNpZ25hbCB9ID0ge30sXG4pOiBQcm9taXNlPFRvbmVBbmFseXNpc1Jlc3BvbnNlPiB7XG4gIHJldHVybiByZXF1ZXN0V3JpdGluZ1Jlc3VsdChcIi9hcGkvdG9uZVwiLCBwYXlsb2FkLCBzaWduYWwpO1xufVxuIiwgImV4cG9ydCB7IGZldGNoV2l0aFRpbWVvdXQgfSBmcm9tIFwiQHJ1a2gvaHR0cFwiO1xuZXhwb3J0IHtcbiAgY2xlYXJBcGlCYXNlVXJsT3ZlcnJpZGUsXG4gIGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24sXG4gIGdldEFwaUJhc2VVcmwsXG4gIGdldEFwaUNvbmZpZ3VyYXRpb24sXG4gIGlzTG9jYWxBcGlCYXNlVXJsLFxuICBpc0xvY2FsQnJvd3Nlck9yaWdpbixcbiAgcmVhZFN0b3JlZEFwaUJhc2VVcmwsXG4gIHNldEFwaUJhc2VVcmxPdmVycmlkZSxcbiAgdHlwZSBBcGlDb25maWd1cmF0aW9uU3RhdGUsXG59IGZyb20gXCIuL2FwaS9jb25maWd1cmF0aW9uXCI7XG5leHBvcnQge1xuICBhbmFseXplVGV4dCxcbiAgYnVpbGRDaGVja1JlcXVlc3RCb2R5LFxuICBnZXRMbG1SZXZpZXdKb2IsXG4gIHJ1bkFpQ2hlY2ssXG59IGZyb20gXCIuL2FwaS9jaGVja3NcIjtcbmV4cG9ydCB7XG4gIGZyaWVuZGx5TGxtV2FybmluZyxcbiAgZ2F0ZXdheUNoZWNrVG9BbmFseXplUmVzcG9uc2UsXG59IGZyb20gXCIuL2FwaS9jaGVjay1yZXNwb25zZVwiO1xuZXhwb3J0IHR5cGUge1xuICBBaUNoZWNrQXBpUmVzcG9uc2UsXG4gIEdhdGV3YXlDaGVja1Jlc3BvbnNlLFxuICBHYXRld2F5U3VnZ2VzdGlvbixcbiAgTGxtUmV2aWV3Sm9iUmVzcG9uc2UsXG59IGZyb20gXCIuL2FwaS9jaGVjay10eXBlc1wiO1xuZXhwb3J0IHtcbiAgY2hlY2tCYWNrZW5kSGVhbHRoLFxuICBnZXRIZWFsdGgsXG4gIGdldEhlYWx0aERlZXAsXG4gIGdldExsbURlYnVnLFxuICB0eXBlIEJhY2tlbmRIZWFsdGhSZXNwb25zZSxcbiAgdHlwZSBMbG1EZWJ1Z1Jlc3BvbnNlLFxufSBmcm9tIFwiLi9hcGkvaGVhbHRoXCI7XG5leHBvcnQge1xuICBmZXRjaFByZWZlcmVuY2VzLFxuICBnZXRVc2VyUHJlZmVyZW5jZXMsXG4gIHNhdmVQcmVmZXJlbmNlcyxcbiAgc2F2ZVVzZXJQcmVmZXJlbmNlcyxcbn0gZnJvbSBcIi4vYXBpL3ByZWZlcmVuY2VzXCI7XG5leHBvcnQgeyBkZXNjcmliZVJlcXVlc3RGYWlsdXJlIH0gZnJvbSBcIi4vYXBpL3RyYW5zcG9ydFwiO1xuZXhwb3J0IHsgYW5hbHl6ZVRvbmUsIHJld3JpdGVUZXh0LCBzZW5kRmVlZGJhY2sgfSBmcm9tIFwiLi9hcGkvd3JpdGluZy10b29sc1wiO1xuIiwgImltcG9ydCBhc3NlcnQgZnJvbSBcIm5vZGU6YXNzZXJ0L3N0cmljdFwiO1xuaW1wb3J0IHRlc3QgZnJvbSBcIm5vZGU6dGVzdFwiO1xuaW1wb3J0IHsgZXhpc3RzU3luYywgcmVhZGRpclN5bmMsIHJlYWRGaWxlU3luYyB9IGZyb20gXCJub2RlOmZzXCI7XG5pbXBvcnQgeyBqb2luIH0gZnJvbSBcIm5vZGU6cGF0aFwiO1xuXG5pbXBvcnQge1xuICBhbmFseXplVGV4dCxcbiAgYW5hbHl6ZVRvbmUsXG4gIGJ1aWxkQ2hlY2tSZXF1ZXN0Qm9keSxcbiAgY2hlY2tCYWNrZW5kSGVhbHRoLFxuICBkZXNjcmliZVJlcXVlc3RGYWlsdXJlLFxuICBkZXJpdmVBcGlDb25maWd1cmF0aW9uLFxuICBzZW5kRmVlZGJhY2ssXG4gIGZldGNoUHJlZmVyZW5jZXMsXG4gIGdldFVzZXJQcmVmZXJlbmNlcyxcbiAgc2F2ZVVzZXJQcmVmZXJlbmNlcyxcbiAgZmV0Y2hXaXRoVGltZW91dCxcbiAgZ2F0ZXdheUNoZWNrVG9BbmFseXplUmVzcG9uc2UsXG4gIGZyaWVuZGx5TGxtV2FybmluZyxcbiAgcmVhZFN0b3JlZEFwaUJhc2VVcmwsXG4gIHJld3JpdGVUZXh0LFxuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUsXG59IGZyb20gXCIuL2FwaVwiO1xuaW1wb3J0IHsgREVGQVVMVF9QUkVGRVJFTkNFUyB9IGZyb20gXCIuL3ByZWZlcmVuY2VzXCI7XG5cbnRlc3QoXCJkZXJpdmVBcGlDb25maWd1cmF0aW9uIGRlZmF1bHRzIGxvY2FsIGRldmVsb3BtZW50IHRvIHRoZSBUeXBlU2NyaXB0IGdhdGV3YXlcIiwgKCkgPT4ge1xuICBjb25zdCBsb2NhbENvbmZpZyA9IGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgIGJyb3dzZXJIb3N0bmFtZTogXCJsb2NhbGhvc3RcIixcbiAgICBjb25maWd1cmVkQmFzZVVybDogbnVsbCxcbiAgICBzdG9yZWRCYXNlVXJsOiBudWxsLFxuICB9KTtcblxuICBhc3NlcnQuZXF1YWwobG9jYWxDb25maWcuYmFja2VuZEFsbG93ZWQsIHRydWUpO1xuICBhc3NlcnQuZXF1YWwobG9jYWxDb25maWcuYXBpQmFzZVVybCwgXCJodHRwOi8vMTI3LjAuMC4xOjQwMDBcIik7XG4gIGFzc2VydC5lcXVhbChsb2NhbENvbmZpZy5sb2NhbEZhbGxiYWNrRW5hYmxlZCwgZmFsc2UpO1xufSk7XG5cbnRlc3QoXCJkZXJpdmVBcGlDb25maWd1cmF0aW9uIHVzZXMgVklURV9BUElfQkFTRV9VUkwgYW5kIG5vcm1hbGl6ZXMgdHJhaWxpbmcgc2xhc2hlc1wiLCAoKSA9PiB7XG4gIGNvbnN0IGNvbmZpZyA9IGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgIGJyb3dzZXJIb3N0bmFtZTogXCJzaHVkZGhvLXdlYi1lZGl0b3IudmVyY2VsLmFwcFwiLFxuICAgIGNvbmZpZ3VyZWRCYXNlVXJsOiBcImh0dHBzOi8vYXBpLnNodWRkaG8uZXhhbXBsZS9cIixcbiAgICBzdG9yZWRCYXNlVXJsOiBudWxsLFxuICAgIGlzUHJvZHVjdGlvbkJ1aWxkOiB0cnVlLFxuICB9KTtcblxuICBhc3NlcnQuZXF1YWwoY29uZmlnLmJhY2tlbmRBbGxvd2VkLCB0cnVlKTtcbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5hcGlCYXNlVXJsLCBcImh0dHBzOi8vYXBpLnNodWRkaG8uZXhhbXBsZVwiKTtcbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5oYXJkV2FybmluZywgbnVsbCk7XG59KTtcblxudGVzdChcInByb2R1Y3Rpb24gVklURV9BUElfQkFTRV9VUkwgdGFrZXMgcHJpb3JpdHkgb3ZlciBzdGFsZSBsb2NhbFN0b3JhZ2Ugb3ZlcnJpZGVcIiwgKCkgPT4ge1xuICBjb25zdCBjb25maWcgPSBkZXJpdmVBcGlDb25maWd1cmF0aW9uKHtcbiAgICBicm93c2VySG9zdG5hbWU6IFwic2h1ZGRoby13ZWItZWRpdG9yLnZlcmNlbC5hcHBcIixcbiAgICBjb25maWd1cmVkQmFzZVVybDogXCJodHRwczovL3NodWRkaG8tYXBpLm9ucmVuZGVyLmNvbVwiLFxuICAgIHN0b3JlZEJhc2VVcmw6IFwiaHR0cHM6Ly9vbGQtYmFja2VuZC5leGFtcGxlLnRlc3RcIixcbiAgICBpc1Byb2R1Y3Rpb25CdWlsZDogdHJ1ZSxcbiAgfSk7XG5cbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5hcGlCYXNlVXJsLCBcImh0dHBzOi8vc2h1ZGRoby1hcGkub25yZW5kZXIuY29tXCIpO1xuICBhc3NlcnQuZXF1YWwoY29uZmlnLmFwaUJhc2VVcmxTb3VyY2UsIFwiZW52aXJvbm1lbnRcIik7XG4gIGFzc2VydC5lcXVhbChjb25maWcuZW52QXBpQmFzZVVybFByZXNlbnQsIHRydWUpO1xuICBhc3NlcnQuZXF1YWwoY29uZmlnLmxvY2FsU3RvcmFnZU92ZXJyaWRlUHJlc2VudCwgdHJ1ZSk7XG4gIGFzc2VydC5lcXVhbChjb25maWcubG9jYWxTdG9yYWdlT3ZlcnJpZGVJZ25vcmVkLCB0cnVlKTtcbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5iYWNrZW5kQWxsb3dlZCwgdHJ1ZSk7XG4gIGFzc2VydC5lcXVhbChjb25maWcuaGFyZFdhcm5pbmcsIG51bGwpO1xufSk7XG5cbnRlc3QoXCJwcm9kdWN0aW9uIGlnbm9yZXMgbG9jYWxTdG9yYWdlIG92ZXJyaWRlIGV2ZW4gd2l0aCBleHBsaWNpdCBkZWJ1ZyBvdmVycmlkZVwiLCAoKSA9PiB7XG4gIGNvbnN0IGNvbmZpZyA9IGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgIGJyb3dzZXJIb3N0bmFtZTogXCJzaHVkZGhvLXdlYi1lZGl0b3IudmVyY2VsLmFwcFwiLFxuICAgIGNvbmZpZ3VyZWRCYXNlVXJsOiBcImh0dHBzOi8vc2h1ZGRoby1hcGkub25yZW5kZXIuY29tXCIsXG4gICAgc3RvcmVkQmFzZVVybDogXCJodHRwczovL2RlYnVnLWJhY2tlbmQuZXhhbXBsZS50ZXN0XCIsXG4gICAgaXNQcm9kdWN0aW9uQnVpbGQ6IHRydWUsXG4gICAgYWxsb3dMb2NhbFN0b3JhZ2VPdmVycmlkZTogdHJ1ZSxcbiAgfSk7XG5cbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5hcGlCYXNlVXJsLCBcImh0dHBzOi8vc2h1ZGRoby1hcGkub25yZW5kZXIuY29tXCIpO1xuICBhc3NlcnQuZXF1YWwoY29uZmlnLmFwaUJhc2VVcmxTb3VyY2UsIFwiZW52aXJvbm1lbnRcIik7XG4gIGFzc2VydC5lcXVhbChjb25maWcubG9jYWxTdG9yYWdlT3ZlcnJpZGVJZ25vcmVkLCB0cnVlKTtcbn0pO1xuXG50ZXN0KFwiZGVyaXZlQXBpQ29uZmlndXJhdGlvbiB1c2VzIHRoZSBzYW1lLW9yaWdpbiBwcm94eSB3aGVuIHByb2R1Y3Rpb24gVklURV9BUElfQkFTRV9VUkwgaXMgbWlzc2luZ1wiLCAoKSA9PiB7XG4gIGNvbnN0IGNvbmZpZyA9IGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgIGJyb3dzZXJIb3N0bmFtZTogXCJzaHVkZGhvLXdlYi1lZGl0b3IudmVyY2VsLmFwcFwiLFxuICAgIGNvbmZpZ3VyZWRCYXNlVXJsOiBudWxsLFxuICAgIHN0b3JlZEJhc2VVcmw6IG51bGwsXG4gICAgaXNQcm9kdWN0aW9uQnVpbGQ6IHRydWUsXG4gIH0pO1xuXG4gIGFzc2VydC5lcXVhbChjb25maWcuYmFja2VuZEFsbG93ZWQsIHRydWUpO1xuICBhc3NlcnQuZXF1YWwoY29uZmlnLmFwaUJhc2VVcmwsIFwiL2JhY2tlbmRcIik7XG4gIGFzc2VydC5lcXVhbChjb25maWcuYXBpQmFzZVVybFNvdXJjZSwgXCJzYW1lX29yaWdpbl9wcm94eVwiKTtcbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5lbnZBcGlCYXNlVXJsUHJlc2VudCwgZmFsc2UpO1xuICBhc3NlcnQuZXF1YWwoY29uZmlnLmhhcmRXYXJuaW5nLCBudWxsKTtcbn0pO1xuXG50ZXN0KFwiVmVyY2VsIGNvbmZpZ3VyYXRpb24gcHJveGllcyBiYWNrZW5kIHJvdXRlcyBiZWZvcmUgdGhlIFNQQSBmYWxsYmFja1wiLCAoKSA9PiB7XG4gIGNvbnN0IGNhbmRpZGF0ZXMgPSBbXG4gICAgam9pbihwcm9jZXNzLmN3ZCgpLCBcInZlcmNlbC5qc29uXCIpLFxuICAgIGpvaW4ocHJvY2Vzcy5jd2QoKSwgXCJhcHBzL3dlYi92ZXJjZWwuanNvblwiKSxcbiAgXTtcbiAgY29uc3QgY29uZmlnUGF0aCA9IGNhbmRpZGF0ZXMuZmluZChleGlzdHNTeW5jKTtcbiAgYXNzZXJ0Lm9rKGNvbmZpZ1BhdGgsIFwiZXhwZWN0ZWQgYSB3ZWItZWRpdG9yIFZlcmNlbCBjb25maWd1cmF0aW9uXCIpO1xuICBjb25zdCBjb25maWcgPSBKU09OLnBhcnNlKHJlYWRGaWxlU3luYyhjb25maWdQYXRoLCBcInV0ZjhcIikpO1xuXG4gIGFzc2VydC5lcXVhbChjb25maWcucmV3cml0ZXNbMF0uc291cmNlLCBcIi9iYWNrZW5kLzpwYXRoKlwiKTtcbiAgYXNzZXJ0LmVxdWFsKFxuICAgIGNvbmZpZy5yZXdyaXRlc1swXS5kZXN0aW5hdGlvbixcbiAgICBcImh0dHBzOi8vc2h1ZGRoby1hcGkub25yZW5kZXIuY29tLzpwYXRoKlwiLFxuICApO1xuICBhc3NlcnQuZXF1YWwoY29uZmlnLnJld3JpdGVzWzFdLmRlc3RpbmF0aW9uLCBcIi9pbmRleC5odG1sXCIpO1xufSk7XG5cbnRlc3QoXCJkZXJpdmVBcGlDb25maWd1cmF0aW9uIHJlamVjdHMgbG9jYWxob3N0IGZvciBkZXBsb3llZCBicm93c2VyIG9yaWdpbnNcIiwgKCkgPT4ge1xuICBjb25zdCBkZXBsb3llZENvbmZpZyA9IGRlcml2ZUFwaUNvbmZpZ3VyYXRpb24oe1xuICAgIGJyb3dzZXJIb3N0bmFtZTogXCJzaHVkZGhvLXdlYi1lZGl0b3IudmVyY2VsLmFwcFwiLFxuICAgIGNvbmZpZ3VyZWRCYXNlVXJsOiBcImh0dHA6Ly8xMjcuMC4wLjE6NDAwMFwiLFxuICAgIHN0b3JlZEJhc2VVcmw6IG51bGwsXG4gIH0pO1xuXG4gIGFzc2VydC5lcXVhbChkZXBsb3llZENvbmZpZy5iYWNrZW5kQWxsb3dlZCwgZmFsc2UpO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgZGVwbG95ZWRDb25maWcuaGFyZFdhcm5pbmcsXG4gICAgXCJUaGlzIGRlcGxveWVkIGVkaXRvciBpcyBzdGlsbCBwb2ludGluZyB0byBsb2NhbGhvc3QuIFVzZSBhIHB1YmxpYyBIVFRQUyBiYWNrZW5kIFVSTC5cIixcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKGRlcGxveWVkQ29uZmlnLmxvY2FsRmFsbGJhY2tFbmFibGVkLCBmYWxzZSk7XG59KTtcblxudGVzdChcImFuYWx5emVUZXh0IGNhbGxzIC9hcGkvY2hlY2sgb24gY29uZmlndXJlZCBnYXRld2F5IGJhc2UgVVJMXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWxGZXRjaCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIGNvbnN0IGNhbGxzOiBBcnJheTx7IHVybDogc3RyaW5nOyBib2R5OiBhbnkgfT4gPSBbXTtcbiAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiaHR0cHM6Ly9hYmMxMjMubmdyb2stZnJlZS5hcHAvXCIpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIGluaXQpID0+IHtcbiAgICBjYWxscy5wdXNoKHtcbiAgICAgIHVybDogU3RyaW5nKHVybCksXG4gICAgICBib2R5OiBKU09OLnBhcnNlKFN0cmluZyhpbml0Py5ib2R5ID8/IFwie31cIikpLFxuICAgIH0pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgICBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgIHJlcXVlc3RJZDogXCJyZXEtMVwiLFxuICAgICAgICBsYW5ndWFnZTogXCJiblwiLFxuICAgICAgICBub3JtYWxpemVkVGV4dDogXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFEXHUwOUJFXHUwOUE0IFx1MDk5Nlx1MDlCRVx1MDk4N1x1MDk2NFwiLFxuICAgICAgICBzdWdnZXN0aW9uczogW10sXG4gICAgICAgIHdhcm5pbmdzOiBbXSxcbiAgICAgIH0pLFxuICAgICAge1xuICAgICAgICBzdGF0dXM6IDIwMCxcbiAgICAgICAgaGVhZGVyczogeyBcImNvbnRlbnQtdHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgfSxcbiAgICApO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG5cbiAgdHJ5IHtcbiAgICBhd2FpdCBhbmFseXplVGV4dCh7XG4gICAgICB0ZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsXG4gICAgICBtb2RlOiBcInN0YW5kYXJkXCIsXG4gICAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBbXSxcbiAgICAgIHVzZXJfaWQ6IFwidTFcIixcbiAgICB9KTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWxGZXRjaDtcbiAgICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJcIik7XG4gIH1cblxuICBhc3NlcnQuZXF1YWwoY2FsbHNbMF0/LnVybCwgXCJodHRwczovL2FiYzEyMy5uZ3Jvay1mcmVlLmFwcC9hcGkvY2hlY2tcIik7XG4gIGFzc2VydC5lcXVhbChjYWxsc1swXT8uYm9keS5sYW5ndWFnZSwgXCJiblwiKTtcbiAgYXNzZXJ0LmRlZXBFcXVhbChjYWxsc1swXT8uYm9keS5vcHRpb25zLCB7XG4gICAgaW5jbHVkZUxMTTogZmFsc2UsXG4gICAgYXN5bmNMTE06IGZhbHNlLFxuICAgIGxsbU1vZGU6IFwibm9uZVwiLFxuICAgIG1vZGU6IFwiZmFzdFwiLFxuICB9KTtcbn0pO1xuXG50ZXN0KFwiYW5hbHl6ZVRleHQgc2VuZHMgRGVlcCBBSSBSZXZpZXcgY2FuZGlkYXRlIG9wdGlvbnNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbEZldGNoID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3QgY2FsbHM6IEFycmF5PHsgdXJsOiBzdHJpbmc7IGJvZHk6IGFueSB9PiA9IFtdO1xuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3RcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKHVybCwgaW5pdCkgPT4ge1xuICAgIGNhbGxzLnB1c2goe1xuICAgICAgdXJsOiBTdHJpbmcodXJsKSxcbiAgICAgIGJvZHk6IEpTT04ucGFyc2UoU3RyaW5nKGluaXQ/LmJvZHkgPz8gXCJ7fVwiKSksXG4gICAgfSk7XG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShcbiAgICAgIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgcmVxdWVzdElkOiBcInJlcS1haVwiLFxuICAgICAgICBsYW5ndWFnZTogXCJiblwiLFxuICAgICAgICBub3JtYWxpemVkVGV4dDogXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFEXHUwOUJFXHUwOUE0IFx1MDk5Nlx1MDlCRVx1MDk4N1x1MDk2NFwiLFxuICAgICAgICBzdWdnZXN0aW9uczogW10sXG4gICAgICAgIHdhcm5pbmdzOiBbXSxcbiAgICAgICAgbGxtX3JlcXVlc3RlZDogdHJ1ZSxcbiAgICAgICAgbGxtX2F0dGVtcHRlZDogdHJ1ZSxcbiAgICAgICAgbGxtX3N0YXR1czogXCJjb21wbGV0ZWRfZW1wdHlcIixcbiAgICAgIH0pLFxuICAgICAgeyBzdGF0dXM6IDIwMCwgaGVhZGVyczogeyBcImNvbnRlbnQtdHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9IH0sXG4gICAgKTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuXG4gIHRyeSB7XG4gICAgYXdhaXQgYW5hbHl6ZVRleHQoXG4gICAgICB7XG4gICAgICAgIHRleHQ6IFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBRFx1MDlCRVx1MDlBNCBcdTA5OTZcdTA5QkVcdTA5ODdcdTA5NjRcIixcbiAgICAgICAgbW9kZTogXCJzdGFuZGFyZFwiLFxuICAgICAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBbXSxcbiAgICAgICAgdXNlcl9pZDogXCJ1MVwiLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaW5jbHVkZUxMTTogdHJ1ZSxcbiAgICAgICAgYXN5bmNMTE06IGZhbHNlLFxuICAgICAgICBsbG1Nb2RlOiBcInJldmlld19jYW5kaWRhdGVzXCIsXG4gICAgICAgIG1vZGU6IFwic21hcnRcIixcbiAgICAgIH0sXG4gICAgKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWxGZXRjaDtcbiAgICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJcIik7XG4gIH1cblxuICBhc3NlcnQuZXF1YWwoY2FsbHNbMF0/LnVybCwgXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3QvYXBpL2NoZWNrXCIpO1xuICBhc3NlcnQuZGVlcEVxdWFsKGNhbGxzWzBdPy5ib2R5Lm9wdGlvbnMsIHtcbiAgICBpbmNsdWRlTExNOiB0cnVlLFxuICAgIGFzeW5jTExNOiBmYWxzZSxcbiAgICBsbG1Nb2RlOiBcInJldmlld19jYW5kaWRhdGVzXCIsXG4gICAgbW9kZTogXCJzbWFydFwiLFxuICB9KTtcbn0pO1xuXG50ZXN0KFwiZmV0Y2hXaXRoVGltZW91dCByZWplY3RzIHdpdGggZnJpZW5kbHkgdGltZW91dCBlcnJvclwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jIChfdXJsLCBpbml0KSA9PlxuICAgIG5ldyBQcm9taXNlPFJlc3BvbnNlPigoX3Jlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgaW5pdD8uc2lnbmFsPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgICBcImFib3J0XCIsXG4gICAgICAgICgpID0+IHJlamVjdChuZXcgRE9NRXhjZXB0aW9uKFwiYWJvcnRlZFwiLCBcIkFib3J0RXJyb3JcIikpLFxuICAgICAgICB7XG4gICAgICAgICAgb25jZTogdHJ1ZSxcbiAgICAgICAgfSxcbiAgICAgICk7XG4gICAgfSkpIGFzIHR5cGVvZiBmZXRjaDtcblxuICB0cnkge1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgKCkgPT4gZmV0Y2hXaXRoVGltZW91dChcImh0dHBzOi8vYXBpLmV4YW1wbGUudGVzdC9oZWFsdGhcIiwge30sIDEpLFxuICAgICAgL1JlcXVlc3QgdGltZWQgb3V0LiBQbGVhc2UgdHJ5IGFnYWluIG9yIGNoZWNrIGJhY2tlbmQgZGVwbG95bWVudC4vLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gIH1cbn0pO1xuXG50ZXN0KFwicmVxdWVzdCBkaWFnbm9zdGljcyBjbGFzc2lmeSB0aW1lb3V0IGFuZCBDT1JTL25ldHdvcmsgZmFpbHVyZXNcIiwgKCkgPT4ge1xuICBhc3NlcnQubWF0Y2goXG4gICAgZGVzY3JpYmVSZXF1ZXN0RmFpbHVyZShcbiAgICAgIE9iamVjdC5hc3NpZ24obmV3IEVycm9yKFwiUmVxdWVzdCB0aW1lZCBvdXRcIiksIHtcbiAgICAgICAgbmFtZTogXCJGZXRjaFRpbWVvdXRFcnJvclwiLFxuICAgICAgICB0aW1lb3V0TXM6IDIwMDAwLFxuICAgICAgfSksXG4gICAgICBcImh0dHBzOi8vYXBpLmV4YW1wbGUudGVzdC9oZWFsdGhcIixcbiAgICApLFxuICAgIC9CYWNrZW5kIHRpbWVvdXQvLFxuICApO1xuICBhc3NlcnQubWF0Y2goXG4gICAgZGVzY3JpYmVSZXF1ZXN0RmFpbHVyZShcbiAgICAgIG5ldyBUeXBlRXJyb3IoXCJGYWlsZWQgdG8gZmV0Y2hcIiksXG4gICAgICBcImh0dHBzOi8vYXBpLmV4YW1wbGUudGVzdC9oZWFsdGhcIixcbiAgICApLFxuICAgIC9DT1JTXFwvbmV0d29yayBmYWlsdXJlLyxcbiAgKTtcbn0pO1xuXG50ZXN0KFwiZnJvbnRlbmQgc291cmNlIGRvZXMgbm90IHJlZmVyZW5jZSBwcml2YXRlIExMTSBBUEkga2V5IHZhcmlhYmxlIG5hbWVzXCIsICgpID0+IHtcbiAgY29uc3QgYXBwID0gZXhpc3RzU3luYyhqb2luKHByb2Nlc3MuY3dkKCksIFwidml0ZS5jb25maWcudHNcIikpXG4gICAgPyBwcm9jZXNzLmN3ZCgpXG4gICAgOiBqb2luKHByb2Nlc3MuY3dkKCksIFwiYXBwcy93ZWJcIik7XG4gIGNvbnN0IHdyaXRpbmcgPSBqb2luKGFwcCwgXCIuLi8uLi9wYWNrYWdlcy93cml0aW5nLWVkaXRvci9zcmNcIik7XG4gIGNvbnN0IGZpbGVzID0gW1wic3JjL21haW4udHN4XCIsIFwidml0ZS5jb25maWcudHNcIl0ubWFwKChmaWxlKSA9PlxuICAgIGpvaW4oYXBwLCBmaWxlKSxcbiAgKTtcbiAgZmlsZXMucHVzaChcbiAgICAuLi5yZWFkZGlyU3luYyh3cml0aW5nLCB7IHJlY3Vyc2l2ZTogdHJ1ZSwgd2l0aEZpbGVUeXBlczogdHJ1ZSB9KVxuICAgICAgLmZpbHRlcihcbiAgICAgICAgKGVudHJ5KSA9PlxuICAgICAgICAgIGVudHJ5LmlzRmlsZSgpICYmXG4gICAgICAgICAgL1xcLnRzeD8kLy50ZXN0KGVudHJ5Lm5hbWUpICYmXG4gICAgICAgICAgIS9cXC50ZXN0XFwuLy50ZXN0KGVudHJ5Lm5hbWUpLFxuICAgICAgKVxuICAgICAgLm1hcCgoZW50cnkpID0+IGpvaW4oZW50cnkucGFyZW50UGF0aCwgZW50cnkubmFtZSkpLFxuICApO1xuICBmb3IgKGNvbnN0IHBhdGggb2YgZmlsZXMpIHtcbiAgICBjb25zdCBjb250ZW50cyA9IHJlYWRGaWxlU3luYyhwYXRoLCBcInV0ZjhcIik7XG4gICAgY29uc3QgcHJpdmF0ZUtleVBhdHRlcm4gPSBuZXcgUmVnRXhwKFxuICAgICAgYCR7XCJPUEVOQUlcIn1fQVBJX0tFWXwke1wiT1BFTlJPVVRFUlwifV9BUElfS0VZYCxcbiAgICApO1xuICAgIGFzc2VydC5kb2VzTm90TWF0Y2goY29udGVudHMsIHByaXZhdGVLZXlQYXR0ZXJuKTtcbiAgfVxufSk7XG5cbmNvbnN0IHdyaXRpbmdUb29sQ2FzZXMgPSBbXG4gIHtcbiAgICBwYXRoOiBcIi9hcGkvcmV3cml0ZVwiLFxuICAgIHJ1bjogKHNpZ25hbD86IEFib3J0U2lnbmFsKSA9PlxuICAgICAgcmV3cml0ZVRleHQoeyB0ZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QjJcdTA5QkZcdTA5OTZcdTA5QkZcdTA5NjRcIiwgaW50ZW50OiBcImZvcm1hbFwiIH0sIHsgc2lnbmFsIH0pLFxuICB9LFxuICB7XG4gICAgcGF0aDogXCIvYXBpL3RvbmVcIixcbiAgICBydW46IChzaWduYWw/OiBBYm9ydFNpZ25hbCkgPT5cbiAgICAgIGFuYWx5emVUb25lKHsgdGV4dDogXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUIyXHUwOUJGXHUwOTk2XHUwOUJGXHUwOTY0XCIgfSwgeyBzaWduYWwgfSksXG4gIH0sXG5dO1xuXG5mb3IgKGNvbnN0IHsgcGF0aCwgcnVuIH0gb2Ygd3JpdGluZ1Rvb2xDYXNlcykge1xuICB0ZXN0KGAke3BhdGh9IHByZXNlcnZlcyByZXF1ZXN0IHNoYXBlIGFuZCBmb3J3YXJkcyBjYW5jZWxsYXRpb24gdGhyb3VnaCBhIHBlbmRpbmcgcmVzcG9uc2VgLCBhc3luYyAoY29udGV4dCkgPT4ge1xuICAgIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgbGV0IHJlcXVlc3RTaWduYWw6IEFib3J0U2lnbmFsIHwgdW5kZWZpbmVkO1xuICAgIGxldCByZXF1ZXN0Qm9keTogb2JqZWN0IHwgdW5kZWZpbmVkO1xuICAgIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICAgIHNldEFwaUJhc2VVcmxPdmVycmlkZShcImh0dHBzOi8vd3JpdGluZy5leGFtcGxlLnRlc3RcIik7XG4gICAgY29udGV4dC5hZnRlcigoKSA9PiB7XG4gICAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWxGZXRjaDtcbiAgICAgIHNldEFwaUJhc2VVcmxPdmVycmlkZShcIlwiKTtcbiAgICB9KTtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gKHVybCwgaW5pdCkgPT4ge1xuICAgICAgYXNzZXJ0Lm9rKFN0cmluZyh1cmwpLmVuZHNXaXRoKHBhdGgpKTtcbiAgICAgIGFzc2VydC5lcXVhbChpbml0Py5tZXRob2QsIFwiUE9TVFwiKTtcbiAgICAgIHJlcXVlc3RCb2R5ID0gSlNPTi5wYXJzZShTdHJpbmcoaW5pdD8uYm9keSkpO1xuICAgICAgcmVxdWVzdFNpZ25hbCA9IGluaXQ/LnNpZ25hbCA/PyB1bmRlZmluZWQ7XG4gICAgICByZXR1cm4gbmV3IFByb21pc2U8UmVzcG9uc2U+KChfcmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgIHJlcXVlc3RTaWduYWw/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICAgXCJhYm9ydFwiLFxuICAgICAgICAgICgpID0+IHJlamVjdChyZXF1ZXN0U2lnbmFsPy5yZWFzb24pLFxuICAgICAgICAgIHsgb25jZTogdHJ1ZSB9LFxuICAgICAgICApO1xuICAgICAgfSk7XG4gICAgfTtcblxuICAgIGNvbnN0IHBlbmRpbmcgPSBydW4oY29udHJvbGxlci5zaWduYWwpO1xuICAgIGNvbnRyb2xsZXIuYWJvcnQoKTtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhwZW5kaW5nLCB7IG5hbWU6IFwiQWJvcnRFcnJvclwiIH0pO1xuICAgIGFzc2VydC5lcXVhbChyZXF1ZXN0U2lnbmFsPy5hYm9ydGVkLCB0cnVlKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKHJlcXVlc3RCb2R5LCB7XG4gICAgICB0ZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QjJcdTA5QkZcdTA5OTZcdTA5QkZcdTA5NjRcIixcbiAgICAgIC4uLihwYXRoID09PSBcIi9hcGkvcmV3cml0ZVwiID8geyBpbnRlbnQ6IFwiZm9ybWFsXCIgfSA6IHt9KSxcbiAgICB9KTtcbiAgfSk7XG5cbiAgdGVzdChgJHtwYXRofSBkaXNjYXJkcyBhIGxhdGUgcmVzdWx0IGV2ZW4gaWYgZmV0Y2ggaWdub3JlcyBjYW5jZWxsYXRpb25gLCBhc3luYyAoY29udGV4dCkgPT4ge1xuICAgIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgY29uc3Qgb3JpZ2luYWxGZXRjaCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiaHR0cHM6Ly93cml0aW5nLmV4YW1wbGUudGVzdFwiKTtcbiAgICBjb250ZXh0LmFmdGVyKCgpID0+IHtcbiAgICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbEZldGNoO1xuICAgICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiXCIpO1xuICAgIH0pO1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBhc3luYyAoKSA9PiB7XG4gICAgICBjb250cm9sbGVyLmFib3J0KCk7XG4gICAgICByZXR1cm4gUmVzcG9uc2UuanNvbih7IHJlc3VsdDogeyB3YXJuaW5nczogW10gfSB9KTtcbiAgICB9O1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKHJ1bihjb250cm9sbGVyLnNpZ25hbCksIHsgbmFtZTogXCJBYm9ydEVycm9yXCIgfSk7XG4gIH0pO1xufVxuXG50ZXN0KFwiYnVpbGRDaGVja1JlcXVlc3RCb2R5IHJldHVybnMgY2xlYW4gSlNPTiBwYXlsb2FkXCIsICgpID0+IHtcbiAgY29uc3QgcXVpY2sgPSBidWlsZENoZWNrUmVxdWVzdEJvZHkoXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFEXHUwOUJFXHUwOUE0IFx1MDk5Nlx1MDlCRVx1MDk4N1x1MDk2NFwiLCB7XG4gICAgaW5jbHVkZUxMTTogZmFsc2UsXG4gICAgYXN5bmNMTE06IGZhbHNlLFxuICAgIG1vZGU6IFwiZmFzdFwiLFxuICAgIGxsbU1vZGU6IFwibm9uZVwiLFxuICB9KTtcbiAgYXNzZXJ0LmRlZXBFcXVhbChxdWljaywge1xuICAgIHRleHQ6IFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBRFx1MDlCRVx1MDlBNCBcdTA5OTZcdTA5QkVcdTA5ODdcdTA5NjRcIixcbiAgICBsYW5ndWFnZTogXCJiblwiLFxuICAgIG9wdGlvbnM6IHtcbiAgICAgIGluY2x1ZGVMTE06IGZhbHNlLFxuICAgICAgYXN5bmNMTE06IGZhbHNlLFxuICAgICAgbGxtTW9kZTogXCJub25lXCIsXG4gICAgICBtb2RlOiBcImZhc3RcIixcbiAgICB9LFxuICB9KTtcblxuICBjb25zdCBkZWVwID0gYnVpbGRDaGVja1JlcXVlc3RCb2R5KFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBRFx1MDlCRVx1MDlBNCBcdTA5OTZcdTA5QkVcdTA5ODdcdTA5NjRcIiwge1xuICAgIGluY2x1ZGVMTE06IHRydWUsXG4gICAgYXN5bmNMTE06IHRydWUsXG4gICAgbW9kZTogXCJzbWFydFwiLFxuICAgIGxsbU1vZGU6IFwicmV2aWV3X2NhbmRpZGF0ZXNcIixcbiAgfSk7XG4gIGFzc2VydC5lcXVhbChkZWVwLm9wdGlvbnMubW9kZSwgXCJzbWFydFwiKTtcbiAgYXNzZXJ0LmVxdWFsKGRlZXAub3B0aW9ucy5sbG1Nb2RlLCBcInJldmlld19jYW5kaWRhdGVzXCIpO1xufSk7XG5cbnRlc3QoXCJhbmFseXplVGV4dCBzdXJmYWNlcyBiYWNrZW5kIDQyMi81MDAgZGV0YWlsIHBheWxvYWRzXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWxGZXRjaCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIHNldEFwaUJhc2VVcmxPdmVycmlkZShcImh0dHBzOi8vYXBpLmV4YW1wbGUudGVzdFwiKTtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAoKSA9PlxuICAgIG5ldyBSZXNwb25zZShcbiAgICAgIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgZXJyb3I6IFwiY2Fub25pY2FsX3BheWxvYWRfdmFsaWRhdGlvbl9lcnJvclwiLFxuICAgICAgfSksXG4gICAgICB7XG4gICAgICAgIHN0YXR1czogNDIyLFxuICAgICAgICBoZWFkZXJzOiB7IFwiY29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgICB9LFxuICAgICkpIGFzIHR5cGVvZiBmZXRjaDtcbiAgdHJ5IHtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgICgpID0+XG4gICAgICAgIGFuYWx5emVUZXh0KHtcbiAgICAgICAgICB0ZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsXG4gICAgICAgICAgbW9kZTogXCJzdGFuZGFyZFwiLFxuICAgICAgICAgIHBlcnNvbmFsX2RpY3Rpb25hcnk6IFtdLFxuICAgICAgICAgIHVzZXJfaWQ6IFwidTFcIixcbiAgICAgICAgfSksXG4gICAgICAvQmFja2VuZCBmYWlsZWQ6IEhUVFAgNDIyLyxcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbEZldGNoO1xuICAgIHNldEFwaUJhc2VVcmxPdmVycmlkZShcIlwiKTtcbiAgfVxufSk7XG5cbnRlc3QoXCJhbmFseXplVGV4dCBzdXJmYWNlcyBpbnZhbGlkIGJhY2tlbmQgSlNPTiBkaWFnbm9zdGljc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3RcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKCkgPT5cbiAgICBuZXcgUmVzcG9uc2UoXCJub3QtanNvblwiLCB7XG4gICAgICBzdGF0dXM6IDIwMCxcbiAgICAgIGhlYWRlcnM6IHsgXCJjb250ZW50LXR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICB9KSkgYXMgdHlwZW9mIGZldGNoO1xuXG4gIHRyeSB7XG4gICAgYXdhaXQgYXNzZXJ0LnJlamVjdHMoXG4gICAgICAoKSA9PlxuICAgICAgICBhbmFseXplVGV4dCh7XG4gICAgICAgICAgdGV4dDogXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFEXHUwOUJFXHUwOUE0IFx1MDk5Nlx1MDlCRVx1MDk4N1x1MDk2NFwiLFxuICAgICAgICAgIG1vZGU6IFwic3RhbmRhcmRcIixcbiAgICAgICAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBbXSxcbiAgICAgICAgICB1c2VyX2lkOiBcInUxXCIsXG4gICAgICAgIH0pLFxuICAgICAgL0JhY2tlbmQgSlNPTiBpbnZhbGlkLyxcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbEZldGNoO1xuICAgIHNldEFwaUJhc2VVcmxPdmVycmlkZShcIlwiKTtcbiAgfVxufSk7XG5cbnRlc3QoXCJzZW5kRmVlZGJhY2sgcG9zdHMgZnVsbCBwYXlsb2FkIHRvIC9hcGkvZmVlZGJhY2sgKG5vdCAvYXBpL2V2ZW50cylcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbEZldGNoID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3QgY2FsbHM6IEFycmF5PHsgdXJsOiBzdHJpbmc7IGJvZHk6IHVua25vd24gfT4gPSBbXTtcbiAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiaHR0cHM6Ly9hcGkuZXhhbXBsZS50ZXN0XCIpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIGluaXQpID0+IHtcbiAgICBjYWxscy5wdXNoKHtcbiAgICAgIHVybDogU3RyaW5nKHVybCksXG4gICAgICBib2R5OiBKU09OLnBhcnNlKFN0cmluZyhpbml0Py5ib2R5ID8/IFwie31cIikpLFxuICAgIH0pO1xuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoSlNPTi5zdHJpbmdpZnkoeyBvazogdHJ1ZSB9KSwge1xuICAgICAgc3RhdHVzOiAyMDAsXG4gICAgICBoZWFkZXJzOiB7IFwiY29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0sXG4gICAgfSk7XG4gIH0pIGFzIHR5cGVvZiBmZXRjaDtcbiAgY29uc3QgcGF5bG9hZCA9IHtcbiAgICBzdWdnZXN0aW9uX2lkOiBcIlNVR0dfNDJcIixcbiAgICBhY3Rpb246IFwiYWNjZXB0ZWRcIixcbiAgICB0ZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XCIsXG4gICAgcmVwbGFjZW1lbnQ6IFwiXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsXG4gICAgZmVlZGJhY2tfa2V5OiBcImZiay0xXCIsXG4gICAgcnVsZV9pZDogXCJibi5ydWxlXCIsXG4gICAgc3VidHlwZTogXCJncmFtbWFyX2Vycm9yXCIsXG4gICAgc291cmNlOiBcInJ1bGVcIiBhcyBjb25zdCxcbiAgICBvcmlnaW5hbF90ZXh0OiBcIlx1MDk5Nlx1MDlCRVx1MDk4N1wiLFxuICAgIHVzZXJfaWQ6IFwidS0xXCIsXG4gIH07XG4gIHRyeSB7XG4gICAgYXdhaXQgc2VuZEZlZWRiYWNrKHBheWxvYWQpO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbEZldGNoO1xuICAgIHNldEFwaUJhc2VVcmxPdmVycmlkZShcIlwiKTtcbiAgfVxuICBhc3NlcnQuZXF1YWwoY2FsbHMubGVuZ3RoLCAxKTtcbiAgYXNzZXJ0LmVxdWFsKGNhbGxzWzBdPy51cmwsIFwiaHR0cHM6Ly9hcGkuZXhhbXBsZS50ZXN0L2FwaS9mZWVkYmFja1wiKTtcbiAgYXNzZXJ0LmRlZXBFcXVhbChjYWxsc1swXT8uYm9keSwgcGF5bG9hZCk7XG59KTtcblxudGVzdChcImRlcml2ZUFwaUNvbmZpZ3VyYXRpb24ga2VlcHMgbG9jYWwgZmFsbGJhY2sgYmVoaW5kIGFuIGV4cGxpY2l0IGRldiBmbGFnXCIsICgpID0+IHtcbiAgY29uc3QgY29uZmlnID0gZGVyaXZlQXBpQ29uZmlndXJhdGlvbih7XG4gICAgYnJvd3Nlckhvc3RuYW1lOiBcInNodWRkaG8td2ViLWVkaXRvci52ZXJjZWwuYXBwXCIsXG4gICAgY29uZmlndXJlZEJhc2VVcmw6IFwiaHR0cHM6Ly9hcGkuc2h1ZGRoby5leGFtcGxlXCIsXG4gICAgc3RvcmVkQmFzZVVybDogbnVsbCxcbiAgICBlbmFibGVMb2NhbEZhbGxiYWNrOiB0cnVlLFxuICB9KTtcblxuICBhc3NlcnQuZXF1YWwoY29uZmlnLmJhY2tlbmRBbGxvd2VkLCB0cnVlKTtcbiAgYXNzZXJ0LmVxdWFsKGNvbmZpZy5sb2NhbEZhbGxiYWNrRW5hYmxlZCwgdHJ1ZSk7XG59KTtcblxudGVzdChcImZldGNoUHJlZmVyZW5jZXMgcmV0dXJucyBERUZBVUxUX1BSRUZFUkVOQ0VTIHdoZW4gL2FwaS9wcmVmZXJlbmNlcyByZXR1cm5zIDQwNFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3RcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKCkgPT5cbiAgICBuZXcgUmVzcG9uc2UoSlNPTi5zdHJpbmdpZnkoeyBkZXRhaWw6IFwiTm90IGZvdW5kXCIgfSksIHtcbiAgICAgIHN0YXR1czogNDA0LFxuICAgICAgaGVhZGVyczogeyBcImNvbnRlbnQtdHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgIH0pKSBhcyB0eXBlb2YgZmV0Y2g7XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBwcmVmZXJlbmNlcyA9IGF3YWl0IGZldGNoUHJlZmVyZW5jZXMoKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKHByZWZlcmVuY2VzLCBERUZBVUxUX1BSRUZFUkVOQ0VTKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWxGZXRjaDtcbiAgICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJcIik7XG4gIH1cbn0pO1xuXG50ZXN0KFwiZ2F0ZXdheUNoZWNrVG9BbmFseXplUmVzcG9uc2UgZmlsbHMgcnVudGltZV93YXJuaW5ncyBmcm9tIGJhY2tlbmQgd2FybmluZ3NcIiwgKCkgPT4ge1xuICBjb25zdCByZXNwb25zZSA9IGdhdGV3YXlDaGVja1RvQW5hbHl6ZVJlc3BvbnNlKFxuICAgIHtcbiAgICAgIHJlcXVlc3RJZDogXCJyZXEtMVwiLFxuICAgICAgbGFuZ3VhZ2U6IFwiYm5cIixcbiAgICAgIG5vcm1hbGl6ZWRUZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsXG4gICAgICB3YXJuaW5nczogW1wiY29ycmVjdG9yX21pc3NpbmdcIl0sXG4gICAgfSBhcyBuZXZlcixcbiAgICB7XG4gICAgICB0ZXh0OiBcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsXG4gICAgICBtb2RlOiBcInN0YW5kYXJkXCIsXG4gICAgICBwZXJzb25hbF9kaWN0aW9uYXJ5OiBbXSxcbiAgICAgIHVzZXJfaWQ6IFwidTFcIixcbiAgICB9LFxuICApO1xuXG4gIGFzc2VydC5kZWVwRXF1YWwocmVzcG9uc2UucnVudGltZV93YXJuaW5ncywgW1wiY29ycmVjdG9yX21pc3NpbmdcIl0pO1xuICBhc3NlcnQuZXF1YWwocmVzcG9uc2Uuc2VudGVuY2VfY291bnQsIDEpO1xufSk7XG5cbnRlc3QoXCJnYXRld2F5Q2hlY2tUb0FuYWx5emVSZXNwb25zZSB1c2VzIGVtcHR5IGFycmF5cyB3aGVuIHdhcm5pbmdzIGFuZCBzdWdnZXN0aW9ucyBhcmUgbWlzc2luZ1wiLCAoKSA9PiB7XG4gIGNvbnN0IHJlc3BvbnNlID0gZ2F0ZXdheUNoZWNrVG9BbmFseXplUmVzcG9uc2UoXG4gICAge1xuICAgICAgcmVxdWVzdElkOiBcInJlcS0xXCIsXG4gICAgICBsYW5ndWFnZTogXCJiblwiLFxuICAgICAgbm9ybWFsaXplZFRleHQ6IFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBRFx1MDlCRVx1MDlBNCBcdTA5OTZcdTA5QkVcdTA5ODdcdTA5NjRcIixcbiAgICB9IGFzIG5ldmVyLFxuICAgIHtcbiAgICAgIHRleHQ6IFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBRFx1MDlCRVx1MDlBNCBcdTA5OTZcdTA5QkVcdTA5ODdcdTA5NjRcIixcbiAgICAgIG1vZGU6IFwic3RhbmRhcmRcIixcbiAgICAgIHBlcnNvbmFsX2RpY3Rpb25hcnk6IFtdLFxuICAgICAgdXNlcl9pZDogXCJ1MVwiLFxuICAgIH0sXG4gICk7XG5cbiAgYXNzZXJ0LmRlZXBFcXVhbChyZXNwb25zZS5ydW50aW1lX3dhcm5pbmdzLCBbXSk7XG4gIGFzc2VydC5kZWVwRXF1YWwocmVzcG9uc2Uuc3VnZ2VzdGlvbnMsIFtdKTtcbn0pO1xuXG50ZXN0KFwicmVhZFN0b3JlZEFwaUJhc2VVcmwgaWdub3JlcyBsb2NhbGhvc3Qgb3ZlcnJpZGUgb24gZGVwbG95ZWQgaG9zdFwiLCAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsV2luZG93ID0gZ2xvYmFsVGhpcy53aW5kb3c7XG4gIGNvbnN0IHN0b3JlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oW1xuICAgIFtcInNodWRkaG8tYXBpLWJhc2UtdXJsXCIsIFwiaHR0cDovLzEyNy4wLjAuMTo0MDAwXCJdLFxuICBdKTtcbiAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGdsb2JhbFRoaXMsIFwid2luZG93XCIsIHtcbiAgICB2YWx1ZToge1xuICAgICAgbG9jYXRpb246IHsgaG9zdG5hbWU6IFwic2h1ZGRoby13ZWItZWRpdG9yLnZlcmNlbC5hcHBcIiB9LFxuICAgICAgbG9jYWxTdG9yYWdlOiB7XG4gICAgICAgIGdldEl0ZW06IChrZXk6IHN0cmluZykgPT4gc3RvcmUuZ2V0KGtleSkgPz8gbnVsbCxcbiAgICAgICAgc2V0SXRlbTogKGtleTogc3RyaW5nLCB2YWx1ZTogc3RyaW5nKSA9PiBzdG9yZS5zZXQoa2V5LCB2YWx1ZSksXG4gICAgICAgIHJlbW92ZUl0ZW06IChrZXk6IHN0cmluZykgPT4gc3RvcmUuZGVsZXRlKGtleSksXG4gICAgICB9LFxuICAgIH0sXG4gICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICB9KTtcblxuICB0cnkge1xuICAgIGFzc2VydC5lcXVhbChyZWFkU3RvcmVkQXBpQmFzZVVybCgpLCBudWxsKTtcbiAgICBhc3NlcnQuZXF1YWwoc3RvcmUuaGFzKFwic2h1ZGRoby1hcGktYmFzZS11cmxcIiksIGZhbHNlKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZ2xvYmFsVGhpcywgXCJ3aW5kb3dcIiwge1xuICAgICAgdmFsdWU6IG9yaWdpbmFsV2luZG93LFxuICAgICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICAgIH0pO1xuICB9XG59KTtcblxudGVzdChcImJ1aWxkQ2hlY2tSZXF1ZXN0Qm9keSBpbmNsdWRlTExNIGZsYWdzIHByZXNlcnZlIGRlZXAgcmV2aWV3IG1vZGVcIiwgKCkgPT4ge1xuICBjb25zdCBxdWljayA9IGJ1aWxkQ2hlY2tSZXF1ZXN0Qm9keShcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsIHsgaW5jbHVkZUxMTTogZmFsc2UgfSk7XG4gIGFzc2VydC5lcXVhbChxdWljay5vcHRpb25zLmluY2x1ZGVMTE0sIGZhbHNlKTtcbiAgYXNzZXJ0LmVxdWFsKHF1aWNrLm9wdGlvbnMubGxtTW9kZSwgXCJub25lXCIpO1xuICBhc3NlcnQuZXF1YWwocXVpY2sub3B0aW9ucy5tb2RlLCBcImZhc3RcIik7XG5cbiAgY29uc3QgZGVlcCA9IGJ1aWxkQ2hlY2tSZXF1ZXN0Qm9keShcIlx1MDk4Nlx1MDlBRVx1MDlCRiBcdTA5QURcdTA5QkVcdTA5QTQgXHUwOTk2XHUwOUJFXHUwOTg3XHUwOTY0XCIsIHsgaW5jbHVkZUxMTTogdHJ1ZSB9KTtcbiAgYXNzZXJ0LmVxdWFsKGRlZXAub3B0aW9ucy5pbmNsdWRlTExNLCB0cnVlKTtcbiAgYXNzZXJ0LmVxdWFsKGRlZXAub3B0aW9ucy5hc3luY0xMTSwgZmFsc2UpO1xuICBhc3NlcnQuZXF1YWwoZGVlcC5vcHRpb25zLmxsbU1vZGUsIFwicmV2aWV3X2NhbmRpZGF0ZXNcIik7XG4gIGFzc2VydC5lcXVhbChkZWVwLm9wdGlvbnMubW9kZSwgXCJzbWFydFwiKTtcbn0pO1xuXG50ZXN0KFwiY2hlY2sgcmVxdWVzdHMga2VlcCB3cml0aW5nIHByZWZlcmVuY2VzIHNlcGFyYXRlIGZyb20gZXhlY3V0aW9uIG1vZGVcIiwgKCkgPT4ge1xuICBjb25zdCBib2R5ID0gYnVpbGRDaGVja1JlcXVlc3RCb2R5KFxuICAgIFwiU2h1ZGRob1wiLFxuICAgIHsgaW5jbHVkZUxMTTogZmFsc2UgfSxcbiAgICB7XG4gICAgICB1c2VyX2lkOiBcInByb2ZpbGUtYVwiLFxuICAgICAgcGVyc29uYWxfZGljdGlvbmFyeTogW1wiU2h1ZGRob1wiXSxcbiAgICAgIG1vZGU6IFwiZm9ybWFsXCIsXG4gICAgfSxcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKGJvZHkudXNlcklkLCBcInByb2ZpbGUtYVwiKTtcbiAgYXNzZXJ0LmRlZXBFcXVhbChib2R5LnBlcnNvbmFsRGljdGlvbmFyeSwgW1wiU2h1ZGRob1wiXSk7XG4gIGFzc2VydC5lcXVhbChib2R5LndyaXRpbmdNb2RlLCBcImZvcm1hbFwiKTtcbiAgYXNzZXJ0LmVxdWFsKGJvZHkub3B0aW9ucy5tb2RlLCBcImZhc3RcIik7XG59KTtcblxudGVzdChcInByZWZlcmVuY2UgcmVxdWVzdHMgdXNlIHRoZSBhY3RpdmUgcHJvZmlsZSBmb3IgcmVhZHMgYW5kIHdyaXRlc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBjb25zdCBjYWxsczogQXJyYXk8eyB1cmw6IHN0cmluZzsgYm9keTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfT4gPSBbXTtcbiAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiaHR0cHM6Ly9hcGkuZXhhbXBsZS50ZXN0XCIpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICh1cmwsIGluaXQpID0+IHtcbiAgICBjb25zdCBib2R5ID0gSlNPTi5wYXJzZShTdHJpbmcoaW5pdD8uYm9keSA/PyBcInt9XCIpKTtcbiAgICBjYWxscy5wdXNoKHsgdXJsOiBTdHJpbmcodXJsKSwgYm9keSB9KTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KGJvZHkpLCB7XG4gICAgICBzdGF0dXM6IDIwMCxcbiAgICAgIGhlYWRlcnM6IHsgXCJjb250ZW50LXR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICB9KTtcbiAgfSkgYXMgdHlwZW9mIGZldGNoO1xuICB0cnkge1xuICAgIGNvbnN0IHJlYWQgPSBhd2FpdCBnZXRVc2VyUHJlZmVyZW5jZXMoXCJwcm9maWxlIGFcIik7XG4gICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBzYXZlVXNlclByZWZlcmVuY2VzKFwicHJvZmlsZS1iXCIsIERFRkFVTFRfUFJFRkVSRU5DRVMpO1xuICAgIGFzc2VydC5lcXVhbChyZWFkLnVzZXJfaWQsIFwicHJvZmlsZSBhXCIpO1xuICAgIGFzc2VydC5lcXVhbChzYXZlZC51c2VyX2lkLCBcInByb2ZpbGUtYlwiKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICBjYWxsc1swXT8udXJsLFxuICAgICAgXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3QvYXBpL3ByZWZlcmVuY2VzP3VzZXJfaWQ9cHJvZmlsZSUyMGFcIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIGNhbGxzWzFdPy51cmwsXG4gICAgICBcImh0dHBzOi8vYXBpLmV4YW1wbGUudGVzdC9hcGkvcHJlZmVyZW5jZXM/dXNlcl9pZD1wcm9maWxlLWJcIixcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChjYWxsc1sxXT8uYm9keS51c2VyX2lkLCBcInByb2ZpbGUtYlwiKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBnbG9iYWxUaGlzLmZldGNoID0gb3JpZ2luYWxGZXRjaDtcbiAgICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJcIik7XG4gIH1cbn0pO1xuXG50ZXN0KFwiZmFpbGVkIHByZWZlcmVuY2Ugc2F2ZXMgYXJlIHJlcG9ydGVkIGluc3RlYWQgb2YgYXBwZWFyaW5nIHN1Y2Nlc3NmdWxcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbEZldGNoID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiaHR0cHM6Ly9hcGkuZXhhbXBsZS50ZXN0XCIpO1xuICB0cnkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKCkgPT5cbiAgICAgIG5ldyBSZXNwb25zZShcInVuYXZhaWxhYmxlXCIsIHsgc3RhdHVzOiA1MDMgfSkpIGFzIHR5cGVvZiBmZXRjaDtcbiAgICBhd2FpdCBhc3NlcnQucmVqZWN0cyhcbiAgICAgICgpID0+IHNhdmVVc2VyUHJlZmVyZW5jZXMoXCJwcm9maWxlLWFcIiwgREVGQVVMVF9QUkVGRVJFTkNFUyksXG4gICAgICAvSFRUUCA1MDMvLFxuICAgICk7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAoKSA9PlxuICAgICAgbmV3IFJlc3BvbnNlKFwibm90LWpzb25cIiwgeyBzdGF0dXM6IDIwMCB9KSkgYXMgdHlwZW9mIGZldGNoO1xuICAgIGF3YWl0IGFzc2VydC5yZWplY3RzKFxuICAgICAgKCkgPT4gc2F2ZVVzZXJQcmVmZXJlbmNlcyhcInByb2ZpbGUtYVwiLCBERUZBVUxUX1BSRUZFUkVOQ0VTKSxcbiAgICAgIC9pbnZhbGlkIEpTT04vLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiXCIpO1xuICB9XG59KTtcblxudGVzdChcIkRlZXBTZWVrIGVycm9ycyBpZGVudGlmeSB0aGUgYWN0aXZlIHByb3ZpZGVyIGFuZCBrZWVwIGxvY2FsIGVkaXRpbmcgYXZhaWxhYmxlXCIsICgpID0+IHtcbiAgZm9yIChjb25zdCBzdGF0dXMgb2YgW1wiaW52YWxpZF9qc29uXCIsIFwiaW52YWxpZF9zY2hlbWFcIiwgXCJuZXR3b3JrX2Vycm9yXCJdKSB7XG4gICAgY29uc3QgbWVzc2FnZSA9IGZyaWVuZGx5TGxtV2FybmluZyh7XG4gICAgICBsbG1fcHJvdmlkZXI6IFwiZGVlcHNlZWtcIixcbiAgICAgIGxsbV9zdGF0dXM6IHN0YXR1cyxcbiAgICB9KTtcbiAgICBhc3NlcnQubWF0Y2gobWVzc2FnZSA/PyBcIlwiLCAvRGVlcFNlZWsvKTtcbiAgICBhc3NlcnQuZG9lc05vdE1hdGNoKG1lc3NhZ2UgPz8gXCJcIiwgL0dlbW1hLyk7XG4gICAgYXNzZXJ0Lm1hdGNoKG1lc3NhZ2UgPz8gXCJcIiwgL2xvY2FsIHN1Z2dlc3Rpb25zLyk7XG4gIH1cbn0pO1xuXG50ZXN0KFwiZ2F0ZXdheUNoZWNrVG9BbmFseXplUmVzcG9uc2UgcHJlc2VydmVzIGxsbSBkaWFnbm9zdGljc1wiLCAoKSA9PiB7XG4gIGNvbnN0IHJlc3BvbnNlID0gZ2F0ZXdheUNoZWNrVG9BbmFseXplUmVzcG9uc2UoXG4gICAge1xuICAgICAgbm9ybWFsaXplZFRleHQ6IFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBRFx1MDlCRVx1MDlBNCBcdTA5OTZcdTA5QkVcdTA5ODdcdTA5NjRcIixcbiAgICAgIHdhcm5pbmdzOiBbXCJnZW1tYV90aW1lb3V0XCJdLFxuICAgICAgbGxtX3JlcXVlc3RlZDogdHJ1ZSxcbiAgICAgIGxsbV9hdHRlbXB0ZWQ6IHRydWUsXG4gICAgICBsbG1fdXNlZDogZmFsc2UsXG4gICAgICBsbG1fc3RhdHVzOiBcInRpbWVvdXRcIixcbiAgICAgIGxsbV9wcm92aWRlcjogXCJnZW1tYVwiLFxuICAgICAgbGxtX21vZGVsOiBcImdlbW1hLTQtMjZiLWE0Yi1pdFwiLFxuICAgICAgbGxtX3Jlc3BvbnNlX21vZGU6IFwianNvbl9zY2hlbWFcIixcbiAgICAgIGxvY2FsX3N1Z2dlc3Rpb25fY291bnQ6IDEsXG4gICAgICBhaV9zdWdnZXN0aW9uX2NvdW50OiAwLFxuICAgICAgcmVqZWN0ZWRfYWlfc3VnZ2VzdGlvbl9jb3VudDogMixcbiAgICAgIGxsbTogeyBzdGF0dXM6IFwidGltZW91dFwiLCBlcnJvcjogXCJnZW1tYV90aW1lb3V0XCIgfSxcbiAgICAgIGRpYWdub3N0aWNzOiB7IGxvY2FsOiB7IHN1Z2dlc3Rpb25fY291bnQ6IDEgfSB9LFxuICAgIH0sXG4gICAge1xuICAgICAgdGV4dDogXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFEXHUwOUJFXHUwOUE0IFx1MDk5Nlx1MDlCRVx1MDk4N1x1MDk2NFwiLFxuICAgICAgbW9kZTogXCJzdGFuZGFyZFwiLFxuICAgICAgcGVyc29uYWxfZGljdGlvbmFyeTogW10sXG4gICAgICB1c2VyX2lkOiBcInUxXCIsXG4gICAgfSxcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKHJlc3BvbnNlLmxsbV9zdGF0dXMsIFwidGltZW91dFwiKTtcbiAgYXNzZXJ0LmVxdWFsKHJlc3BvbnNlLmxsbV9wcm92aWRlciwgXCJnZW1tYVwiKTtcbiAgYXNzZXJ0LmVxdWFsKHJlc3BvbnNlLnJlamVjdGVkX2FpX3N1Z2dlc3Rpb25fY291bnQsIDIpO1xuICBhc3NlcnQuZGVlcEVxdWFsKHJlc3BvbnNlLmRpYWdub3N0aWNzPy5sbG0sIHtcbiAgICBzdGF0dXM6IFwidGltZW91dFwiLFxuICAgIGVycm9yOiBcImdlbW1hX3RpbWVvdXRcIixcbiAgfSk7XG59KTtcblxudGVzdChcImZyaWVuZGx5TGxtV2FybmluZyBtYXBzIHByZWNpc2UgcHJvdmlkZXItYXdhcmUgTExNIHN0YXR1c2VzXCIsICgpID0+IHtcbiAgYXNzZXJ0LmVxdWFsKFxuICAgIGZyaWVuZGx5TGxtV2FybmluZyh7IGxsbV9zdGF0dXM6IFwibWlzc2luZ19rZXlcIiwgbGxtX3Byb3ZpZGVyOiBcImdlbW1hXCIgfSksXG4gICAgXCJBSSByZXZpZXcgaXMgbm90IGNvbmZpZ3VyZWQgeWV0LiBZb3UgY2FuIGtlZXAgdXNpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCIsXG4gICk7XG4gIGFzc2VydC5lcXVhbChcbiAgICBmcmllbmRseUxsbVdhcm5pbmcoeyBsbG1fc3RhdHVzOiBcIm1pc3Npbmdfa2V5XCIsIGxsbV9wcm92aWRlcjogXCJkZWVwc2Vla1wiIH0pLFxuICAgIFwiQUkgcmV2aWV3IGlzIG5vdCBjb25maWd1cmVkIHlldC4gWW91IGNhbiBrZWVwIHVzaW5nIGxvY2FsIHN1Z2dlc3Rpb25zLlwiLFxuICApO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgZnJpZW5kbHlMbG1XYXJuaW5nKHsgbGxtX3N0YXR1czogXCJ0aW1lb3V0XCIsIGxsbV9wcm92aWRlcjogXCJnZW1tYVwiIH0pLFxuICAgIFwiQUkgcmV2aWV3IHRpbWVkIG91dDsgc2hvd2luZyBsb2NhbCBzdWdnZXN0aW9ucy5cIixcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKFxuICAgIGZyaWVuZGx5TGxtV2FybmluZyh7XG4gICAgICBsbG1fc3RhdHVzOiBcInVuc3VwcG9ydGVkX3Byb3ZpZGVyXCIsXG4gICAgICBsbG1fcHJvdmlkZXI6IFwiZ2VtbWFcIixcbiAgICAgIGxsbV9tb2RlbDogXCJnZW1tYS00LTI2Yi1hNGItaXRcIixcbiAgICAgIHdhcm5pbmdzOiBbXCJnZW1tYV9tb2RlbF9pZF9zdXNwaWNpb3VzX3VzZV9nZW1tYV9wcm92aWRlclwiXSxcbiAgICB9KSxcbiAgICBcIkFJIHJldmlldyBjb25maWd1cmF0aW9uIG5lZWRzIGF0dGVudGlvbi4gWW91IGNhbiBrZWVwIHVzaW5nIGxvY2FsIHN1Z2dlc3Rpb25zLlwiLFxuICApO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgZnJpZW5kbHlMbG1XYXJuaW5nKHsgbGxtX3N0YXR1czogXCJyYXRlX2xpbWl0ZWRcIiwgbGxtX3Byb3ZpZGVyOiBcImdlbW1hXCIgfSksXG4gICAgXCJBSSBwcm92aWRlciByYXRlIGxpbWl0L3F1b3RhIGhpdDsgc2hvd2luZyBsb2NhbCBzdWdnZXN0aW9ucy5cIixcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKFxuICAgIGZyaWVuZGx5TGxtV2FybmluZyh7XG4gICAgICBsbG1fc3RhdHVzOiBcImNvbXBsZXRlZF9lbXB0eVwiLFxuICAgICAgbGxtX3Byb3ZpZGVyOiBcImdlbW1hXCIsXG4gICAgfSksXG4gICAgXCJBSSByZXZpZXdlZCB0aGUgdGV4dCBidXQgZm91bmQgbm8gZXh0cmEgaGlnaC1jb25maWRlbmNlIHN1Z2dlc3Rpb25zLlwiLFxuICApO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgZnJpZW5kbHlMbG1XYXJuaW5nKHtcbiAgICAgIGxsbV9zdGF0dXM6IFwiY29tcGxldGVkX3JlamVjdGVkXCIsXG4gICAgICBsbG1fcHJvdmlkZXI6IFwiZ2VtbWFcIixcbiAgICAgIHJlamVjdGVkX2FpX3N1Z2dlc3Rpb25fY291bnQ6IDEsXG4gICAgfSksXG4gICAgXCJBSSByZXZpZXdlZCB0aGUgdGV4dCwgYnV0IGl0cyBzdWdnZXN0aW9ucyB3ZXJlIHJlamVjdGVkIGJ5IHZhbGlkYXRpb24uIFNob3dpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCIsXG4gICk7XG4gIGFzc2VydC5lcXVhbChcbiAgICBmcmllbmRseUxsbVdhcm5pbmcoe1xuICAgICAgbGxtX3N0YXR1czogXCJjb21wbGV0ZWRfZW1wdHlcIixcbiAgICAgIGxsbV9wcm92aWRlcjogXCJnZW1tYVwiLFxuICAgICAgcmVqZWN0ZWRfYWlfc3VnZ2VzdGlvbl9jb3VudDogMSxcbiAgICB9KSxcbiAgICBcIkFJIHJldmlld2VkIHRoZSB0ZXh0LCBidXQgaXRzIHN1Z2dlc3Rpb25zIHdlcmUgcmVqZWN0ZWQgYnkgdmFsaWRhdGlvbi4gU2hvd2luZyBsb2NhbCBzdWdnZXN0aW9ucy5cIixcbiAgKTtcbiAgYXNzZXJ0LmVxdWFsKFxuICAgIGZyaWVuZGx5TGxtV2FybmluZyh7IGxsbV9zdGF0dXM6IFwiaW52YWxpZF9qc29uXCIsIGxsbV9wcm92aWRlcjogXCJnZW1tYVwiIH0pLFxuICAgIFwiR2VtbWEgcmV0dXJuZWQgbWFsZm9ybWVkIEpTT04sIHNvIFNodWRkaG8gc2FmZWx5IGlnbm9yZWQgaXQgYW5kIGtlcHQgbG9jYWwgc3VnZ2VzdGlvbnMuXCIsXG4gICk7XG4gIGFzc2VydC5lcXVhbChcbiAgICBmcmllbmRseUxsbVdhcm5pbmcoeyBsbG1fc3RhdHVzOiBcImludmFsaWRfc2NoZW1hXCIsIGxsbV9wcm92aWRlcjogXCJnZW1tYVwiIH0pLFxuICAgIFwiR2VtbWEgcmV0dXJuZWQgYSByZXNwb25zZSBpbiB0aGUgd3JvbmcgZm9ybWF0LCBzbyBTaHVkZGhvIHNhZmVseSBrZXB0IGxvY2FsIHN1Z2dlc3Rpb25zLlwiLFxuICApO1xufSk7XG5cbnRlc3QoXCJmcmllbmRseUxsbVdhcm5pbmcgZXhwbGFpbnMgbG9jYWwtb25seSBza2lwcGVkIExMTSB3aXRob3V0IHRyZWF0aW5nIGl0IGFzIHByb3ZpZGVyIGZhaWx1cmVcIiwgKCkgPT4ge1xuICBhc3NlcnQuZXF1YWwoXG4gICAgZnJpZW5kbHlMbG1XYXJuaW5nKHtcbiAgICAgIGxsbV9yZXF1ZXN0ZWQ6IGZhbHNlLFxuICAgICAgbGxtX3N0YXR1czogXCJza2lwcGVkXCIsXG4gICAgICBsbG1fcHJvdmlkZXI6IFwiZ2VtbWFcIixcbiAgICAgIGxsbTogeyBza2lwX3JlYXNvbjogXCJpbmNsdWRlX2xsbV9mYWxzZVwiIH0sXG4gICAgfSksXG4gICAgXCJBSSByZXZpZXcgd2FzIG5vdCByZXF1ZXN0ZWQuIFNob3dpbmcgbG9jYWwgc3VnZ2VzdGlvbnMuXCIsXG4gICk7XG4gIGFzc2VydC5lcXVhbChcbiAgICBmcmllbmRseUxsbVdhcm5pbmcoe1xuICAgICAgbGxtX3JlcXVlc3RlZDogZmFsc2UsXG4gICAgICBsbG1fc3RhdHVzOiBcInNraXBwZWRcIixcbiAgICAgIGxsbV9wcm92aWRlcjogXCJnZW1tYVwiLFxuICAgIH0pLFxuICAgIFwiQUkgcmV2aWV3IHdhcyBub3QgcmVxdWVzdGVkLiBTaG93aW5nIGxvY2FsIHN1Z2dlc3Rpb25zLlwiLFxuICApO1xufSk7XG5cbnRlc3QoXCJjaGVja0JhY2tlbmRIZWFsdGggdHJlYXRzIEhUVFAgMjAwIHBsdXMgb2sgdHJ1ZSBhcyBjb25uZWN0ZWRcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbEZldGNoID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiaHR0cHM6Ly9hcGkuZXhhbXBsZS50ZXN0XCIpO1xuICBnbG9iYWxUaGlzLmZldGNoID0gKGFzeW5jICgpID0+XG4gICAgbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgb2s6IHRydWUsIHN0YXR1czogXCJva1wiIH0pLCB7XG4gICAgICBzdGF0dXM6IDIwMCxcbiAgICAgIGhlYWRlcnM6IHsgXCJjb250ZW50LXR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICB9KSkgYXMgdHlwZW9mIGZldGNoO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgaGVhbHRoID0gYXdhaXQgY2hlY2tCYWNrZW5kSGVhbHRoKCk7XG4gICAgYXNzZXJ0LmVxdWFsKGhlYWx0aC5vaywgdHJ1ZSk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiXCIpO1xuICB9XG59KTtcblxudGVzdChcImNoZWNrQmFja2VuZEhlYWx0aCByZWplY3RzIEhUVFAgMjAwIHdpdGhvdXQgb2sgdHJ1ZVwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRmV0Y2ggPSBnbG9iYWxUaGlzLmZldGNoO1xuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3RcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKCkgPT5cbiAgICBuZXcgUmVzcG9uc2UoSlNPTi5zdHJpbmdpZnkoeyBvazogZmFsc2UsIHN0YXR1czogXCJkZWdyYWRlZFwiIH0pLCB7XG4gICAgICBzdGF0dXM6IDIwMCxcbiAgICAgIGhlYWRlcnM6IHsgXCJjb250ZW50LXR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICB9KSkgYXMgdHlwZW9mIGZldGNoO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgaGVhbHRoID0gYXdhaXQgY2hlY2tCYWNrZW5kSGVhbHRoKCk7XG4gICAgYXNzZXJ0LmVxdWFsKGhlYWx0aC5vaywgZmFsc2UpO1xuICAgIGFzc2VydC5tYXRjaChoZWFsdGgubWVzc2FnZSA/PyBcIlwiLCAvb2s6dHJ1ZS8pO1xuICB9IGZpbmFsbHkge1xuICAgIGdsb2JhbFRoaXMuZmV0Y2ggPSBvcmlnaW5hbEZldGNoO1xuICAgIHNldEFwaUJhc2VVcmxPdmVycmlkZShcIlwiKTtcbiAgfVxufSk7XG5cbnRlc3QoXCJHRVQgL2hlYWx0aCByZXF1ZXN0IGRvZXMgbm90IHNlbmQgQ29udGVudC1UeXBlXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgeyBnZXRIZWFsdGggfSA9IGF3YWl0IGltcG9ydChcIi4vYXBpXCIpO1xuICBjb25zdCBvcmlnaW5hbEZldGNoID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbkhlYWRlcnM6IEhlYWRlcnNbXSA9IFtdO1xuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3RcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKF91cmwsIGluaXQpID0+IHtcbiAgICBzZWVuSGVhZGVycy5wdXNoKG5ldyBIZWFkZXJzKGluaXQ/LmhlYWRlcnMpKTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgb2s6IHRydWUgfSksIHtcbiAgICAgIHN0YXR1czogMjAwLFxuICAgICAgaGVhZGVyczogeyBcImNvbnRlbnQtdHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgIH0pO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgYXdhaXQgZ2V0SGVhbHRoKCk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiXCIpO1xuICB9XG4gIGFzc2VydC5lcXVhbChzZWVuSGVhZGVyc1swXS5oYXMoXCJDb250ZW50LVR5cGVcIiksIGZhbHNlKTtcbiAgYXNzZXJ0LmVxdWFsKHNlZW5IZWFkZXJzWzBdLmdldChcIkFjY2VwdFwiKSwgXCJhcHBsaWNhdGlvbi9qc29uXCIpO1xufSk7XG5cbnRlc3QoXCJQT1NUIC9hcGkvY2hlY2sgc2VuZHMgSlNPTiBDb250ZW50LVR5cGVcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBvcmlnaW5hbEZldGNoID0gZ2xvYmFsVGhpcy5mZXRjaDtcbiAgY29uc3Qgc2VlbkhlYWRlcnM6IEhlYWRlcnNbXSA9IFtdO1xuICBzZXRBcGlCYXNlVXJsT3ZlcnJpZGUoXCJodHRwczovL2FwaS5leGFtcGxlLnRlc3RcIik7XG4gIGdsb2JhbFRoaXMuZmV0Y2ggPSAoYXN5bmMgKF91cmwsIGluaXQpID0+IHtcbiAgICBzZWVuSGVhZGVycy5wdXNoKG5ldyBIZWFkZXJzKGluaXQ/LmhlYWRlcnMpKTtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxuICAgICAgSlNPTi5zdHJpbmdpZnkoeyBzdWdnZXN0aW9uczogW10sIGxvY2FsX3N1Z2dlc3Rpb25fY291bnQ6IDAgfSksXG4gICAgICB7IHN0YXR1czogMjAwLCBoZWFkZXJzOiB7IFwiY29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0gfSxcbiAgICApO1xuICB9KSBhcyB0eXBlb2YgZmV0Y2g7XG4gIHRyeSB7XG4gICAgYXdhaXQgYW5hbHl6ZVRleHQoe1xuICAgICAgdGV4dDogXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFEXHUwOUJFXHUwOUE0IFx1MDk5Nlx1MDlCRVx1MDk4N1x1MDk2NFwiLFxuICAgICAgbW9kZTogXCJzdGFuZGFyZFwiLFxuICAgICAgcGVyc29uYWxfZGljdGlvbmFyeTogW10sXG4gICAgICB1c2VyX2lkOiBcInUxXCIsXG4gICAgfSk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiXCIpO1xuICB9XG4gIGFzc2VydC5lcXVhbChzZWVuSGVhZGVyc1swXS5nZXQoXCJDb250ZW50LVR5cGVcIiksIFwiYXBwbGljYXRpb24vanNvblwiKTtcbiAgYXNzZXJ0LmVxdWFsKHNlZW5IZWFkZXJzWzBdLmdldChcIkFjY2VwdFwiKSwgXCJhcHBsaWNhdGlvbi9qc29uXCIpO1xufSk7XG5cbnRlc3QoXCJhbmFseXplVGV4dCByZW5kZXJzIGZpdmUgbG9jYWwgc3VnZ2VzdGlvbnMgZnJvbSBIVFRQIDIwMCAvYXBpL2NoZWNrIHJlc3BvbnNlXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3Qgb3JpZ2luYWxGZXRjaCA9IGdsb2JhbFRoaXMuZmV0Y2g7XG4gIHNldEFwaUJhc2VVcmxPdmVycmlkZShcImh0dHBzOi8vYXBpLmV4YW1wbGUudGVzdFwiKTtcbiAgY29uc3Qgc2FtcGxlID0gXCJcdTA5ODZcdTA5QUVcdTA5QkYgXHUwOUFDXHUwOUJFXHUwOTgyXHUwOUIyXHUwOUJFIFx1MDlCMlx1MDlCRlx1MDk5Nlx1MDlCRiAgXHUwOTY0XHUwOTY0IFx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgXHUwOUFEXHUwOUJFXHUwOUI3XHUwOUJFIFx1MDk5Nlx1MDlDMVx1MDlBQyBcdTA5QjhcdTA5QzFcdTA5QThcdTA5Q0RcdTA5QTZcdTA5QjAgISFcIjtcbiAgZ2xvYmFsVGhpcy5mZXRjaCA9IChhc3luYyAoKSA9PlxuICAgIG5ldyBSZXNwb25zZShcbiAgICAgIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgcmVxdWVzdElkOiBcInJlcS1sb2NhbC1maXZlXCIsXG4gICAgICAgIGxhbmd1YWdlOiBcImJuXCIsXG4gICAgICAgIG5vcm1hbGl6ZWRUZXh0OiBzYW1wbGUsXG4gICAgICAgIGNvcnJlY3RlZFRleHQ6IFwiXHUwOTg2XHUwOUFFXHUwOUJGIFx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5QjJcdTA5QkZcdTA5OTZcdTA5QkZcdTA5NjQgXHUwOUFDXHUwOUJFXHUwOTgyXHUwOUIyXHUwOUJFIFx1MDlBRFx1MDlCRVx1MDlCN1x1MDlCRSBcdTA5OTZcdTA5QzFcdTA5QUMgXHUwOUI4XHUwOUMxXHUwOUE4XHUwOUNEXHUwOUE2XHUwOUIwIVwiLFxuICAgICAgICBsb2NhbF9zdWdnZXN0aW9uX2NvdW50OiA1LFxuICAgICAgICBhaV9zdWdnZXN0aW9uX2NvdW50OiAwLFxuICAgICAgICBsbG1fcmVxdWVzdGVkOiBmYWxzZSxcbiAgICAgICAgbGxtX2F0dGVtcHRlZDogZmFsc2UsXG4gICAgICAgIGxsbV9zdGF0dXM6IFwic2tpcHBlZFwiLFxuICAgICAgICBzdWdnZXN0aW9uczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiBcInMxXCIsXG4gICAgICAgICAgICBydWxlX2lkOiBcInNwYWNpbmctYmVmb3JlLWRhcmlcIixcbiAgICAgICAgICAgIGNhdGVnb3J5OiBcInB1bmN0dWF0aW9uXCIsXG4gICAgICAgICAgICBzcGFuX3N0YXJ0OiAxMyxcbiAgICAgICAgICAgIHNwYW5fZW5kOiAxNixcbiAgICAgICAgICAgIG9yaWdpbmFsX3RleHQ6IFwiICBcdTA5NjRcIixcbiAgICAgICAgICAgIHJlcGxhY2VtZW50X29wdGlvbnM6IFtcIlx1MDk2NFwiXSxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uX2JuOiBcIlJlbW92ZSB0aGUgZXh0cmEgc3BhY2UgYmVmb3JlIGBcdTA5NjRgXCIsXG4gICAgICAgICAgICBzb3VyY2U6IFwicnVsZVwiLFxuICAgICAgICAgICAgc2V2ZXJpdHk6IFwibG93XCIsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogXCJzMlwiLFxuICAgICAgICAgICAgcnVsZV9pZDogXCJkb3VibGUtZGFyaVwiLFxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwicHVuY3R1YXRpb25cIixcbiAgICAgICAgICAgIHNwYW5fc3RhcnQ6IDE1LFxuICAgICAgICAgICAgc3Bhbl9lbmQ6IDE3LFxuICAgICAgICAgICAgb3JpZ2luYWxfdGV4dDogXCJcdTA5NjRcdTA5NjRcIixcbiAgICAgICAgICAgIHJlcGxhY2VtZW50X29wdGlvbnM6IFtcIlx1MDk2NFwiXSxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uX2JuOiBcIlJlcGxhY2UgYFx1MDk2NFx1MDk2NGAgd2l0aCBgXHUwOTY0YFwiLFxuICAgICAgICAgICAgc291cmNlOiBcInJ1bGVcIixcbiAgICAgICAgICAgIHNldmVyaXR5OiBcImxvd1wiLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgaWQ6IFwiczNcIixcbiAgICAgICAgICAgIHJ1bGVfaWQ6IFwicmVwZWF0ZWQtd29yZFwiLFxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwiZ3JhbW1hclwiLFxuICAgICAgICAgICAgc3Bhbl9zdGFydDogMTgsXG4gICAgICAgICAgICBzcGFuX2VuZDogMjksXG4gICAgICAgICAgICBvcmlnaW5hbF90ZXh0OiBcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkVcIixcbiAgICAgICAgICAgIHJlcGxhY2VtZW50X29wdGlvbnM6IFtcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRVwiXSxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uX2JuOiBcIlJlcGxhY2UgcmVwZWF0ZWQgYFx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkVgIHdpdGggYFx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRWBcIixcbiAgICAgICAgICAgIHNvdXJjZTogXCJydWxlXCIsXG4gICAgICAgICAgICBzZXZlcml0eTogXCJtZWRpdW1cIixcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGlkOiBcInM0XCIsXG4gICAgICAgICAgICBydWxlX2lkOiBcInNwYWNlLWJlZm9yZS1iYW5nXCIsXG4gICAgICAgICAgICBjYXRlZ29yeTogXCJwdW5jdHVhdGlvblwiLFxuICAgICAgICAgICAgc3Bhbl9zdGFydDogNDcsXG4gICAgICAgICAgICBzcGFuX2VuZDogNDksXG4gICAgICAgICAgICBvcmlnaW5hbF90ZXh0OiBcIiAhXCIsXG4gICAgICAgICAgICByZXBsYWNlbWVudF9vcHRpb25zOiBbXCIhXCJdLFxuICAgICAgICAgICAgZXhwbGFuYXRpb25fYm46IFwiUmVtb3ZlIHRoZSBzcGFjZSBiZWZvcmUgYCFgXCIsXG4gICAgICAgICAgICBzb3VyY2U6IFwicnVsZVwiLFxuICAgICAgICAgICAgc2V2ZXJpdHk6IFwibG93XCIsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBpZDogXCJzNVwiLFxuICAgICAgICAgICAgcnVsZV9pZDogXCJkb3VibGUtYmFuZ1wiLFxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwicHVuY3R1YXRpb25cIixcbiAgICAgICAgICAgIHNwYW5fc3RhcnQ6IDQ4LFxuICAgICAgICAgICAgc3Bhbl9lbmQ6IDUwLFxuICAgICAgICAgICAgb3JpZ2luYWxfdGV4dDogXCIhIVwiLFxuICAgICAgICAgICAgcmVwbGFjZW1lbnRfb3B0aW9uczogW1wiIVwiXSxcbiAgICAgICAgICAgIGV4cGxhbmF0aW9uX2JuOiBcIlJlcGxhY2UgYCEhYCB3aXRoIGAhYFwiLFxuICAgICAgICAgICAgc291cmNlOiBcInJ1bGVcIixcbiAgICAgICAgICAgIHNldmVyaXR5OiBcImxvd1wiLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICAgIHdhcm5pbmdzOiBbXSxcbiAgICAgICAgZGlhZ25vc3RpY3M6IHsgaHR0cF9zdGF0dXM6IDIwMCB9LFxuICAgICAgfSksXG4gICAgICB7IHN0YXR1czogMjAwLCBoZWFkZXJzOiB7IFwiY29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiIH0gfSxcbiAgICApKSBhcyB0eXBlb2YgZmV0Y2g7XG5cbiAgdHJ5IHtcbiAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBhbmFseXplVGV4dChcbiAgICAgIHtcbiAgICAgICAgdGV4dDogc2FtcGxlLFxuICAgICAgICBtb2RlOiBcInN0YW5kYXJkXCIsXG4gICAgICAgIHBlcnNvbmFsX2RpY3Rpb25hcnk6IFtdLFxuICAgICAgICB1c2VyX2lkOiBcInUxXCIsXG4gICAgICB9LFxuICAgICAgeyBpbmNsdWRlTExNOiBmYWxzZSwgYXN5bmNMTE06IGZhbHNlLCBsbG1Nb2RlOiBcIm5vbmVcIiwgbW9kZTogXCJmYXN0XCIgfSxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChyZXN1bHQuc3VnZ2VzdGlvbnMubGVuZ3RoLCA1KTtcbiAgICBhc3NlcnQubWF0Y2goXG4gICAgICByZXN1bHQuc3VnZ2VzdGlvbnMubWFwKChzKSA9PiBzLmV4cGxhbmF0aW9uX2JuKS5qb2luKFwiXFxuXCIpLFxuICAgICAgL1x1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSBcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUvLFxuICAgICk7XG4gIH0gZmluYWxseSB7XG4gICAgZ2xvYmFsVGhpcy5mZXRjaCA9IG9yaWdpbmFsRmV0Y2g7XG4gICAgc2V0QXBpQmFzZVVybE92ZXJyaWRlKFwiXCIpO1xuICB9XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7O0FBZ0JBLGVBQXNCLGlCQUNwQixLQUNBLFVBQXVCLENBQUMsR0FDeEIsWUFBWSw0QkFDTztBQUNuQixTQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxPQUFPLGFBQWE7QUFHbEIsWUFBTSxTQUFTLE1BQU0sRUFBRSxZQUFZO0FBQ25DLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUNGO0FBR0EsZUFBc0IsMkJBQ3BCLEtBQ0EsU0FDQSxXQUNBLFNBQ1k7QUFDWixRQUFNLG9CQUFvQixJQUFJLGdCQUFnQjtBQUM5QyxRQUFNLFlBQVksV0FBVztBQUFBLElBQzNCLE1BQU0sa0JBQWtCLE1BQU07QUFBQSxJQUM5QjtBQUFBLEVBQ0Y7QUFDQSxRQUFNLGlCQUFpQixRQUFRO0FBRS9CLE1BQUksZ0JBQWdCLFNBQVM7QUFDM0IsZUFBVyxhQUFhLFNBQVM7QUFDakMsVUFBTSxJQUFJLGFBQWEsOEJBQThCLFlBQVk7QUFBQSxFQUNuRTtBQUVBLFFBQU0sb0JBQW9CLE1BQU0sa0JBQWtCLE1BQU07QUFDeEQsa0JBQWdCLGlCQUFpQixTQUFTLG1CQUFtQixFQUFFLE1BQU0sS0FBSyxDQUFDO0FBRTNFLE1BQUk7QUFDRixVQUFNLFdBQVcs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
