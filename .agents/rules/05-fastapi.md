---
trigger: glob
globs: "**/services/api/**/*.py, **/services/coworker/api.py, **/services/coworker/routes/*.py, **/services/coworker/http_*.py"
description: "FastAPI route, validation, CORS, error-handling, and HTTP lifetime rules."
---

# FastAPI & API Handler Rules

- **Thin HTTP boundaries**: Writing route adapters in `services/api/rukh_api/app.py` and handlers in `services/coworker/routes/` must validate requests, resolve principal/owner identity, delegate to service/repository modules, and map typed domain errors to HTTP responses. Do not embed complex business workflows directly in route handlers.
- **Writing `/api/check` contract**: Preserve `options.includeLLM` (`true`, `false`, or omitted with `SHUDDHO_CHECK_STRATEGY=ai_first`), `documentId`, `revision`, `userId`, `personalDictionary`, `writingMode`, and all diagnostics fields (`suggestions`, `correctedText`, `documentAssessment`, `warnings`, `llm_requested`, `llm_attempted`, `llm_used`, `llm_status`, `llm_provider`, `llm_model`, `llm_response_mode`, `local_suggestion_count`, `ai_suggestion_count`, `diagnostics`).
- **Never mask AI failures**: Never return `200 OK` with zero explanation when AI review failed, timed out, returned invalid JSON/schema, or was truncated. Preserve valid local suggestions alongside AI error diagnostics.
- **Health endpoints**: `/health` is liveness-only; `/health/deep` and `/api/llm/debug` inspect stored/local config only and must never call external LLM providers.
- **Coworker router isolation**: `services/coworker/api.py` (`/api/v1`) requires `require_principal` JWT verification on user endpoints. Never trust `user_id` headers or query params for Coworker ownership. Keep long-running agent/export work off the HTTP request lifetime (dispatch to Temporal/workers).
- **CORS**: Allow only explicit configured origins (`SHUDDHO_ALLOWED_ORIGINS`), localhost dev origins, or project-scoped preview regex when opted in; never allow wildcard `https://*.vercel.app`.
- **Legacy `apps/api-gateway`**: Maintain existing contract compatibility if touched, without introducing new state or secrets into the Node gateway.
