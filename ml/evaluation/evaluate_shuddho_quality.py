from __future__ import annotations

import argparse
import json
from collections import defaultdict
from pathlib import Path

from services.analysis.shuddho_analysis.candidate_generator import CandidateGenerator
from services.analysis.shuddho_analysis.corrector_service import CorrectorService
from services.analysis.shuddho_analysis.detector import DetectorService
from services.analysis.shuddho_analysis.pipeline import AnalysisPipeline
from services.analysis.shuddho_analysis.ranking import SuggestionRankingPipeline
from services.analysis.shuddho_analysis.suggestion_validation import looks_generic_explanation
from services.feedback.shuddho_feedback.store import FeedbackStore
from services.normalizer.shuddho_normalizer.normalizer import BanglaNormalizer
from services.rules.shuddho_rules.engine import RuleEngine
from services.spell.shuddho_spell.engine import SpellEngine
from services.suggestion_manager.shuddho_suggestion_manager.manager import SuggestionManager
from shared.schemas.python_models import Suggestion

from .dataset_schema import GoldExample, GoldSuggestion, load_dataset_dir, load_gold_examples, validate_examples
from .dedup import check_cross_split_leakage
from .matching import match_predictions_one_to_one
from .reporting import CategoryAccumulator, build_summary_report, compute_char_error_rate


REPO_ROOT = Path(__file__).resolve().parents[2]


def build_pipeline() -> AnalysisPipeline:
    feedback_store = FeedbackStore()
    return AnalysisPipeline(
        normalizer=BanglaNormalizer(),
        spell_engine=SpellEngine(runtime_csv_path=REPO_ROOT / "data" / "runtime" / "lexicon" / "runtime_words.csv"),
        rule_engine=RuleEngine(),
        suggestion_manager=SuggestionManager(),
        detector_service=DetectorService.from_environment(),
        corrector_service=CorrectorService.from_environment(),
        candidate_generator=CandidateGenerator(),
        ranking_pipeline=SuggestionRankingPipeline(feedback_store=feedback_store),
    )


def evaluate(gold_path: Path, *, dataset_dir: Path | None = None, split: str | None = None) -> dict[str, object]:
    pipeline = build_pipeline()
    examples = load_dataset_dir(dataset_dir, split=split) if dataset_dir is not None else load_gold_examples(gold_path)
    return evaluate_examples(pipeline, examples)


def evaluate_examples(pipeline: AnalysisPipeline, examples: list[GoldExample]) -> dict[str, object]:
    total_expected = 0
    matched_predictions = 0
    matched_expected = 0
    matched_spans = 0
    matched_replacements = 0
    predicted_total = 0
    exact_corrected_matches = 0
    false_positive_count = 0
    clean_example_count = 0
    generic_suggestion_count = 0
    deterministic_expected = 0
    deterministic_replacement_matches = 0
    whole_sentence_rewrite_count = 0
    cer_sum = 0.0
    sentence_only_count = 0
    sentence_only_exact_matches = 0
    by_category: dict[str, CategoryAccumulator] = defaultdict(CategoryAccumulator)
    by_source: dict[str, CategoryAccumulator] = defaultdict(CategoryAccumulator)

    for example in examples:
        response = pipeline.analyze(example.input, mode=example.mode)
        predicted = response.suggestions
        cer_sum += compute_char_error_rate(response.corrected_text, example.expected_corrected)

        is_exact = response.corrected_text == example.expected_corrected or response.corrected_text in example.acceptable_corrected
        if is_exact:
            exact_corrected_matches += 1

        default_cat = "sentence" if example.annotation_level == "sentence" else "clean"
        primary_cat = str(example.metadata.get("eval_category") or (example.expected_suggestions[0].category if example.expected_suggestions else default_cat))
        cat_acc = by_category[primary_cat]
        src_acc = by_source[example.source]
        cat_acc.examples += 1
        src_acc.examples += 1
        if is_exact:
            cat_acc.exact_corrected_matches += 1
            src_acc.exact_corrected_matches += 1

        if example.annotation_level == "sentence":
            sentence_only_count += 1
            cat_acc.sentence_only_examples += 1
            src_acc.sentence_only_examples += 1
            if is_exact:
                sentence_only_exact_matches += 1
            continue

        predicted_total += len(predicted)
        total_expected += len(example.expected_suggestions)
        cat_acc.predicted_suggestions += len(predicted)
        cat_acc.expected_suggestions += len(example.expected_suggestions)
        src_acc.predicted_suggestions += len(predicted)
        src_acc.expected_suggestions += len(example.expected_suggestions)

        if not example.expected_suggestions:
            clean_example_count += 1
            false_positive_count += len(predicted)
            cat_acc.false_positives_on_clean += len(predicted)
            src_acc.false_positives_on_clean += len(predicted)

        generic_suggestion_count += sum(
            1 for s in predicted if looks_generic_explanation(s.explanation_bn or s.explanation_en, s)
        )
        whole_sentence_rewrite_count += sum(1 for s in predicted if _looks_like_whole_sentence_rewrite(example.input, s))

        exact_m, span_m, repl_m, det_exp, det_repl = match_predictions_one_to_one(example, predicted)
        matched_predictions += exact_m
        matched_expected += exact_m
        matched_spans += span_m
        matched_replacements += repl_m
        deterministic_expected += det_exp
        deterministic_replacement_matches += det_repl
        cat_acc.matched_exact += exact_m
        src_acc.matched_exact += exact_m

    return build_summary_report(
        example_count=len(examples),
        predicted_total=predicted_total,
        total_expected=total_expected,
        matched_predictions=matched_predictions,
        matched_expected=matched_expected,
        matched_spans=matched_spans,
        matched_replacements=matched_replacements,
        exact_corrected_matches=exact_corrected_matches,
        false_positive_count=false_positive_count,
        clean_example_count=clean_example_count,
        generic_suggestion_count=generic_suggestion_count,
        whole_sentence_rewrite_count=whole_sentence_rewrite_count,
        deterministic_expected=deterministic_expected,
        deterministic_replacement_matches=deterministic_replacement_matches,
        cer_sum=cer_sum,
        sentence_only_count=sentence_only_count,
        sentence_only_exact_matches=sentence_only_exact_matches,
        by_category=by_category,
        by_source=by_source,
    )


def _looks_like_whole_sentence_rewrite(input_text: str, suggestion: Suggestion) -> bool:
    stripped_input = " ".join(input_text.split())
    stripped_original = " ".join(suggestion.original_text.split())
    if not stripped_input:
        return False
    if len(stripped_original.split()) >= 4 and len(stripped_original) >= max(24, int(len(stripped_input) * 0.65)):
        return True
    if suggestion.replacement_options:
        replacement = " ".join(suggestion.replacement_options[0].split())
        if len(replacement.split()) >= 4 and len(replacement) >= max(24, int(len(stripped_input) * 0.65)):
            return True
    return False


def _enforce_thresholds(metrics: dict[str, object]) -> None:
    failures: list[str] = []
    if int(metrics["false_positive_count"]) != 0:
        failures.append("false positives on clean sentences must be 0")
    if int(metrics["generic_suggestion_count"]) != 0:
        failures.append("generic suggestion count must be 0")
    if float(metrics["deterministic_replacement_accuracy"]) < 0.8:
        failures.append("deterministic replacement accuracy must be at least 80%")
    if int(metrics["whole_sentence_rewrite_count"]) != 0:
        failures.append("whole-sentence rewrite suggestions are not allowed in /analyze")
    if failures:
        raise SystemExit("Evaluation thresholds failed:\n- " + "\n- ".join(failures))


def main() -> None:
    parser = argparse.ArgumentParser(description="Evaluate Shuddho suggestion quality against the human gold set.")
    parser.add_argument("--gold", help="Path to the main gold JSONL file.")
    parser.add_argument("--dataset-dir", help="Path to a dataset directory (e.g. data/datasets/development).")
    parser.add_argument("--split", help="Optional split filter.")
    parser.add_argument("--json-out", help="Optional path to write JSON metrics.")
    parser.add_argument("--enforce-thresholds", action="store_true", help="Exit non-zero if gold thresholds fail.")
    args = parser.parse_args()

    if not args.gold and not args.dataset_dir:
        parser.error("Either --gold or --dataset-dir is required.")

    gold_path = Path(args.gold) if args.gold else Path(".")
    dataset_dir = Path(args.dataset_dir) if args.dataset_dir else None
    metrics = evaluate(gold_path, dataset_dir=dataset_dir, split=args.split)
    if args.json_out:
        Path(args.json_out).write_text(json.dumps(metrics, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for key, value in metrics.items():
        print(f"{key}: {value}")
    if args.enforce_thresholds:
        _enforce_thresholds(metrics)


if __name__ == "__main__":
    main()
