from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass, field


@dataclass
class CategoryAccumulator:
    examples: int = 0
    sentence_only_examples: int = 0
    expected_suggestions: int = 0
    predicted_suggestions: int = 0
    matched_exact: int = 0
    exact_corrected_matches: int = 0
    false_positives_on_clean: int = 0

    def to_metrics(self) -> dict[str, float | int | None]:
        suggestion_examples = self.examples - self.sentence_only_examples
        if suggestion_examples <= 0 and self.expected_suggestions == 0 and self.predicted_suggestions == 0:
            precision: float | None = None
            recall: float | None = None
            f1: float | None = None
        else:
            precision = round(self.matched_exact / self.predicted_suggestions, 4) if self.predicted_suggestions else (1.0 if self.expected_suggestions == 0 else 0.0)
            recall = round(self.matched_exact / self.expected_suggestions, 4) if self.expected_suggestions else 1.0
            f1 = round((2 * precision * recall / (precision + recall)), 4) if (precision + recall) > 0 else 0.0
        return {
            "examples": self.examples,
            "sentence_only_examples": self.sentence_only_examples,
            "expected_suggestions": self.expected_suggestions,
            "predicted_suggestions": self.predicted_suggestions,
            "matched_exact": self.matched_exact,
            "precision": precision,
            "recall": recall,
            "f1": f1,
            "exact_corrected_match": round(self.exact_corrected_matches / max(self.examples, 1), 4),
            "false_positives_on_clean": self.false_positives_on_clean,
        }


def compute_char_error_rate(predicted: str, target: str) -> float:
    if not target:
        return 0.0 if not predicted else 1.0
    m, n = len(predicted), len(target)
    prev = list(range(n + 1))
    for i in range(1, m + 1):
        curr = [i]
        p_ch = predicted[i - 1]
        for j in range(1, n + 1):
            cost = 0 if p_ch == target[j - 1] else 1
            curr.append(min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost))
        prev = curr
    return prev[n] / n


def build_summary_report(
    *,
    example_count: int,
    predicted_total: int,
    total_expected: int,
    matched_predictions: int,
    matched_expected: int,
    matched_spans: int,
    matched_replacements: int,
    exact_corrected_matches: int,
    false_positive_count: int,
    clean_example_count: int,
    generic_suggestion_count: int,
    whole_sentence_rewrite_count: int,
    deterministic_expected: int,
    deterministic_replacement_matches: int,
    cer_sum: float,
    sentence_only_count: int,
    sentence_only_exact_matches: int,
    by_category: dict[str, CategoryAccumulator],
    by_source: dict[str, CategoryAccumulator],
) -> dict[str, object]:
    precision = matched_predictions / predicted_total if predicted_total else 1.0
    recall = matched_expected / total_expected if total_expected else 1.0
    f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) > 0 else 0.0
    exact_corrected_text_match = exact_corrected_matches / example_count if example_count else 1.0
    span_match_accuracy = matched_spans / total_expected if total_expected else 1.0
    replacement_accuracy = matched_replacements / total_expected if total_expected else 1.0
    deterministic_replacement_accuracy = (
        deterministic_replacement_matches / deterministic_expected if deterministic_expected else 1.0
    )
    clean_fp_rate = false_positive_count / clean_example_count if clean_example_count else 0.0
    return {
        "example_count": example_count,
        "predicted_suggestion_count": predicted_total,
        "expected_suggestion_count": total_expected,
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1": round(f1, 4),
        "exact_corrected_text_match": round(exact_corrected_text_match, 4),
        "span_match_accuracy": round(span_match_accuracy, 4),
        "replacement_accuracy": round(replacement_accuracy, 4),
        "deterministic_replacement_accuracy": round(deterministic_replacement_accuracy, 4),
        "false_positive_count": false_positive_count,
        "clean_example_count": clean_example_count,
        "clean_false_positive_rate": round(clean_fp_rate, 4),
        "false_negative_count": max(0, total_expected - matched_expected),
        "mean_char_error_rate": round(cer_sum / max(example_count, 1), 4),
        "generic_suggestion_count": generic_suggestion_count,
        "whole_sentence_rewrite_count": whole_sentence_rewrite_count,
        "sentence_level_only": {
            "count": sentence_only_count,
            "exact_match": round(sentence_only_exact_matches / sentence_only_count, 4) if sentence_only_count else None,
        },
        "by_category": {k: v.to_metrics() for k, v in sorted(by_category.items())},
        "by_source": {k: v.to_metrics() for k, v in sorted(by_source.items())},
    }
