# Rukh AI — MVP Stabilization Step 02: Bangla Dataset Expansion, NLP Quality & GPU-Free AI Improvement

**Date:** 2026-12-13  
**Git Baseline:** `main` at `b727fb5` (`origin/main` = `git@github.com:mdrakibali/rukh-ai.git`). Zero commits, pushes, resets, or deployments were executed.  
**Runtime Profile:** GPU-free lightweight profile (`SHUDDHO_ENABLE_LLM=false`, `SHUDDHO_DETECTOR_ENABLED=false`, `SHUDDHO_CORRECTOR_ENABLED=false`, `SHUDDHO_COWORKER_ENABLED=false`). No PyTorch, CUDA, or live paid LLM calls were used.

---

## 1. Dataset Sources, Licensing & Provenance Audit

| Source | URL / Revision | License | Origin & Annotation | Included? |
| --- | --- | --- | --- | --- |
| `human_gold` (`shuddho_gold_v1.jsonl` + `_formal`) | Repository-owned (`86` examples) | Repository-owned | Human-curated (`suggestion` level) | **Preserved unchanged** |
| `nahid-hub/BanglaGEC` | `https://huggingface.co/datasets/nahid-hub/BanglaGEC` (rev `e3cde211333810f688d1f95e5140cdb2962d3562`) | `CC-BY-4.0` | Public human GEC (`sentence` level) | **Yes** (`350` unique rows: `223` dev, `127` held-out) |
| `mehedihasanbijoy/BanglaSEC` | `https://huggingface.co/datasets/mehedihasanbijoy/BanglaSEC` (rev `78e287a8f3752c21fa769b8535875eabb39359fc`) | `MIT` | Public spelling corpus (`suggestion` level) | **Yes** (`44` filtered rows: `23` dev, `21` held-out) |
| `synthetic_step02` | Repository-owned (`scripts/build_step02_dataset.py`, `seed=20261213`) | Repository-owned | Deterministic synthetic (`suggestion` & `sentence`) | **Yes** (`1,240` rows: `735` dev, `505` held-out) |
| `Bangla-iitk/Vaiyakarana` | `https://github.com/Bangla-iitk/Vaiyakarana` | Non-commercial | Academic GEC | **Excluded** (non-commercial license) |

- **Download & Size Budget:** Bounded download of `1,800` raw public rows (~`683 KB` cached outside repo); materialized `data/datasets/development/shuddho_dev_v1.jsonl` (`981` rows) and `data/datasets/held_out/shuddho_held_out_v1.jsonl` (`653` rows), with manifests and checksums in [step02_manifest.json](../../data/provenance/step02_manifest.json) and [sources.json](../../data/provenance/sources.json).
- **Lexicon Provenance (`data/runtime/lexicon/runtime_words.csv`):** `95,712` rows, all `accepted_variants` (`core_formal_words: 0`, `named_entities: 0`), originating from `Bengali.txt` with hardcoded Windows build paths in `runtime_metadata.json` and **no upstream license/URL** in `data/imports/lexicon/provenance.json`. Retained for runtime compatibility and flagged as a release/licensing blocker requiring a licensed core Bangla lexicon replacement.

---

## 2. Dataset Split, Category Distribution & Leakage Verification

- **Counts:** `86` historical `human_gold` + `981` `development` + `653` frozen `held_out` = **`1,634` new unique examples** (`1,720` total).
- **Development (`981`):** `spelling: 181`, `grammar: 336`, `correct_bangla: 182`, `punctuation_spacing: 80`, `formal_literary: 63`, `bangla_english_mixed: 55`, `unicode_complex: 60`, `professional_writing: 24`.
- **Held-Out (`653`):** `spelling: 123`, `grammar: 194`, `correct_bangla: 118`, `punctuation_spacing: 70`, `formal_literary: 37`, `bangla_english_mixed: 45`, `unicode_complex: 40`, `professional_writing: 26`.
- **Validation & Leakage:** `validate_examples()` = `0` errors; `check_cross_split_leakage()` = `leak_free: true` (`0` exact hash leaks, `0` `group_id` leaks across `human_gold`, `development`, and `held_out`).

---

## 3. Evaluation Tooling & GPU-Free NLP Improvements

- **Evaluation Tooling (`ml/evaluation/`):** Decomposed into `dataset_schema.py`, `dedup.py`, `matching.py`, `reporting.py`, and `evaluate_shuddho_quality.py` with backward-compatible v1 loading, strict 1-to-1 prediction matching, sentence-level vs suggestion-level separation, CER, and per-category/per-source breakdowns.
- **Investigated `precision_eval.py` (`0.50 / 0.75`):** `SPACE_AFTER_TERMINATOR_PATTERN` in `punctuation.py` falsely fired `space_after_punctuation` on duplicate `।।`, and `evaluation_cases.jsonl` record 3 expected `"safe_exact_typo"` instead of `"spelling_error"`. Fixing `SPACE_AFTER_TERMINATOR_PATTERN` raised `precision_eval` precision `0.50 -> 0.60` (`recall: 0.75`).
- **NLP Improvements (tuned only on `development`):**
  1. `shared/constants/bangla.py` & `packages/nlp/src/providers/local-rule-provider.ts`: Added internal ZWJ/ZWNJ (`\u200C\u200D`) support to `BANGLA_WORD_PATTERN`, `TOKEN_PATTERN`, and `bn.grammar.duplicate_word`, preventing `genitive_spacing` from splitting ZWJ words like `র‍্যাকার`; added `ড়/র` to `COMMON_BANGLA_CONFUSIONS`.
  2. `services/rules/shuddho_rules/rules/punctuation.py`: Excluded `PUNCTUATION_CHARS` and `…` from `SPACE_AFTER_TERMINATOR_PATTERN` so duplicate terminators (`।।`) do not emit false spacing errors.
  3. `services/rules/shuddho_rules/rules/agreement.py`: Added NFC/`য়` (`\u09DF` <-> `\u09AF\u09BC`) verb map normalization, widened `MAX_AGREEMENT_LOOKAHEAD_WORDS` from `4` to `7`, and added clause-boundary stops on conjunctions and explicit pronouns.
  4. `services/spell/shuddho_spell/{engine,scoring}.py`: Merged `seed_lexicon.txt` (91 core words) into runtime `lexicon` + `candidate_words` when loading `runtime_words.csv` (`core_formal_words: 0`), and enabled boundary confusion matching (`candidate_initial_chars`, `candidate_final_chars`) for `distance == 1`.

---

## 4. Before / After Benchmark Results (GPU-Free Lightweight Profile)

| Split | Precision (Before -> After) | Recall (Before -> After) | F1 (Before -> After) | Clean FPs (Before -> After) |
| --- | ---: | ---: | ---: | ---: |
| `human_gold` (`86`) | `0.9737 -> 0.9867` | `0.9867 -> 0.9867` | `0.9801 -> 0.9867` | `0 -> 0` |
| `development` (`981`) | `0.8558 -> 0.9218` | `0.4269 -> 0.5197` | `0.5697 -> 0.6647` | `31 -> 0` |
| `held_out` (`653`, frozen) | `0.8718 -> 0.9298` | `0.4488 -> 0.5248` | `0.5926 -> 0.6709` | `19 -> 0` |

- **Development Timing & Memory (`981` examples):** `21,219.39 ms` total (`21.63 ms` mean/example, `0.15 MB` peak traced delta during eval loop).
- **Honest Spelling Recall Limitation:** Spelling recall on `development` (`0.0442`) and `held_out` (`0.0407`) remains low because `runtime_words.csv` has `core_formal_words: 0` (missing common canonical Bangla words like `পরিষ্কার`, `আগামীকাল`, `শুদ্ধ`, `অবশ্যই`, `সমস্যা`), which requires a licensed core Bangla lexicon in a dedicated lexicon step.

---

## 5. Final Regression Verification

- `uv lock --check`: **PASS** (`105` packages).
- `py_compile` (11 modified/created Python files): **PASS**.
- Lightweight Python suite (12 files): **246 passed, 0 failed, 0 skipped** (`4.69s`).
- Coworker/Agent targeted suite (2 files, `--extra coworker`): **26 passed, 0 failed, 0 skipped** (`0.99s`).
- `python -m scripts.release_contract_check`: **PASS** (`failures: []`).
- `npm test` (`482` `node --test` + 3 script suites) & `npm run build` (all 9 workspaces): **PASS** (`0` failed, `0` skipped).
- **Remaining Blockers:** Unresolved upstream license/provenance for `runtime_words.csv` (`core_formal_words: 0`), `torch`/ML checkpoints absent in lightweight profile, and live LLM/Postgres/Temporal infrastructure unavailable locally.
