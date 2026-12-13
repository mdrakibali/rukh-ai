from __future__ import annotations

import hashlib
import re
import unicodedata
from collections import defaultdict
from typing import Iterable

from .dataset_schema import GoldExample


_WS_RE = re.compile(r"\s+")


def canonicalize_text(text: str) -> str:
    nfc = unicodedata.normalize("NFC", text)
    return _WS_RE.sub(" ", nfc).strip()


def text_sha256(text: str) -> str:
    return hashlib.sha256(canonicalize_text(text).encode("utf-8")).hexdigest()


def char_ngrams(text: str, n: int = 4) -> set[str]:
    norm = canonicalize_text(text)
    if len(norm) < n:
        return {norm} if norm else set()
    return {norm[i : i + n] for i in range(len(norm) - n + 1)}


def jaccard_similarity(left: set[str], right: set[str]) -> float:
    if not left or not right:
        return 0.0
    return len(left & right) / len(left | right)


def check_cross_split_leakage(split_examples: dict[str, Iterable[GoldExample]]) -> dict[str, object]:
    split_hashes: dict[str, set[str]] = {}
    split_groups: dict[str, set[str]] = {}
    for split_name, examples in split_examples.items():
        hashes: set[str] = set()
        groups: set[str] = set()
        for ex in examples:
            hashes.add(text_sha256(ex.input))
            if ex.group_id:
                groups.add(ex.group_id)
        split_hashes[split_name] = hashes
        split_groups[split_name] = groups

    exact_leaks: list[dict[str, object]] = []
    group_leaks: list[dict[str, object]] = []
    split_names = sorted(split_examples.keys())
    for i, left_name in enumerate(split_names):
        for right_name in split_names[i + 1 :]:
            shared_hashes = split_hashes[left_name] & split_hashes[right_name]
            if shared_hashes:
                exact_leaks.append({"splits": [left_name, right_name], "count": len(shared_hashes)})
            shared_groups = split_groups[left_name] & split_groups[right_name]
            if shared_groups:
                group_leaks.append({"splits": [left_name, right_name], "count": len(shared_groups)})

    return {
        "leak_free": not exact_leaks and not group_leaks,
        "exact_hash_leaks": exact_leaks,
        "group_id_leaks": group_leaks,
    }
