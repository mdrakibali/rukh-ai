# 08 — NLP, ML & LLM Integration Audit

**Scope:** `services/{normalizer,rules,spell,analysis,suggestion_manager}/`, `ml/`, `data/`, `shared/`, `packages/nlp/`, and `services/api/shuddho_api/{llm_provider,llm_deepseek,llm_gemma,ai_review_schema,suggestion_merge}.py`.

**Verified positive controls:**
- `LexiconRepository` (`services/spell/shuddho_spell/repository.py`) loads `data/runtime/lexicon/runtime_words.csv` (95,712 entries + `runtime_metadata.json` checksum) with deterministic fallback to `services/spell/data/seed_lexicon.txt` (92 lines).
- `ml/` (`torch`, `sentencepiece`) is strictly lazy-loaded (`corrector_service.py`, `ml/detector/runtime.py`); missing checkpoints emit degraded health warnings without crashing startup.
- `llm_provider.py` defaults to `deepseek` (`deepseek-flash`), preserves explicit `gemma` (`function_call`) rollback, and fails closed on unsupported providers/models.

---

## Material Findings

### `NLP-01`: Missing Unicode NFC Normalization & Zero-Width Span Edge Cases in `BanglaNormalizer`
- **Location:** `services/normalizer/shuddho_normalizer/normalizer.py:48-73` (`BanglaNormalizer.normalize`, `NormalizedText.to_original_span`)
- **Problem:**
  1. `BanglaNormalizer.normalize` does not fold decomposed Bangla Unicode sequences (e.g., nukta `ড`+`়` or split vowels `ে`+`া`) to NFC while updating `index_map`, causing false-positive spelling errors against NFC lexicons.
  2. In `to_original_span(start, end)`, when `start == end > 0` (zero-width insertion) and an invisible character/space was removed before `start`, `mapped_end = index_map[end - 1] + 1` can be `< mapped_start = index_map[start]` (inverted span). Additionally, for all-whitespace non-empty input, `_trim_edges` returns `("", [])`, and `to_original_span(0, 0)` hits `start >= len(index_map)` (line 51) returning `(len(original_text), len(original_text))` instead of `(0, 0)`. *(Note: `code-reviewer` confirmed leading/trailing whitespace `index_map` is already handled correctly by `_trim_edges` at lines 71–72.)*
- **Severity & confidence:** High | High
- **Affected deps:** `services/spell/`, `services/suggestion_manager/`, `services/analysis/pipeline.py`
- **Recommended action:** Add an index-preserving NFC folding pass in `BanglaNormalizer` and explicit guards for `start == end` / empty `index_map` in `to_original_span`.
- **Expected benefit:** Prevents decomposed-Unicode spell misses and inverted insertion spans.
- **Regression risk:** Medium (offset mapping affects all downstream span projections).
- **Required verification:** `tests/test_normalizer.py`, `tests/test_spell_engine.py`, `tests/test_suggestion_validation.py`.
- **Target phase:** Phase 07

### `NLP-02`: Local `validate_suggestion` Rejects Empty-String (`""`) Deletions
- **Location:** `services/analysis/shuddho_analysis/suggestion_validation.py:136-138` (`validate_suggestion`)
- **Problem:** `if not primary_replacement: return "empty_primary_replacement"` unconditionally rejects `""` replacements from local deterministic rules or `CorrectorService`, unlike `suggestion_merge.py:26-28,154-159` for LLM suggestions. (Confirmed by `code-reviewer`.)
- **Severity & confidence:** Medium | High
- **Affected deps:** `services/analysis/shuddho_analysis/{pipeline.py,conflict_resolution.py}`
- **Recommended action:** Permit `primary_replacement == ""` for explicit deletion categories (`SPACING`, `PUNCTUATION`, `repeated_word`, `corrector_seq2seq`) when `original_text` is non-empty, with deletion-safe boundary checks.
- **Expected benefit:** Parity between local and LLM deletion suggestions.
- **Regression risk:** Low–Medium.
- **Required verification:** `tests/test_suggestion_validation.py`, `tests/test_analysis_pipeline.py`.
- **Target phase:** Phase 07

### `NLP-03`: Redundant Candidate Pool Scan & Alphabetical `frequency_rank` Bias in `SpellEngine`
- **Location:** `services/spell/shuddho_spell/engine.py:356-378, 429-436`
- **Problem:** `_iter_candidate_pool` scans `COMMON_BANGLA_CONFUSIONS` initial buckets even though `is_safe_generic_candidate` rejects any candidate where `token[:1] != candidate[:1]`. Also, `frequency_rank` uses row order of alphabetically sorted `runtime_words.csv`, giving a bonus only to the first ~187 `অ`-initial words.
- **Severity & confidence:** Low | High
- **Affected deps:** `services/spell/shuddho_spell/engine.py`, `data/runtime/lexicon/runtime_words.csv`
- **Recommended action:** Align `_iter_candidate_pool` and `is_safe_generic_candidate` and replace alphabetical rank bonus with actual corpus frequency metadata when available.
- **Expected benefit:** Faster candidate lookup and unbiased scoring.
- **Regression risk:** Low.
- **Required verification:** `tests/test_spell_engine.py` + `shared/fixtures/evaluation_cases.jsonl`.
- **Target phase:** Phase 07

### `NLP-04`: Multi-Space Span Truncation Bug in TS Fallback `LocalRuleProvider`
- **Location:** `packages/nlp/src/providers/local-rule-provider.ts:26-28`
- **Problem:** `bn.grammar.duplicate_word` computes `end` as `start + match[2].length * 2 + 1`, assuming `\s+` is 1 character. Multiple spaces truncate the span, leaving trailing characters on apply.
- **Severity & confidence:** Medium | High
- **Affected deps:** `packages/nlp/`, legacy `apps/api` fallback
- **Recommended action:** Use `(match.index ?? 0) + match[0].length`.
- **Expected benefit:** Exact span replacement for multi-space duplicate words.
- **Regression risk:** Low.
- **Required verification:** `packages/nlp/test/local-rule-provider.test.mjs`.
- **Target phase:** Phase 04 / Phase 07

### `NLP-05`: Gemma Rollback Silently Drops Malformed Suggestions & Skips `requestId` / Empty-Text Checks
- **Location:** `services/api/shuddho_api/ai_review_schema.py:216-219` (`normalize_review_payload`), `services/api/shuddho_api/llm_gemma.py:257-335` (`run_gemma_check` — validation at `:328`)
- **Problem:** `normalize_review_payload` catches `Exception` per suggestion and `continue`s silently, so if Gemma returns only malformed items, `run_gemma_check` returns `completed_empty` (and omits `ai_rejected_suggestion_count`) instead of `invalid_schema`. `run_gemma_check` also skips `review.requestId == rid` verification and an early `if not text.strip():` guard. *(Nuance from `code-reviewer`: `validate_ai_review_payload` is at `llm_gemma.py:328`, not `:257-268`.)*
- **Severity & confidence:** High | High
- **Affected deps:** `services/api/shuddho_api/{llm_gemma.py,ai_review_schema.py,app.py}`
- **Recommended action:** Surface malformed items via `invalid_schema` / rejection diagnostics, verify `requestId`, and add the empty-text guard in `run_gemma_check`.
- **Expected benefit:** Full diagnostic parity between Gemma rollback and DeepSeek.
- **Regression risk:** Low–Medium.
- **Required verification:** `tests/test_llm_gemma.py`, `tests/test_llm_provider.py`, `tests/test_deepseek_provider.py`.
- **Target phase:** Phase 07

### `NLP-06`: Oversized NLP/ML/LLM Modules (>250 Lines)
- **Location:** `detector.py` (803L), `candidate_generator.py` (684L), `ml/corrector/infer.py` (547L), `ml/corrector/train.py` (538L), `ml/ranking/pipeline.py` (508L), `spell/engine.py` (471L), `pipeline.py` (452L), `corrector_service.py` (417L), `conflict_resolution.py` (409L), `lexicon_import.py` (366L), `suggestion_merge.py` (350L), `llm_gemma.py` (335L), `suggestion_validation.py` (333L)
- **Problem:** Exceed 250-line target by mixing runtime loaders, heuristics, and scoring helpers.
- **Severity & confidence:** Low | High
- **Recommended action:** Decompose along cohesive seams in Phase 07 (starting with `detector.py` and `candidate_generator.py`).
- **Expected benefit:** Cleaner testability and maintainability.
- **Regression risk:** Low.
- **Required verification:** Full NLP/ML/LLM `pytest` suite (`-rs`).
- **Target phase:** Phase 07
