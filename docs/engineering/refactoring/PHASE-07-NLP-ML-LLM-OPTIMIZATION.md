# Phase 07 — NLP, ML & LLM Optimization

**Status:** `REPOSITORY-VERIFIED` (lightweight profile; optional PyTorch/ML training & live LLM provider evaluation remain blocked/unverified without `.[ml]` and live keys)  
**Date:** 2026-12-13  
**Git Baseline:** Local `main` at `7b89541` (`origin/main`), preserving pre-existing working-tree edits (`docs/engineering/*`, `packages/writing-editor/src/lib/api.test.ts`, `PHASE-06-FRONTEND-REFACTORING.md`). No commits, pushes, resets, or deployments were executed.

---

## 1. End-to-End AI Pipeline & Module Ownership

User input flows through `/api/check` (`services/api/shuddho_api/app.py` -> `check_service.py` -> `local_writing.py`) and `AnalysisPipeline` (`services/analysis/shuddho_analysis/pipeline.py`):

1. **Text Normalization:** `BanglaNormalizer.normalize` (`services/normalizer/shuddho_normalizer/normalizer.py`) normalizes newlines, strips invisible characters (`\u200B`, `\u2060`, `\uFEFF`), preserves ZWJ/ZWNJ, folds canonical NFC & split vowels (`ে+া` -> `ো`, `ে+ৗ` -> `ৌ`) while respecting composition exclusions (`\u09DC`, `\u09DD`, `\u09DF`), normalizes punctuation, collapses spaces, and maps spans back via `NormalizedText.to_original_span`.
2. **Tokenization & Sentence Segmentation:** Pure sentence/anchor utilities now live in `shared/utils/spans.py` (re-exported by `services/analysis/shuddho_analysis/span_resolution.py`). `AnalysisPipeline` computes `split_sentences(text)` once and passes `sentences=sentence_spans` to `enrich_suggestions_with_text_context`.
3. **Deterministic Spelling & Grammar:** `RuleEngine.analyze(text)` (`services/rules/`) runs on original text; `SpellEngine.analyze(normalized.text)` (`services/spell/shuddho_spell/engine.py` + `scoring.py`) runs on normalized text backed by `data/runtime/lexicon/runtime_words.csv` (95,712 entries) with `seed_lexicon.txt` fallback. TS fallback `LocalRuleProvider` (`packages/nlp/src/providers/local-rule-provider.ts`) serves the retained Node gateway and Chrome Extension.
4. **Optional ML Detection & Correction:** `DetectorService` (`detector.py` + `detector_backends.py`) and `CorrectorService` (`corrector_service.py`) lazy-load PyTorch/SentencePiece/Transformers runtimes only when `torch` and valid checkpoints exist, degrading cleanly otherwise.
5. **Candidate Generation & Ranking:** `CandidateGenerator` (`candidate_generator.py`) + `SuggestionManager` (`services/suggestion_manager/`) + `SuggestionRankingPipeline` (`ranking.py`, `ml/ranking/pipeline.py`, `FeedbackStore`).
6. **Optional LLM Review:** `shared/llm/config.py` & `llm_provider.py` default to `deepseek` (`deepseek-flash`) with explicit `gemma` (`gemma-4-26b-a4b-it`, `function_call`) rollback and fail-closed unknown providers.
7. **Suggestion Validation & Conflict Resolution:** `suggestion_validation.py`, `conflict_resolution.py`, `interval_selection.py`, `pipeline_gates.py`, and `suggestion_merge.py`.
8. **Corrected Text & Diagnostics:** `build_best_corrected_text` / `build_canonical_preview` reconstruct `correctedText`; `check_service.py` emits full diagnostics (`llm_requested`, `llm_attempted`, `llm_used`, `llm_status`, `ai_raw_suggestion_count`, `ai_rejected_suggestion_count`, etc.).

---

## 2. Finding Dispositions (`ARCH-05`, `NLP-01`–`NLP-06`)

| ID | Summary & Resolution |
| --- | --- |
| **`ARCH-05`** | **Resolved.** Extracted pure `SentenceSpan`, `SentenceLocalMatch`, `ResolvedSentenceSpan`, `split_sentences`, `find_sentence_local_matches`, `build_anchor_context`, `resolve_sentence_span` into `shared/utils/spans.py`. Updated `ml/corrector/infer.py` to import from `shared.utils.spans`; kept backward-compatible re-exports in `span_resolution.py`. Zero `ml -> services.analysis` imports remain. |
| **`NLP-01`** | **Resolved.** Added index-preserving `_normalize_nfc` in `BanglaNormalizer` (folding split vowels and canonical sequences while preserving composition exclusions `\u09DC`, `\u09DD`, `\u09DF` and ZWJ/ZWNJ), `end_index_map` tracking, and non-inverted zero-width / empty-`index_map` guards in `NormalizedText.to_original_span`. |
| **`NLP-02`** | **Resolved.** Added `is_explicit_deletion_suggestion` in `suggestion_validation.py`, preserved explicit `""` in `shared/schemas/python_models.py:_normalize_unique_strings(..., preserve_single_space=True)`, permitted safe explicit deletions in `validate_suggestion` and `pipeline_gates.is_safe_auto_apply_suggestion`, bounded `corrector_seq2seq` deletions to single-token spans, and prevented `""` from short-circuiting `looks_generic_explanation`. |
| **`NLP-03`** | **Resolved.** Removed alphabetical row-order `frequency_rank` bias in `SpellEngine` (since `runtime_words.csv` has no corpus frequency column) and indexed `_candidate_index` by `(word[:1], word[-1:], len(word))` to eliminate redundant initial-confusion and final-character Levenshtein scans. |
| **`NLP-04`** | **Resolved.** Fixed `bn.grammar.duplicate_word` end offset in `packages/nlp/src/providers/local-rule-provider.ts` to `(match.index ?? 0) + match[0].length` and restricted `space_before_dari` to horizontal whitespace (`/[^\S\r\n]+।/g`). |
| **`NLP-05`** | **Resolved.** Added `normalize_review_payload_with_stats` and `validate_ai_review_payload_with_stats` in `ai_review_schema.py` so all-malformed suggestion payloads raise `all_suggestions_malformed` (`invalid_schema`) and partial rejections populate `ai_rejected_suggestion_count`. Added empty-text `skipped` guard and `requestId` mismatch/omission fail-closed checks in `llm_gemma.py`. |
| **`NLP-06`** | **Partially decomposed along cohesive seams.** Extracted `detector_backends.py` (404L) from `detector.py` (803L -> 421L), `pipeline_gates.py` (282L) from `pipeline.py` (461L -> 166L), `interval_selection.py` (256L) from `conflict_resolution.py` (409L -> 164L), `scoring.py` (87L) from `spell/engine.py` (471L -> 398L), and `shared/utils/spans.py` (167L) from `span_resolution.py` (243L -> 96L). Added `REDUPLICATION_WHITELIST` guard in `candidate_generator.py` and fixed `"অনুগ্রহ করে"` politeness-phrase false positive in `rules/agreement.py`. |

---

## 3. Dataset, Tokenizer & ML Artifact Inventory

- **Lexicon:** `data/runtime/lexicon/runtime_words.csv` (`95,712` words, all in `accepted_variants`, `core_formal_words: 0`, `named_entities: 0`; `provenance.json` documents internal cleaning but no external upstream license/URL); `services/spell/data/seed_lexicon.txt` (91 words).
- **Human Gold & Synthetic Datasets:** `data/datasets/human_gold/shuddho_gold_v1.jsonl` (81) + `shuddho_gold_v1_formal.jsonl` (5) = 86 evaluation cases; synthetic `train`/`valid`/`test` JSONL splits (52/29/25 examples each, generated from disjoint 5/3/2 seed sentences). `shared/fixtures/bangla_samples.json` and `evaluation_cases.jsonl` share near-identical smoke sentences and are treated strictly as smoke fixtures.
- **Tokenizers:** Detector (`ml/training/dataset.py`, `ml/detector/runtime.py`) uses `TOKEN_PATTERN` word-level tokens + vocabulary; Corrector (`ml/corrector/tokenizer.py`) uses `CharacterTokenizer`; `ml/tokenizer/` provides optional SentencePiece trainer/loader (no `.model`/`.vocab` artifacts present); `BanglaBertTokenClassifierScaffold` uses HuggingFace `AutoTokenizer` (unmaterialized).
- **Checkpoints:** `artifacts/detector/detector-base/{best_model.pt,last_model.pt,metadata.json,metrics.json}` exists locally (smoke-trained on 4 train / 2 valid examples, `best_validation.error_f1: 0.0`). `artifacts/corrector/corrector-base/` has `metadata.json` and `metrics.json` (`exact_match: 0.0`) but **no `best_model.pt`**. No `.safetensors`, `.onnx`, `.model`, or `.vocab` files exist.

---

## 4. Before / After Benchmarks & Prompt Efficiency

### Quality (`ml.evaluation.evaluate_shuddho_quality` on 86 gold examples, lightweight profile)
| Metric | Before | After | Delta |
| --- | ---: | ---: | ---: |
| Precision | `0.9241` | `0.9605` | `+0.0364` |
| Recall | `0.9733` | `0.9733` | `0.0000` |
| Exact Corrected Match | `0.9535` | `0.9884` | `+0.0349` |
| False Positives (clean) | `3` | `0` | `-3` |
| `precision_eval` (P / R) | `0.50` / `0.75` | `0.50` / `0.75` | `0.0` |

### Latency & Memory (86 gold examples, Python 3.13.5, `tracemalloc`)
| Metric | Before | After | Delta |
| --- | ---: | ---: | ---: |
| Cold first `analyze()` | `139.71 ms` | `107.25 ms` | `-23.2%` |
| Warm total (86 calls) | `3464.27 ms` | `345.63 ms` | **10.0x faster** |
| Warm mean | `40.282 ms` | `4.019 ms` | **10.0x faster** |
| Warm p50 | `17.092 ms` | `2.287 ms` | **7.5x faster** |
| Warm p95 | `196.221 ms` | `12.281 ms` | **16.0x faster** |
| Peak traced memory | `62.38 MB` | `58.32 MB` | `-4.06 MB` |

### LLM Prompt Efficiency
- `build_review_messages` now serializes `required_output_schema()` and `user_payload` with compact JSON (`separators=(",", ":")`), producing `3,872` system chars and `172` user chars on a single-sentence request without altering any schema field or prompt-injection guard. Live provider token usage was not measured (no paid API calls).

---

## 5. Verification & Remaining Blockers

- `uv lock --check`: **PASS** (`105` packages).
- `py_compile` (18 modified/created Python files): **PASS**.
- `pytest` (16 targeted NLP/ML/LLM/API/config test files): **266 passed, 1 skipped** (`tests/test_corrector_training_pipeline.py:6` skipped due to absent `torch` in `ci-runtime-imports`).
- `python -m scripts.release_contract_check`: **PASS** (`failures: []`).
- `npm test` & `npm run build` (all 9 workspaces + root Node suites): **PASS** (`0` failed, `0` skipped).
- **Blocked / Unverified:** PyTorch/SentencePiece/Transformers live inference and training (`torch` not installed in lightweight profile, `corrector-base/best_model.pt` absent), live DeepSeek/Gemma API calls, and Coworker Postgres/Temporal/staging qualification gates.
