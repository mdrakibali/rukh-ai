from __future__ import annotations

import unicodedata
from dataclasses import dataclass, field
from typing import Iterable


SPACE_EQUIVALENTS = {
    "\t": " ",
    "\u00A0": " ",
    "\u1680": " ",
    "\u2000": " ",
    "\u2001": " ",
    "\u2002": " ",
    "\u2003": " ",
    "\u2004": " ",
    "\u2005": " ",
    "\u2006": " ",
    "\u2007": " ",
    "\u2008": " ",
    "\u2009": " ",
    "\u200A": " ",
    "\u202F": " ",
    "\u205F": " ",
    "\u3000": " ",
}
INVISIBLE_CHARS = {"\u200B", "\u2060", "\uFEFF"}
PUNCTUATION_EQUIVALENTS = {
    "“": '"',
    "”": '"',
    "„": '"',
    "‘": "'",
    "’": "'",
    "‚": ",",
    "，": ",",
    "؛": ";",
    "॥": "।",
    "…": "...",
}
PUNCTUATION_WITHOUT_LEADING_SPACE = {",", ".", ";", ":", "!", "?", "।"}
_SPLIT_VOWEL_TAILS = {"\u09BE", "\u09D7"}


@dataclass(frozen=True)
class NormalizedText:
    original_text: str
    text: str
    index_map: list[int]
    end_index_map: list[int] | None = field(default=None, repr=False, compare=False)

    def _end_index(self, pos: int) -> int:
        if self.end_index_map is not None and 0 <= pos < len(self.end_index_map):
            return self.end_index_map[pos]
        return self.index_map[pos] + 1

    def to_original_span(self, start: int, end: int) -> tuple[int, int]:
        if not self.original_text or not self.index_map:
            return 0, 0
        clamped_start = max(start, 0)
        if end <= clamped_start:
            if clamped_start >= len(self.index_map):
                boundary = self._end_index(len(self.index_map) - 1)
                return boundary, boundary
            pos = self.index_map[clamped_start]
            return pos, pos
        if clamped_start >= len(self.index_map):
            boundary = self._end_index(len(self.index_map) - 1)
            return boundary, boundary
        mapped_start = self.index_map[clamped_start]
        clamped_end = min(end, len(self.index_map))
        mapped_end = max(mapped_start, self._end_index(clamped_end - 1))
        return mapped_start, mapped_end


class BanglaNormalizer:
    def normalize(self, text: str) -> NormalizedText:
        items = [(character, index, index + 1) for index, character in enumerate(text)]
        items = self._normalize_newlines(items)
        items = self._cleanup_unicode(items)
        items = self._normalize_nfc(items)
        items = self._normalize_punctuation(items)
        items = self._collapse_spaces(items)
        normalized_text, index_map, end_index_map = self._trim_edges(items)
        return NormalizedText(
            original_text=text,
            text=normalized_text,
            index_map=index_map,
            end_index_map=end_index_map,
        )

    def _normalize_newlines(self, items: list[tuple[str, int, int]]) -> list[tuple[str, int, int]]:
        normalized: list[tuple[str, int, int]] = []
        position = 0
        while position < len(items):
            character, start, end = items[position]
            if character == "\r":
                if position + 1 < len(items) and items[position + 1][0] == "\n":
                    normalized.append(("\n", start, items[position + 1][2]))
                    position += 2
                    continue
                normalized.append(("\n", start, end))
            else:
                normalized.append((character, start, end))
            position += 1
        return normalized

    def _cleanup_unicode(self, items: Iterable[tuple[str, int, int]]) -> list[tuple[str, int, int]]:
        cleaned: list[tuple[str, int, int]] = []
        for character, start, end in items:
            if character in INVISIBLE_CHARS:
                continue
            cleaned.append((SPACE_EQUIVALENTS.get(character, character), start, end))
        return cleaned

    def _normalize_nfc(self, items: list[tuple[str, int, int]]) -> list[tuple[str, int, int]]:
        if not items:
            return []
        groups: list[list[tuple[str, int, int]]] = []
        for item in items:
            character = item[0]
            if groups and (
                unicodedata.combining(character) != 0
                or (groups[-1][-1][0] == "\u09C7" and character in _SPLIT_VOWEL_TAILS)
            ):
                groups[-1].append(item)
            else:
                groups.append([item])

        normalized: list[tuple[str, int, int]] = []
        for group in groups:
            raw = "".join(ch for ch, _, _ in group)
            if raw in {"\u09DC", "\u09DD", "\u09DF"}:
                normalized.extend(group)
                continue
            nfc = unicodedata.normalize("NFC", raw)
            if nfc == raw:
                normalized.extend(group)
            elif len(nfc) == len(group):
                for ch, (_, start, end) in zip(nfc, group):
                    normalized.append((ch, start, end))
            else:
                group_start = group[0][1]
                group_end = group[-1][2]
                for ch in nfc:
                    normalized.append((ch, group_start, group_end))
        return normalized

    def _normalize_punctuation(self, items: Iterable[tuple[str, int, int]]) -> list[tuple[str, int, int]]:
        normalized: list[tuple[str, int, int]] = []
        for character, start, end in items:
            replacement = PUNCTUATION_EQUIVALENTS.get(character, character)
            for replacement_character in replacement:
                normalized.append((replacement_character, start, end))
        return normalized

    def _collapse_spaces(self, items: list[tuple[str, int, int]]) -> list[tuple[str, int, int]]:
        normalized: list[tuple[str, int, int]] = []
        pending_space: tuple[str, int, int] | None = None
        for character, start, end in items:
            if character == " ":
                if pending_space is None:
                    pending_space = (" ", start, end)
                continue
            if character == "\n":
                pending_space = None
                if normalized and normalized[-1][0] != "\n":
                    normalized.append((character, start, end))
                continue
            if pending_space is not None:
                if character not in PUNCTUATION_WITHOUT_LEADING_SPACE and normalized and normalized[-1][0] != "\n":
                    normalized.append(pending_space)
                pending_space = None
            normalized.append((character, start, end))
        return normalized

    def _trim_edges(self, items: list[tuple[str, int, int]]) -> tuple[str, list[int], list[int]]:
        start = 0
        end = len(items)
        while start < end and items[start][0].isspace():
            start += 1
        while end > start and items[end - 1][0].isspace():
            end -= 1
        trimmed = items[start:end]
        return (
            "".join(character for character, _, _ in trimmed),
            [item_start for _, item_start, _ in trimmed],
            [item_end for _, _, item_end in trimmed],
        )
