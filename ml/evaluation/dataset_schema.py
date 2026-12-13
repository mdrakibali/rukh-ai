from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from shared.schemas.python_models import AnalyzeMode


FORMAL_SIBLING_SUFFIX = "_formal"


@dataclass(frozen=True)
class GoldSuggestion:
    category: str
    subtype: str
    original_text: str
    replacement: str
    safe_auto_apply: bool
    acceptable_replacements: tuple[str, ...] = ()
    span_start: int | None = None
    span_end: int | None = None
    occurrence_index: int | None = None
    anchor_before: str | None = None
    anchor_after: str | None = None


@dataclass(frozen=True)
class GoldExample:
    id: str
    input: str
    expected_corrected: str
    expected_suggestions: tuple[GoldSuggestion, ...]
    mode: AnalyzeMode
    schema_version: int = 1
    acceptable_corrected: tuple[str, ...] = ()
    split: str | None = None
    source: str = "unknown_v1"
    group_id: str | None = None
    annotation_level: str = "suggestion"
    metadata: dict[str, Any] = field(default_factory=dict)


def load_gold_examples(gold_path: Path, *, default_source: str | None = None) -> list[GoldExample]:
    inferred_source = default_source or ("human_gold" if "human_gold" in gold_path.parts else "unknown_v1")
    examples = _load_jsonl(gold_path, mode=AnalyzeMode.STANDARD, default_source=inferred_source)
    formal_path = gold_path.with_name(f"{gold_path.stem}{FORMAL_SIBLING_SUFFIX}{gold_path.suffix}")
    if formal_path.exists():
        examples.extend(_load_jsonl(formal_path, mode=AnalyzeMode.FORMAL, default_source=inferred_source))
    return examples


def load_dataset_dir(dataset_dir: Path, *, split: str | None = None) -> list[GoldExample]:
    examples: list[GoldExample] = []
    for jsonl_path in sorted(dataset_dir.glob("*.jsonl")):
        if jsonl_path.stem.endswith(FORMAL_SIBLING_SUFFIX):
            examples.extend(_load_jsonl(jsonl_path, mode=AnalyzeMode.FORMAL, default_source=dataset_dir.name))
        else:
            examples.extend(_load_jsonl(jsonl_path, mode=AnalyzeMode.STANDARD, default_source=dataset_dir.name))
    if split is not None:
        return [ex for ex in examples if (ex.split or dataset_dir.name) == split]
    return examples


def validate_examples(examples: list[GoldExample]) -> list[str]:
    errors: list[str] = []
    seen_ids: set[str] = set()
    for ex in examples:
        if not ex.id:
            errors.append("missing_id")
        elif ex.id in seen_ids:
            errors.append(f"duplicate_id:{ex.id}")
        seen_ids.add(ex.id)
        for idx, sug in enumerate(ex.expected_suggestions):
            if sug.span_start is not None or sug.span_end is not None:
                if sug.span_start is None or sug.span_end is None:
                    errors.append(f"incomplete_span:{ex.id}:{idx}")
                    continue
                if sug.span_start < 0 or sug.span_end > len(ex.input) or sug.span_start >= sug.span_end:
                    errors.append(f"out_of_bounds_span:{ex.id}:{idx}")
                    continue
                if ex.input[sug.span_start : sug.span_end] != sug.original_text:
                    errors.append(f"span_text_mismatch:{ex.id}:{idx}")
    return errors


def _load_jsonl(path: Path, *, mode: AnalyzeMode, default_source: str) -> list[GoldExample]:
    examples: list[GoldExample] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        payload = json.loads(line)
        raw_mode = payload.get("mode")
        resolved_mode = AnalyzeMode(raw_mode) if raw_mode else mode
        expected_suggestions = tuple(
            GoldSuggestion(
                category=item["category"],
                subtype=item["subtype"],
                original_text=item["original_text"],
                replacement=item["replacement"],
                safe_auto_apply=bool(item["safe_auto_apply"]),
                acceptable_replacements=tuple(item.get("acceptable_replacements") or ()),
                span_start=item.get("span_start"),
                span_end=item.get("span_end"),
                occurrence_index=item.get("occurrence_index"),
                anchor_before=item.get("anchor_before"),
                anchor_after=item.get("anchor_after"),
            )
            for item in payload.get("expected_suggestions", [])
        )
        raw_id = str(payload["id"])
        default_group = raw_id[: -len(FORMAL_SIBLING_SUFFIX)] if raw_id.endswith(FORMAL_SIBLING_SUFFIX) else raw_id
        annotation_level = payload.get("annotation_level") or (
            "suggestion" if expected_suggestions or payload.get("expected_corrected") == payload.get("input") else "sentence"
        )
        examples.append(
            GoldExample(
                id=raw_id,
                input=payload["input"],
                expected_corrected=payload["expected_corrected"],
                expected_suggestions=expected_suggestions,
                mode=resolved_mode,
                schema_version=int(payload.get("schema_version", 1)),
                acceptable_corrected=tuple(payload.get("acceptable_corrected") or ()),
                split=payload.get("split"),
                source=str(payload.get("source") or default_source),
                group_id=str(payload.get("group_id") or default_group),
                annotation_level=str(annotation_level),
                metadata=dict(payload.get("metadata") or {}),
            )
        )
    return examples
