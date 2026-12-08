"""Export the Quran API data to static JSON files for the frontend.

The reader loads these from the frontend's own host (a CDN that never sleeps)
instead of waiting for the backend to wake up. The files have the same shape
as the API responses:

    frontend/public/quran/all.json        == GET /api/all
    frontend/public/quran/tr/{n}.json     == GET /api/sur/{n}/translations

Run from backend/ (uses the same .env as the app) and commit the output:

    uv run python export_quran_static.py

Re-run only when the Quran tables are reloaded.
"""

import json
from pathlib import Path

from main import load_all_quran, load_surah_translations, pool

OUT = Path(__file__).resolve().parent.parent / "frontend" / "public" / "quran"


def write_json(path: Path, data) -> int:
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    path.write_text(text, encoding="utf-8", newline="\n")
    return len(text.encode("utf-8"))


def main():
    (OUT / "tr").mkdir(parents=True, exist_ok=True)

    data = load_all_quran()
    surah_count = len(data["surahs"])
    ayah_count = sum(len(a) for a in data["ayats"].values())
    if surah_count != 114 or ayah_count != 6235 or not data["bismillah"]:
        raise SystemExit(f"Unexpected data: {surah_count} surahs, {ayah_count} ayat")

    size = write_json(OUT / "all.json", data)
    print(f"all.json: {surah_count} surahs, {ayah_count} ayat, {size / 1024:.0f} KB")

    total = 0
    for n in range(1, 115):
        tr = load_surah_translations(n)
        expected = len(data["ayats"][n])
        if len(tr["translations"]) != expected:
            raise SystemExit(f"Surah {n}: {len(tr['translations'])} translations, expected {expected}")
        total += write_json(OUT / "tr" / f"{n}.json", tr)
    print(f"tr/1..114.json: {total / 1024:.0f} KB")

    pool.close()


if __name__ == "__main__":
    main()
