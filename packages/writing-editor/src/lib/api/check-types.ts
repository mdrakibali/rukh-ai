export type GatewaySuggestion = {
  id?: string;
  ruleId?: string;
  rule_id?: string;
  type?: string;
  category?: string;
  subtype?: string;
  span?: {
    startIndex?: number;
    endIndex?: number;
    codePointStartIndex?: number;
    codePointEndIndex?: number;
  };
  span_start?: number;
  span_end?: number;
  originalText?: string;
  original_text?: string;
  suggestedText?: string;
  suggested_text?: string;
  replacementOptions?: string[];
  replacement_options?: string[];
  confidence?: number;
  explanationBn?: string;
  explanation_bn?: string;
  explanationEn?: string;
  explanation_en?: string;
  source?: string;
  provider?: string;
  metadata?: Record<string, unknown>;
  severity?: string;
  suppressionKey?: string;
  suppression_key?: string;
};

export type GatewayCheckResponse = {
  normalizedText?: string;
  normalized_text?: string;
  correctedText?: string;
  corrected_text?: string;
  documentAssessment?: Record<string, unknown>;
  suggestions?: GatewaySuggestion[];
  warnings?: string[];
  llm_requested?: boolean;
  llm_attempted?: boolean;
  llm_used?: boolean;
  llm_provider?: string;
  llm_model?: string;
  llm_status?: string;
  llm_response_mode?: string;
  ai_raw_suggestion_count?: number;
  ai_valid_suggestion_count?: number;
  ai_rejected_suggestion_count?: number;
  rejected_ai_suggestion_count?: number;
  ai_empty_reason?: string | null;
  provider_attempts?: Record<string, unknown>[];
  usage?: Record<string, unknown>;
  llm?: Record<string, unknown> | null;
  timings?: Record<string, number | boolean | string>;
  diagnostics?: Record<string, unknown>;
  local_suggestion_count?: number;
  ai_suggestion_count?: number;
};

export type AnalyzeGatewayOptions = {
  includeLLM?: boolean;
  asyncLLM?: boolean;
  llmMode?: string;
  mode?: string;
  signal?: AbortSignal;
};
export type AiCheckApiResponse = {
  suggestions?: GatewaySuggestion[];
  warnings?: string[];
  provider?: string;
  model?: string;
  called?: boolean;
  llm_enabled?: boolean;
  llm_status?: string;
};
export type AnalyzeOptions = Pick<
  AnalyzeGatewayOptions,
  "includeLLM" | "asyncLLM" | "llmMode" | "mode"
>;

export type LlmReviewJobResponse = GatewayCheckResponse & {
  job_id?: string;
  status?: string;
  llm_status?: string;
  provider?: string;
  model?: string;
};
