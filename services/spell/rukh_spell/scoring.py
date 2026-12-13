from __future__ import annotations

from shared.constants.bangla import COMMON_BANGLA_CONFUSIONS


def _build_reverse_confusions() -> dict[str, tuple[str, ...]]:
    reverse_confusions: dict[str, list[str]] = {}
    for source_character, target_characters in COMMON_BANGLA_CONFUSIONS.items():
        for target_character in target_characters:
            reverse_confusions.setdefault(target_character, [])
            if source_character not in reverse_confusions[target_character]:
                reverse_confusions[target_character].append(source_character)
    return {key: tuple(values) for key, values in reverse_confusions.items()}


REVERSE_BANGLA_CONFUSIONS = _build_reverse_confusions()


def common_confusion_bonus(source: str, target: str) -> float:
    bonus = 0.0
    for left, right in zip(source, target):
        if left == right:
            bonus += 0.02
            continue
        if right in COMMON_BANGLA_CONFUSIONS.get(left, ()):
            bonus += 0.04
    return bonus


def levenshtein_distance(source: str, target: str) -> int:
    if source == target:
        return 0
    if not source:
        return len(target)
    if not target:
        return len(source)

    previous = list(range(len(target) + 1))
    for row, source_char in enumerate(source, start=1):
        current = [row]
        for column, target_char in enumerate(target, start=1):
            insert_cost = current[column - 1] + 1
            delete_cost = previous[column] + 1
            replace_cost = previous[column - 1] + (0 if source_char == target_char else 1)
            current.append(min(insert_cost, delete_cost, replace_cost))
        previous = current
    return previous[-1]


def candidate_initial_chars(token: str) -> tuple[str, ...]:
    first_character = token[:1]
    characters = [
        first_character,
        *COMMON_BANGLA_CONFUSIONS.get(first_character, ()),
        *REVERSE_BANGLA_CONFUSIONS.get(first_character, ()),
    ]
    seen_characters: set[str] = set()
    ordered_characters: list[str] = []
    for character in characters:
        if not character or character in seen_characters:
            continue
        seen_characters.add(character)
        ordered_characters.append(character)
    return tuple(ordered_characters)


def candidate_final_chars(token: str) -> tuple[str, ...]:
    last_character = token[-1:]
    characters = [
        last_character,
        *COMMON_BANGLA_CONFUSIONS.get(last_character, ()),
        *REVERSE_BANGLA_CONFUSIONS.get(last_character, ()),
    ]
    seen_characters: set[str] = set()
    ordered_characters: list[str] = []
    for character in characters:
        if not character or character in seen_characters:
            continue
        seen_characters.add(character)
        ordered_characters.append(character)
    return tuple(ordered_characters)


def is_safe_generic_candidate(token: str, candidate: str, distance: int) -> bool:
    if distance != 1:
        return False
    if candidate[-1:] not in candidate_final_chars(token):
        return False
    if candidate[:1] not in candidate_initial_chars(token):
        return False
    return _bigram_overlap_score(token, candidate) >= 0.5


def _bigram_overlap_score(source: str, target: str) -> float:
    if len(source) < 2 or len(target) < 2:
        return 0.0

    source_bigrams = {source[index : index + 2] for index in range(len(source) - 1)}
    target_bigrams = {target[index : index + 2] for index in range(len(target) - 1)}
    if not source_bigrams or not target_bigrams:
        return 0.0

    overlap = len(source_bigrams & target_bigrams)
    return overlap / max(len(source_bigrams), len(target_bigrams))
