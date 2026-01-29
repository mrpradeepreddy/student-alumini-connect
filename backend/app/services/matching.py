from __future__ import annotations

import math
import re


def _tokenize(text: str | None) -> set[str]:
    if not text:
        return set()
    tokens = re.findall(r"[a-zA-Z0-9\+#\.]{2,}", text.lower())
    return set(tokens)


def simple_similarity(student_text: str | None, alumni_text: str | None) -> float:
    s = _tokenize(student_text)
    a = _tokenize(alumni_text)
    if not s and not a:
        return 0.0
    inter = len(s & a)
    denom = math.sqrt(len(s) * len(a)) if s and a else max(len(s), len(a))
    return float(inter / denom) if denom else 0.0







