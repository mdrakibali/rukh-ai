from concurrent.futures import ThreadPoolExecutor

from services.analysis.shuddho_analysis import incremental_cache
from services.analysis.shuddho_analysis.incremental_cache import ContentHashCache


def test_review_cache_expires_and_evicts_least_recently_used(monkeypatch):
    now = 0.0
    monkeypatch.setattr(incremental_cache.time, "monotonic", lambda: now)
    cache = ContentHashCache[dict](max_entries=2, ttl_seconds=60)
    cache.set("first", {"suggestions": [{"text": "first"}]})
    cache.set("second", {"suggestions": []})
    assert cache.get("first") is not None
    cache.set("third", {"suggestions": []})
    assert cache.get("second") is None
    now = 2.0
    assert cache.get("first", ttl_seconds=1) is None
    cache.clear()
    assert cache.get("third") is None


def test_concurrent_reads_writes_and_clears_keep_review_values_isolated():
    cache = ContentHashCache[dict](max_entries=8)

    def write(index: int) -> None:
        key = str(index)
        value = {"suggestions": [{"index": index}]}
        cache.set(key, value)
        value["suggestions"][0]["index"] = -1
        current = cache.get(key)
        # Other threads can evict or clear the entry before this read.
        if current is not None:
            assert current == {"suggestions": [{"index": index}]}
        if index % 17 == 0:
            cache.clear()

    with ThreadPoolExecutor(max_workers=8) as pool:
        list(pool.map(write, range(250)))

    assert sum(cache.get(str(index)) is not None for index in range(250)) <= 8
