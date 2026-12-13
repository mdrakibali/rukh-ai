from services.normalizer.shuddho_normalizer.normalizer import BanglaNormalizer


def test_normalizer_collapses_whitespace_and_space_before_punctuation() -> None:
    normalizer = BanglaNormalizer()
    result = normalizer.normalize("আমি  বাংলা লিখি  । ")
    assert result.text == "আমি বাংলা লিখি।"


def test_normalizer_preserves_mixed_text() -> None:
    normalizer = BanglaNormalizer()
    result = normalizer.normalize("Bangla editor এ  check  করা দরকার")
    assert result.text == "Bangla editor এ check করা দরকার"


def test_normalizer_folds_bangla_nfc_and_split_vowels_with_exact_spans() -> None:
    normalizer = BanglaNormalizer()

    # Precomposed U+09DC is a Unicode composition exclusion and stays intact (preserving orthography variants)
    precomposed = "ব\u09DC"
    norm_pre = normalizer.normalize(precomposed)
    assert norm_pre.text == "ব\u09DC"
    assert norm_pre.to_original_span(1, 2) == (1, 2)

    # Decomposed ড + ় stays canonical NFC (2 code points) and maps back cleanly
    decomposed = "ব\u09A1\u09BC"
    norm_dec = normalizer.normalize(decomposed)
    assert norm_dec.text == "ব\u09A1\u09BC"
    assert norm_dec.to_original_span(1, 3) == (1, 3)

    # Split vowel ে + া folds to ো and maps back to the 2-char original span
    split_vowel = "ক\u09C7\u09BEর"
    norm_split = normalizer.normalize(split_vowel)
    assert norm_split.text == "ক\u09CBর"
    assert norm_split.to_original_span(1, 2) == (1, 3)
    assert split_vowel[1:3] == "\u09C7\u09BE"

    # Combining diacritics fold to NFC and map back to the full original span
    latin_nfd = "cafe\u0301"
    norm_latin = normalizer.normalize(latin_nfd)
    assert norm_latin.text == "café"
    assert norm_latin.to_original_span(3, 4) == (3, 5)


def test_normalizer_preserves_zwj_zwnj_and_handles_invisible_zero_width_spans() -> None:
    normalizer = BanglaNormalizer()
    zw_text = "র\u200D্য\u200C"
    assert normalizer.normalize(zw_text).text == zw_text

    # Invisible char removed before insertion point must not produce inverted span
    with_invisible = "আমি\u200B বাংলা"
    norm_inv = normalizer.normalize(with_invisible)
    assert norm_inv.text == "আমি বাংলা"
    start, end = norm_inv.to_original_span(3, 3)
    assert start == end
    assert 0 <= start <= len(with_invisible)


def test_normalizer_empty_whitespace_only_and_emoji_bounds() -> None:
    normalizer = BanglaNormalizer()
    assert normalizer.normalize("").to_original_span(0, 0) == (0, 0)

    ws = "   \t  "
    norm_ws = normalizer.normalize(ws)
    assert norm_ws.text == ""
    assert norm_ws.to_original_span(0, 0) == (0, 0)

    mixed = "  😊  বাংলা  test  "
    norm_mixed = normalizer.normalize(mixed)
    assert norm_mixed.text == "😊 বাংলা test"
    for i in range(len(norm_mixed.text) + 1):
        ins_s, ins_e = norm_mixed.to_original_span(i, i)
        assert ins_s == ins_e
        assert 0 <= ins_s <= len(mixed)
        for j in range(i, len(norm_mixed.text) + 1):
            s, e = norm_mixed.to_original_span(i, j)
            assert 0 <= s <= e <= len(mixed)
