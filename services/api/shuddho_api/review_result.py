from __future__ import annotations
from typing import Any
from services.api.shuddho_api.llm_candidates import split_bangla_sentences
from services.api.shuddho_api.suggestion_merge import build_canonical_preview, merge_suggestions, validate_ai_suggestions
from .diagnostic_values import _dedupe_strings


def _sentences_for_ai(text: str) -> list[dict[str, Any]]:
    return [
        {"sentenceId": f"s_{idx}", "text": sentence.text, "start": sentence.start, "end": sentence.end}
        for idx, sentence in enumerate(split_bangla_sentences(text))
    ] or [{"sentenceId": "s_0", "text": text, "start": 0, "end": len(text)}]


def _classify_ai_result_after_validation(text: str, result: dict[str, Any]) -> dict[str, Any]:
    classified = dict(result)
    status = str(classified.get("status") or "failed")
    if status not in {"completed", "completed_empty", "completed_rejected"}:
        return classified
    raw_count = int(classified.get("ai_raw_suggestion_count") or len(classified.get("suggestions") or []))
    valid_ai, validation_warnings = validate_ai_suggestions(text, classified.get("suggestions") or [], _sentences_for_ai(text))
    rejected_count = max(0, raw_count - len(valid_ai))
    warnings = list(classified.get("warnings") or [])
    empty_reason: str | None = None
    if raw_count == 0:
        status = "completed_empty"
        empty_reason = "model_returned_no_suggestions"
    elif len(valid_ai) == 0:
        status = "completed_rejected"
        empty_reason = "all_ai_suggestions_rejected"
        validation_warnings = _dedupe_strings([*validation_warnings, "ai_suggestions_rejected"])
    else:
        status = "completed"
    preview_suggestions, _ = merge_suggestions(text, [], valid_ai, str(classified.get("provider") or "ai"), str(classified.get("model") or ""))
    classified.update({
        "status": status,
        "suggestions": valid_ai,
        # A provider's full rewrite may contain changes rejected above, or edits
        # it never explained. Only validated, non-overlapping edits enter preview.
        "correctedText": build_canonical_preview(text, preview_suggestions),
        "ai_raw_suggestion_count": raw_count,
        "ai_valid_suggestion_count": len(valid_ai),
        "ai_rejected_suggestion_count": rejected_count,
        "rejected_ai_suggestion_count": rejected_count,
        "ai_empty_reason": empty_reason,
        "warnings": _dedupe_strings([*warnings, *validation_warnings]),
    })
    return classified
