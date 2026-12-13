---
trigger: model_decision
description: "Apply when editing LLM providers, DeepSeek/Gemma adapters, review schemas, timeouts, capacity leases, or AI diagnostics."
---

# LLM Integration Rules

- **Explicit provider contract**:
  - Default runtime is DeepSeek: `SHUDDHO_LLM_PROVIDER=deepseek`, `DEEPSEEK_MODEL` (default `deepseek-flash`), backend-only `DEEPSEEK_API_KEY`, `json_object` response mode.
  - Preserve the explicit `gemma` adapter (`SHUDDHO_LLM_PROVIDER=gemma`, `GOOGLE_API_KEY`, `GEMMA_MODEL=gemma-4-26b-a4b-it`, `SHUDDHO_GEMMA_RESPONSE_MODE=function_call`) for existing deployments and rollback.
  - Unimplemented or misconfigured providers/models **fail closed** (`unsupported_provider` / `missing_key`). **Never silently switch LLM providers.**
- **No tool execution in writing review**: Writing review (`llm_deepseek.py`, `llm_gemma.py`) generates structured JSON/function-call review suggestions only; never execute arbitrary model-proposed tools from writing endpoints.
- **Bounded calls & deadlines**: Enforce whole-response async deadlines (`SHUDDHO_DEEPSEEK_TIMEOUT_SECONDS`, `SHUDDHO_GEMMA_TIMEOUT_SECONDS`, `SHUDDHO_LLM_INTERACTIVE_TIMEOUT_SECONDS`, `SHUDDHO_LLM_TOTAL_TIMEOUT_SECONDS`), response byte limits (`MAX_RESPONSE_BYTES`), text char caps (`SHUDDHO_MAX_AI_TEXT_CHARS`) with explicit truncation reporting, and provider capacity leases in Coworker workloads (`provider_capacity.py`).
- **Diagnostics & error transparency**: Populate `LlmProviderResult` (`status`, `warnings`, `provider`, `model`, `response_mode`, `called`, `configured`, `parsed`, counts, timings, `diagnostics`). Never echo API keys or raw provider error bodies that may leak user text.
- **Multilingual review scope**: Preserve Bangla-specific quality alongside multilingual and mixed-language support; validate all AI outputs against `ai_review_schema.py` and exact spans before surfacing suggestions.
