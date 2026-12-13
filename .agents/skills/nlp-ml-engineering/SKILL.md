---
name: nlp-ml-engineering
description: Develop, debug, or evaluate Bangla NLP pipelines, normalizer offsets, spell/rule engines, span validation, and optional ML detector/corrector modules. Use for `services/normalizer`, `services/rules`, `services/spell`, `services/analysis`, `ml/`, `packages/nlp`, and `shared/fixtures`; do not use for DeepSeek/Gemma prompt adapters (`llm-integration`).
---

# Bangla NLP & Optional ML Engineering

## When to use / When not to use

- **Use** when modifying Bangla normalization, `index_map` offset projection, spell/rule engines, candidate generation, conflict resolution, span validation, UTF-16 span adapters, or offline PyTorch/SentencePiece training/evaluation under `ml/`.
- **Do not use** for hosted LLM transport/timeouts (`llm-integration`) or Coworker agent planning (`agent-temporal`).

## Required context and rules

- Read `.agents/rules/09-nlp-ml.md`, `.agents/rules/04-python.md`, `.agents/rules/14-testing.md`, and `docs/BANGLA_NLP.md`.

## Workflow

1. **Preserve text & offset contracts**: Inspect `BanglaNormalizer` (`services/normalizer/shuddho_normalizer/normalizer.py`), `span_resolution.py`, and `suggestion_validation.py`. Verify character indices round-trip accurately with emojis, ZWJ/ZWNJ, whitespace collapses, and empty-string deletions.
2. **Protect local fallback**: Ensure rules (`services/rules`), runtime lexicon (`data/runtime/lexicon/runtime_words.csv`), and spell checks execute deterministically without network or GPU/PyTorch.
3. **Gate heavy ML dependencies**: Keep `torch` and `sentencepiece` behind lazy imports in `ml/detector/runtime.py` and `ml/corrector/infer.py`; missing checkpoints must produce health warnings, never startup crashes.
4. **Evaluate honestly**: Run `tests/test_suggestion_validation.py`, normalizer/rules/spell tests, and `ml/evaluation/*` fixtures; report precision/recall and multilingual cases without tuning to game synthetic fixtures.

## Verification

- `uv run --frozen --group ci-runtime-imports pytest tests/test_suggestion_validation.py -q -rs` (plus relevant normalizer/spell/rules/pipeline tests).
- If `.[ml]` is intentionally installed and tested, state the exact extra used; otherwise report optional ML tests as skipped/uninstalled explicitly.

## Failure and blocker handling

- If `torch` or checkpoint files are missing in the lightweight environment, verify graceful degraded mode (`detector_not_loaded` / `sentence_level_corrector_unavailable`) rather than installing heavy ML deps into production profiles.

## Output / handoff format

Include offset/grapheme edge cases tested, fallback health verification, fixture metrics (if evaluated), and exact `pytest` results.
