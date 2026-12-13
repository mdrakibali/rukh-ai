"""Deterministic builder for Rukh AI Step 02 development & held-out evaluation datasets."""
from __future__ import annotations

import hashlib
import json
import os
import random
from collections import Counter
from pathlib import Path

from ml.evaluation.dataset_schema import load_gold_examples, validate_examples
from ml.evaluation.dedup import check_cross_split_leakage, text_sha256

REPO_ROOT = Path(__file__).resolve().parents[1]
RAW_PUBLIC_DIR = Path(
    os.environ.get("SHUDDHO_RAW_PUBLIC_DIR")
    or str(REPO_ROOT / "data" / "imports" / "public_cache")
)
SEED = 20261213


def _load_runtime_words() -> set[str]:
    csv_path = REPO_ROOT / "data" / "runtime" / "lexicon" / "runtime_words.csv"
    words: set[str] = set()
    for line in csv_path.read_text(encoding="utf-8").splitlines()[1:]:
        parts = line.split(",")
        if parts:
            words.add(parts[0].strip())
    return words


def _make_record(
    *,
    rec_id: str,
    group_id: str,
    input_text: str,
    expected_corrected: str,
    expected_suggestions: list[dict],
    eval_category: str,
    source: str,
    mode: str = "standard",
    annotation_level: str = "suggestion",
    metadata: dict | None = None,
) -> dict:
    return {
        "id": rec_id,
        "schema_version": 2,
        "input": input_text,
        "expected_corrected": expected_corrected,
        "expected_suggestions": expected_suggestions,
        "mode": mode,
        "source": source,
        "group_id": group_id,
        "annotation_level": annotation_level,
        "metadata": {"eval_category": eval_category, **(metadata or {})},
    }


def _build_synthetic_pool(rng: random.Random) -> list[dict]:
    records: list[dict] = []
    subjects = [
        ("আমি", "যাই", "যায়", "খাই", "খায়", "পড়ি", "পড়ে", "লিখি", "লিখে", "করি", "করে"),
        ("তুমি", "যাও", "যায়", "খাও", "খায়", "পড়ো", "পড়ে", "লিখো", "লিখে", "করো", "করে"),
        ("আপনি", "যান", "যায়", "খান", "খায়", "পড়েন", "পড়ে", "লিখেন", "লিখে", "করেন", "করে"),
    ]
    objects = [
        "বই", "প্রতিবেদন", "চিঠি", "নোট", "গল্প", "কবিতা", "খসড়া", "তালিকা",
        "প্রবন্ধ", "বিবরণী", "পরিকল্পনা", "দলিলে", "অনুচ্ছেদ", "বার্তা", "সারাংশ",
        "পাঠ্য", "খবর", "প্রশ্ন", "উত্তর", "মতামত", "প্রস্তাব", "সংবাদ", "নথি", "তথ্য",
        "উদাহরণ", "ব্যাখ্যা", "মূল্যায়ন", "সমীক্ষা", "বিশ্লেষণ", "বিজ্ঞপ্তি",
    ]
    places = [
        "অফিসে", "বিশ্ববিদ্যালয়ে", "গ্রন্থাগারে", "ক্লাসে", "সম্মেলনে",
        "কর্মশালায়", "গবেষণাগারে", "বিদ্যালয়ে", "সচিবালয়ে", "আদালতে",
    ]
    times = ["সকালে", "দুপুরে", "বিকালে", "সন্ধ্যায়", "রাতে", "আজ", "গতকাল", "নিয়মিত", "দ্রুত", "মনোযোগ দিয়ে"]
    typos = [
        ("ব্যাকরণ", "ব্যকরণ"), ("পরিষ্কার", "পরিস্কার"), ("কৃতজ্ঞতা", "কৃতজ্ঞতাঁ"),
        ("আগামীকাল", "আগামিকাল"), ("শুদ্ধ", "শূদ্ধ"), ("বাংলাদেশ", "বাঙলাদেশ"),
        ("অবশ্যই", "অবস্যই"), ("সমস্যা", "সমষ্যা"), ("গুরুত্বপূর্ণ", "গুরুত্বপুর্ণ"),
        ("প্রয়োজন", "প্রয়জন"), ("স্বাগতম", "সাগতম"), ("নিরাপত্তা", "নিরাপত্বা"),
        ("শিক্ষার্থী", "শিক্ষার্থি"), ("অভিজ্ঞতা", "অভিজ্ঞতাঁ"), ("প্রতিষ্ঠান", "প্রতিস্টান"),
        ("বিশ্ববিদ্যালয়", "বিশ্ববিদ্যালয়ঁ"), ("সহযোগিতা", "সহযোগীতা"), ("দায়িত্ব", "দায়িত্ত্ব"),
        ("পরিবর্তন", "পড়িবর্তন"), ("ব্যবস্থাপনা", "ব্যাবস্থাপনা"),
    ]
    proper_nouns = ["রাকিব", "সাদিয়া", "তানভীর", "নুসরাত", "মাহমুদ", "ফারহানা", "আরিফ", "তাসনিম", "নাফিস", "শায়লা"]
    reduplications = ["ধীরে ধীরে", "মাঝে মাঝে", "দিন দিন", "রোজ রোজ", "বার বার", "আস্তে আস্তে", "মনে মনে", "এক এক"]
    mixed_terms = ["API", "dashboard", "PDF", "email", "review", "sprint", "deploy", "database", "frontend", "Python"]

    idx = 0

    # 1. Spelling errors (~260 synthetic + 140 BanglaSEC = ~400)
    for t_idx, (correct, wrong) in enumerate(typos):
        for p_idx in range(13):
            idx += 1
            time_w = times[(t_idx + p_idx) % len(times)]
            obj_w = objects[(t_idx * 3 + p_idx) % len(objects)]
            inp = f"{time_w} {obj_w} বিষয়ে {wrong} যাচাই করা হয়েছে।"
            corr = f"{time_w} {obj_w} বিষয়ে {correct} যাচাই করা হয়েছে।"
            records.append(_make_record(
                rec_id=f"step02-spell-{idx:04d}",
                group_id=f"syn-spell-{t_idx}-{p_idx}",
                input_text=inp,
                expected_corrected=corr,
                expected_suggestions=[{
                    "category": "spelling",
                    "subtype": "spelling_error",
                    "original_text": wrong,
                    "replacement": correct,
                    "safe_auto_apply": True,
                }],
                eval_category="spelling",
                source="synthetic_step02",
            ))

    # 2. Grammar errors (~200 synthetic + ~100 BanglaGEC = ~300)
    for s_idx, (pron, v1_ok, v1_bad, v2_ok, v2_bad, v3_ok, v3_bad, v4_ok, v4_bad, v5_ok, v5_bad) in enumerate(subjects):
        verb_pairs = [(v1_ok, v1_bad), (v2_ok, v2_bad), (v3_ok, v3_bad), (v4_ok, v4_bad), (v5_ok, v5_bad)]
        for v_idx, (v_ok, v_bad) in enumerate(verb_pairs):
            for p_idx in range(10):
                idx += 1
                place = places[(s_idx + v_idx + p_idx) % len(places)]
                time_w = times[(v_idx * 2 + p_idx) % len(times)]
                inp = f"{pron} {time_w} {place} কাজ {v_bad}।"
                corr = f"{pron} {time_w} {place} কাজ {v_ok}।"
                records.append(_make_record(
                    rec_id=f"step02-gram-{idx:04d}",
                    group_id=f"syn-gram-{s_idx}-{v_idx}-{p_idx}",
                    input_text=inp,
                    expected_corrected=corr,
                    expected_suggestions=[{
                        "category": "grammar",
                        "subtype": "pronoun_verb_mismatch",
                        "original_text": v_bad,
                        "replacement": v_ok,
                        "safe_auto_apply": True,
                    }],
                    eval_category="grammar",
                    source="synthetic_step02",
                ))
    # Repeated words (50)
    for r_idx in range(50):
        idx += 1
        noun = objects[r_idx % len(objects)]
        place = places[r_idx % len(places)]
        inp = f"{place} {noun} {noun} রাখা আছে।"
        corr = f"{place} {noun} রাখা আছে।"
        records.append(_make_record(
            rec_id=f"step02-repeat-{idx:04d}",
            group_id=f"syn-repeat-{r_idx}",
            input_text=inp,
            expected_corrected=corr,
            expected_suggestions=[{
                "category": "grammar",
                "subtype": "repeated_word",
                "original_text": f"{noun} {noun}",
                "replacement": noun,
                "safe_auto_apply": True,
            }],
            eval_category="grammar",
            source="synthetic_step02",
        ))

    # 3. Correct Bangla sentences (300 unique via mixed-radix indexing)
    clean_verbs = ["তৈরি করেন", "লিখেছেন", "পড়েছেন", "জমা দিয়েছেন", "পর্যালোচনা করেছেন", "প্রস্তুত করেছেন"]
    for c_idx in range(300):
        idx += 1
        name = proper_nouns[c_idx % len(proper_nouns)]
        place = places[(c_idx // len(proper_nouns)) % len(places)]
        obj_w = objects[(c_idx // (len(proper_nouns) * len(places))) % len(objects)]
        redup = reduplications[c_idx % len(reduplications)]
        verb = clean_verbs[(c_idx // 3) % len(clean_verbs)]
        if c_idx % 3 == 0:
            sent = f"{name} {redup} {place} {obj_w} {verb}।"
        elif c_idx % 3 == 1:
            sent = f"{times[c_idx % len(times)]} {place} {name} {obj_w} {verb}।"
        else:
            sent = f"{name} {place} {obj_w} সম্পর্কে {verb}।"
        records.append(_make_record(
            rec_id=f"step02-clean-{idx:04d}",
            group_id=f"syn-clean-{c_idx}",
            input_text=sent,
            expected_corrected=sent,
            expected_suggestions=[],
            eval_category="correct_bangla",
            source="synthetic_step02",
        ))

    # 4. Punctuation & spacing (150 unique)
    for p_idx in range(150):
        idx += 1
        name = proper_nouns[p_idx % len(proper_nouns)]
        obj_w = objects[(p_idx // len(proper_nouns)) % len(objects)]
        place = places[(p_idx // 3) % len(places)]
        if p_idx % 3 == 0:
            inp = f"{name}  {place} {obj_w} লিখেছেন।"
            corr = f"{name} {place} {obj_w} লিখেছেন।"
            sugs = [{"category": "spacing", "subtype": "extra_whitespace", "original_text": "  ", "replacement": " ", "safe_auto_apply": True}]
        elif p_idx % 3 == 1:
            inp = f"{name} {place} {obj_w} লিখেছেন  ।"
            corr = f"{name} {place} {obj_w} লিখেছেন।"
            sugs = [{"category": "spacing", "subtype": "space_before_punctuation", "original_text": "  ।", "replacement": "।", "safe_auto_apply": True}]
        else:
            inp = f"{name} {place} {obj_w} লিখেছেন।।"
            corr = f"{name} {place} {obj_w} লিখেছেন।"
            sugs = [{"category": "punctuation", "subtype": "duplicate_punctuation", "original_text": "।।", "replacement": "।", "safe_auto_apply": True}]
        records.append(_make_record(
            rec_id=f"step02-punc-{idx:04d}",
            group_id=f"syn-punc-{p_idx}",
            input_text=inp,
            expected_corrected=corr,
            expected_suggestions=sugs,
            eval_category="punctuation_spacing",
            source="synthetic_step02",
        ))

    # 5. Formal & literary register (100 unique)
    formal_pairs = [
        ("প্লিজ", "দয়া করে"), ("হেল্প", "সহায়তা"), ("চেক", "যাচাই"),
        ("রেডি", "প্রস্তুত"), ("সাবমিট", "জমা"),
    ]
    for f_idx in range(100):
        idx += 1
        casual, formal = formal_pairs[f_idx % len(formal_pairs)]
        obj_w = objects[(f_idx // len(formal_pairs)) % len(objects)]
        place = places[(f_idx // (len(formal_pairs) * 5)) % len(places)]
        name = proper_nouns[f_idx % len(proper_nouns)]
        inp = f"{name}, {place} {obj_w} {casual} করুন।"
        corr = f"{name}, {place} {obj_w} {formal} করুন।"
        records.append(_make_record(
            rec_id=f"step02-formal-{idx:04d}",
            group_id=f"syn-formal-{f_idx}",
            input_text=inp,
            expected_corrected=corr,
            expected_suggestions=[{
                "category": "register",
                "subtype": "informal_register",
                "original_text": casual,
                "replacement": formal,
                "safe_auto_apply": False,
            }],
            eval_category="formal_literary",
            source="synthetic_step02",
            mode="formal",
            annotation_level="sentence",
        ))

    # 6. Bangla-English mixed (100 unique)
    for m_idx in range(100):
        idx += 1
        term = mixed_terms[m_idx % len(mixed_terms)]
        name = proper_nouns[(m_idx // len(mixed_terms)) % len(proper_nouns)]
        place = places[(m_idx // 2) % len(places)]
        obj_w = objects[m_idx % len(objects)]
        if m_idx % 2 == 0:
            sent = f"{name} {place} {term} ব্যবহার করে {obj_w} সম্পন্ন করেছেন।"
            sugs = []
            corr = sent
        else:
            sent = f"{name}  {place} {term} আপডেট করেছেন।"
            corr = f"{name} {place} {term} আপডেট করেছেন।"
            sugs = [{"category": "spacing", "subtype": "extra_whitespace", "original_text": "  ", "replacement": " ", "safe_auto_apply": True}]
        records.append(_make_record(
            rec_id=f"step02-mixed-{idx:04d}",
            group_id=f"syn-mixed-{m_idx}",
            input_text=sent,
            expected_corrected=corr,
            expected_suggestions=sugs,
            eval_category="bangla_english_mixed",
            source="synthetic_step02",
        ))

    # 7. Unicode & complex text (emoji, ZWJ/ZWNJ, split vowels, invisible chars) (100 unique)
    for u_idx in range(100):
        idx += 1
        name = proper_nouns[u_idx % len(proper_nouns)]
        obj_w = objects[(u_idx // len(proper_nouns)) % len(objects)]
        place = places[(u_idx // 4) % len(places)]
        if u_idx % 4 == 0:
            sent = f"😊 {name} {place} র\u200D্যাকার ও শ\u200Cব্দ দিয়ে {obj_w} লিখেছেন।"
            corr = sent
            sugs = []
        elif u_idx % 4 == 1:
            sent = f"🌟 {name} {place} ক\u09C7\u09BEথায়  {obj_w} রেখেছেন?"
            corr = f"🌟 {name} {place} ক\u09C7\u09BEথায় {obj_w} রেখেছেন?"
            sugs = [{"category": "spacing", "subtype": "extra_whitespace", "original_text": "  ", "replacement": " ", "safe_auto_apply": True}]
        elif u_idx % 4 == 2:
            sent = f"{name}\u200B {place} ভালো  {obj_w} পড়েন।"
            corr = f"{name}\u200B {place} ভালো {obj_w} পড়েন।"
            sugs = [{"category": "spacing", "subtype": "extra_whitespace", "original_text": "  ", "replacement": " ", "safe_auto_apply": True}]
        else:
            sent = f"📌 ড\u09BEক্তার {name} {place} ব\u09A1\u09BC সুন্দর {obj_w} প\u09A1\u09BCেন।"
            corr = sent
            sugs = []
        records.append(_make_record(
            rec_id=f"step02-unicode-{idx:04d}",
            group_id=f"syn-unicode-{u_idx}",
            input_text=sent,
            expected_corrected=corr,
            expected_suggestions=sugs,
            eval_category="unicode_complex",
            source="synthetic_step02",
        ))

    # 8. Professional writing (50 unique)
    for pr_idx in range(50):
        idx += 1
        name = proper_nouns[pr_idx % len(proper_nouns)]
        obj_w = objects[(pr_idx // len(proper_nouns)) % len(objects)]
        place = places[(pr_idx // 5) % len(places)]
        sent = f"সম্মানিত {name}, অনুগ্রহ করে {place} আগামী সপ্তাহের মধ্যে {obj_w} চূড়ান্ত অনুমোদনের জন্য প্রেরণ করুন।"
        records.append(_make_record(
            rec_id=f"step02-prof-{idx:04d}",
            group_id=f"syn-prof-{pr_idx}",
            input_text=sent,
            expected_corrected=sent,
            expected_suggestions=[],
            eval_category="professional_writing",
            source="synthetic_step02",
        ))

    return records


def _build_public_records(runtime_words: set[str]) -> list[dict]:
    records: list[dict] = []
    # 1. BanglaSEC (MIT) - filtered to real runtime_words >= 3 chars
    seen_words: set[str] = set()
    sec_count = 0
    for fname in ["banglasec_validation_400.jsonl", "banglasec_test_400.jsonl"]:
        path = RAW_PUBLIC_DIR / fname
        if not path.exists():
            continue
        for line in path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            row = json.loads(line)
            word = str(row.get("Word") or "").strip()
            err = str(row.get("Error") or "").strip()
            if not word or not err or word == err or len(word) < 3 or " " in word or " " in err:
                continue
            if word not in runtime_words or err in runtime_words or word in seen_words:
                continue
            seen_words.add(word)
            sec_count += 1
            inp = f"বাক্যটিতে {err} শব্দটি লেখা হয়েছে।"
            corr = f"বাক্যটিতে {word} শব্দটি লেখা হয়েছে।"
            records.append(_make_record(
                rec_id=f"banglasec-{sec_count:04d}",
                group_id=f"banglasec-{word}",
                input_text=inp,
                expected_corrected=corr,
                expected_suggestions=[{
                    "category": "spelling",
                    "subtype": "spelling_error",
                    "original_text": err,
                    "replacement": word,
                    "safe_auto_apply": True,
                }],
                eval_category="spelling",
                source="banglasec_mit",
                metadata={"original_error_type": row.get("ErrorType"), "license": "MIT"},
            ))
            if sec_count >= 140:
                break
        if sec_count >= 140:
            break

    # 2. BanglaGEC (CC-BY-4.0) - sentence-level GEC pairs
    gec_count = 0
    for fname in ["banglagec_validation_500.jsonl", "banglagec_test_500.jsonl"]:
        path = RAW_PUBLIC_DIR / fname
        if not path.exists():
            continue
        for line in path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            row = json.loads(line)
            corr = str(row.get("Correct") or "").strip()
            err = str(row.get("Erroneous") or "").strip()
            if not corr or not err or corr == err or len(err) < 12:
                continue
            gec_count += 1
            records.append(_make_record(
                rec_id=f"banglagec-{gec_count:04d}",
                group_id=f"banglagec-{text_sha256(err)[:12]}",
                input_text=err,
                expected_corrected=corr,
                expected_suggestions=[],
                eval_category="grammar",
                source="banglagec_cc_by_4",
                annotation_level="sentence",
                metadata={"original_error_type": row.get("ErrorType"), "license": "CC-BY-4.0"},
            ))
            if gec_count >= 350:
                break
        if gec_count >= 350:
            break

    return records


def main() -> None:
    rng = random.Random(SEED)
    runtime_words = _load_runtime_words()
    gold_examples = load_gold_examples(REPO_ROOT / "data" / "datasets" / "human_gold" / "shuddho_gold_v1.jsonl")
    gold_hashes = {text_sha256(ex.input) for ex in gold_examples}

    all_candidates = _build_synthetic_pool(rng) + _build_public_records(runtime_words)
    deduped: list[dict] = []
    seen_hashes: set[str] = set(gold_hashes)
    for rec in all_candidates:
        h = text_sha256(rec["input"])
        if h in seen_hashes:
            continue
        seen_hashes.add(h)
        deduped.append(rec)

    # Group by group_id and deterministically split 60% dev / 40% held_out (targeting >=900 dev, >=600 held_out)
    dev_records: list[dict] = []
    held_out_records: list[dict] = []
    for rec in deduped:
        digest = hashlib.sha256(f"step02-split-v1:{rec['group_id']}".encode("utf-8")).digest()
        bucket = int.from_bytes(digest[:8], "big") % 100
        if bucket < 60:
            rec["split"] = "development"
            dev_records.append(rec)
        else:
            rec["split"] = "held_out"
            held_out_records.append(rec)

    dev_dir = REPO_ROOT / "data" / "datasets" / "development"
    held_dir = REPO_ROOT / "data" / "datasets" / "held_out"
    prov_dir = REPO_ROOT / "data" / "provenance"
    for d in (dev_dir, held_dir, prov_dir):
        d.mkdir(parents=True, exist_ok=True)

    dev_path = dev_dir / "shuddho_dev_v1.jsonl"
    held_path = held_dir / "shuddho_held_out_v1.jsonl"
    dev_path.write_text("\n".join(json.dumps(r, ensure_ascii=False) for r in dev_records) + "\n", encoding="utf-8")
    held_path.write_text("\n".join(json.dumps(r, ensure_ascii=False) for r in held_out_records) + "\n", encoding="utf-8")

    # Validate & check leakage
    dev_ex = load_gold_examples(dev_path, default_source="development")
    held_ex = load_gold_examples(held_path, default_source="held_out")
    schema_errors = validate_examples(dev_ex) + validate_examples(held_ex)
    leak_report = check_cross_split_leakage({"human_gold": gold_examples, "development": dev_ex, "held_out": held_ex})
    assert not schema_errors, f"Schema errors: {schema_errors[:5]}"
    assert leak_report["leak_free"], f"Leakage detected: {leak_report}"

    manifest = {
        "schema_version": 2,
        "seed": SEED,
        "splits": {
            "human_gold": {"count": len(gold_examples)},
            "development": {
                "count": len(dev_records),
                "sha256": hashlib.sha256(dev_path.read_bytes()).hexdigest(),
                "by_category": dict(Counter(r["metadata"]["eval_category"] for r in dev_records)),
                "by_source": dict(Counter(r["source"] for r in dev_records)),
            },
            "held_out": {
                "count": len(held_records := held_out_records),
                "sha256": hashlib.sha256(held_path.read_bytes()).hexdigest(),
                "by_category": dict(Counter(r["metadata"]["eval_category"] for r in held_records)),
                "by_source": dict(Counter(r["source"] for r in held_records)),
            },
        },
        "leakage_check": leak_report,
    }
    (prov_dir / "step02_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (prov_dir / "sources.json").write_text(json.dumps({
        "sources": [
            {
                "source_id": "human_gold",
                "origin": "human_curated",
                "license": "repository-owned",
                "path": "data/datasets/human_gold/shuddho_gold_v1.jsonl",
            },
            {
                "source_id": "banglagec_cc_by_4",
                "origin": "public_human_gec",
                "url": "https://huggingface.co/datasets/nahid-hub/BanglaGEC",
                "revision": "e3cde211333810f688d1f95e5140cdb2962d3562",
                "license": "CC-BY-4.0",
                "annotation_level": "sentence",
            },
            {
                "source_id": "banglasec_mit",
                "origin": "public_spelling_corpus",
                "url": "https://huggingface.co/datasets/mehedihasanbijoy/BanglaSEC",
                "revision": "78e287a8f3752c21fa769b8535875eabb39359fc",
                "license": "MIT",
                "annotation_level": "suggestion",
            },
            {
                "source_id": "synthetic_step02",
                "origin": "deterministic_synthetic",
                "license": "repository-owned",
                "seed": SEED,
            },
        ],
        "excluded_sources": [
            {
                "source_id": "vaiyakarana",
                "url": "https://github.com/Bangla-iitk/Vaiyakarana",
                "reason": "Non-commercial license; incompatible with commercial product redistribution.",
            }
        ],
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
