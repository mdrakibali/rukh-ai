"""Typography shared by Coworker document renderers."""

RTL_LANGUAGES = {"ar", "fa", "he", "ur", "ps", "dv"}


def font_for(language: str) -> str:
    root = language.split("-")[0].lower()
    return {"bn": "Noto Sans Bengali", "hi": "Noto Sans Devanagari", "ar": "Noto Sans Arabic",
            "fa": "Noto Sans Arabic", "ur": "Noto Sans Arabic", "he": "Noto Sans Hebrew",
            "zh": "Noto Sans CJK SC", "ja": "Noto Sans CJK JP", "ko": "Noto Sans CJK KR"}.get(root, "Noto Sans")
