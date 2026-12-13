---
trigger: glob
globs: "**/services/analysis/**/*.py, **/services/normalizer/**/*.py, **/services/rules/**/*.py, **/services/spell/**/*.py, **/services/suggestion_manager/**/*.py, **/ml/**/*.py, **/shared/**/*, **/packages/nlp/**/*, **/packages/shared/**/*"
description: "Bangla normalization, offset mapping, suggestion validation, and non-blocking optional ML rules."
---

# Bangla NLP & Optional ML Rules

- **Normalization & offset fidelity**: `BanglaNormalizer` (`services/normalizer/shuddho_normalizer/normalizer.py`) must preserve NFC Unicode and exact `index_map` reverse mapping to original text offsets. Never snap spans across mid-grapheme Bangla vowel signs, virama/hasanta, nukta, or conjunct clusters.
- **Exact span & deletion support**: Validate exact character spans against original text before emitting inline suggestions (`services/analysis/shuddho_analysis/suggestion_validation.py`, `services/api/shuddho_api/suggestion_merge.py`). Empty-string replacement (`""`) is a valid deletion and must not be dropped as falsy.
- **Canonical previews**: Rebuild `correctedText` deterministically from validated suggestions rather than trusting arbitrary unvalidated model rewrites.
- **Local fallback preservation**: Keep local rules, runtime lexicon (`data/runtime/lexicon/runtime_words.csv`), spell engine, and deterministic candidate/ranking pipelines independent of network and optional PyTorch weights.
- **Non-blocking ML checkpoints**: Detector and corrector checkpoints (`ml/`) are optional (`SHUDDHO_DETECTOR_ENABLED`, `SHUDDHO_CORRECTOR_ENABLED` default `false` in production). Missing checkpoints or missing `torch`/`sentencepiece` must degrade gracefully to a health warning, never crash startup or fake ML quality.
- **Evaluation fidelity**: Preserve multilingual fixtures in `shared/fixtures/` and never tune away real error detection to hit synthetic metrics.
