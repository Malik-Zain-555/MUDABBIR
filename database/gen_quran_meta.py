"""Generate frontend/src/data/quranMeta.js (Parah/Juz and Ruku boundaries).

Sources (download each into its own empty folder; they are data only):
  1. Tanzil metadata: https://tanzil.net/res/text/metadata/quran-data.xml
  2. quran.com API v4, every page of
     https://api.quran.com/api/v4/verses/by_chapter/{1..114}?per_page=50&page={p}&fields=ruku_number,juz_number
     saved as <qc_dir>/{surah}_{page}.json

Usage (from database/):
  python -I -X utf8 gen_quran_meta.py <quran-data.xml> data/surah.csv data/ayat.csv       ../frontend/src/data/quranMeta.js <qc_dir>

Every boundary comes from the Tanzil XML and is cross-checked against the
project's own CSVs. Any mismatch aborts without writing the output.
"""
import csv
import sys
import xml.etree.ElementTree as ET

xml_path, surah_csv, ayat_csv, out_path, qc_dir = sys.argv[1:6]
import glob, json, os

# Traditional (South Asian) Parah names, checked below against the opening
# words of each Juz in ayat.csv.
JUZ_NAMES = [
    ("الم", "Alif Lam Meem"),
    ("سيقول", "Sayaqool"),
    ("تلك الرسل", "Tilkar Rusul"),
    ("لن تنالوا", "Lan Tanaloo"),
    ("والمحصنات", "Wal Mohsanat"),
    ("لا يحب الله", "La Yuhibbullah"),
    ("وإذا سمعوا", "Wa Iza Samiu"),
    ("ولو أننا", "Wa Lau Annana"),
    ("قال الملأ", "Qalal Malao"),
    ("واعلموا", "Wa A'lamu"),
    ("يعتذرون", "Yatazeroon"),
    ("وما من دابة", "Wa Mamin Daabbah"),
    ("وما أبرئ", "Wa Ma Ubrioo"),
    ("ربما", "Rubama"),
    ("سبحان الذي", "Subhanallazi"),
    ("قال ألم", "Qal Alam"),
    ("اقترب", "Iqtaraba"),
    ("قد أفلح", "Qad Aflaha"),
    ("وقال الذين", "Wa Qalallazina"),
    ("أمن خلق", "A'man Khalaq"),
    ("اتل ما أوحي", "Utlu Ma Oohi"),
    ("ومن يقنت", "Wa Manyaqnut"),
    ("وما لي", "Wa Mali"),
    ("فمن أظلم", "Faman Azlam"),
    ("إليه يرد", "Elahe Yuruddo"),
    ("حم", "Ha Meem"),
    ("قال فما خطبكم", "Qala Fama Khatbukum"),
    ("قد سمع الله", "Qad Sami Allah"),
    ("تبارك الذي", "Tabarakallazi"),
    ("عم", "Amma"),
]

root = ET.parse(xml_path).getroot()
suras = root.find("suras").findall("sura")
juzs = root.find("juzs").findall("juz")
rukus = root.find("rukus").findall("ruku")

assert len(suras) == 114, len(suras)
assert len(juzs) == 30, len(juzs)
assert len(rukus) == 556, len(rukus)
assert len(JUZ_NAMES) == 30

# Project data
with open(surah_csv, encoding="utf-8") as f:
    surah_rows = {int(r["surah_id"]): r for r in csv.DictReader(f)}
with open(ayat_csv, encoding="utf-8") as f:
    ayat = {(int(r["surah_id"]), int(r["ayat_number"])): r["arabic_text"] for r in csv.DictReader(f)}
assert len(surah_rows) == 114
assert len(ayat) == 6236, len(ayat)

# Ayah counts: Tanzil vs surah.csv vs ayat.csv
for s in suras:
    i, n = int(s.get("index")), int(s.get("ayas"))
    assert int(surah_rows[i]["total_ayat"]) == n, (i, "total_ayat", surah_rows[i]["total_ayat"], n)
    assert sum(1 for (si, _) in ayat if si == i) == n, (i, "ayat.csv count")

def key(e):
    return (int(e.get("sura")), int(e.get("aya")))

# Juz starts
juz_starts = []
for idx, j in enumerate(juzs, 1):
    assert int(j.get("index")) == idx
    juz_starts.append(key(j))
assert juz_starts[0] == (1, 1)
assert all(a < b for a, b in zip(juz_starts, juz_starts[1:])), "juz not increasing"
for k in juz_starts:
    assert k in ayat, ("juz start missing", k)

# Ruku starts. Tanzil lists 556 rukus; the Indo-Pak mushaf (and our
# surah.csv, and quran.com) has 558. Use quran.com's per-verse ruku_number
# and require it to equal Tanzil's list plus exactly those extra starts.
tanzil_rukus = []
for idx, r in enumerate(rukus, 1):
    assert int(r.get("index")) == idx
    tanzil_rukus.append(key(r))
verses = []
for f in glob.glob(os.path.join(qc_dir, "*.json")):
    verses += json.load(open(f, encoding="utf-8"))["verses"]
verses.sort(key=lambda v: tuple(map(int, v["verse_key"].split(":"))))
assert len(verses) == 6236, len(verses)
assert [tuple(map(int, v["verse_key"].split(":"))) for v in verses] == sorted(ayat), "verse keys differ"
ruku_starts, qc_juz, prev_r, prev_j = [], [], None, None
for v in verses:
    k = tuple(map(int, v["verse_key"].split(":")))
    if v["ruku_number"] != prev_r:
        assert prev_r is None or v["ruku_number"] == prev_r + 1, (k, "ruku jump")
        ruku_starts.append(k); prev_r = v["ruku_number"]
    if v["juz_number"] != prev_j:
        qc_juz.append(k); prev_j = v["juz_number"]
assert qc_juz == juz_starts, ("juz differ between Tanzil and quran.com", qc_juz, juz_starts)
extra = sorted(set(ruku_starts) - set(tanzil_rukus))
missing = sorted(set(tanzil_rukus) - set(ruku_starts))
print("ruku: quran.com", len(ruku_starts), "tanzil", len(tanzil_rukus), "extra", extra, "missing", missing)
# Surah 26: Tanzil starts two rukus one ayah late (26:53, 26:70); 26:52
# ("And We inspired to Moses...") and 26:69 ("And recite to them the news of
# Abraham") open the sections, and 26:70 ("When he said...") continues 26:69.
assert missing == [(26, 53), (26, 70)], missing
assert extra == [(26, 52), (26, 69), (28, 83), (31, 31)], extra
assert len(ruku_starts) == 558
per_surah = {}
for s, a in ruku_starts:
    per_surah[s] = per_surah.get(s, 0) + 1
for i in range(1, 115):
    assert per_surah.get(i, 0) == int(surah_rows[i]["total_rukuhaat"]), (i, per_surah.get(i), surah_rows[i]["total_rukuhaat"])
    assert (i, 1) in ruku_starts, ("surah does not start a ruku", i)

# Show the opening words for a manual name check
import unicodedata
def bare(t):
    return "".join(c for c in unicodedata.normalize("NFD", t) if not unicodedata.combining(c))
for idx, (s, a) in enumerate(juz_starts, 1):
    words = " ".join(bare(ayat[(s, a)]).split()[:4])
    print(f"{idx:2} {s}:{a:<4} name={JUZ_NAMES[idx-1][0]!s:14} text={words}")

def js_pairs(pairs, per_line=10):
    items = [f"[{s},{a}]" for s, a in pairs]
    lines = [", ".join(items[i:i + per_line]) for i in range(0, len(items), per_line)]
    return "[\n  " + ",\n  ".join(lines) + ",\n]"

names_js = "[\n" + "".join(f'  {{ ar: "{ar}", en: "{en}" }},\n' for ar, en in JUZ_NAMES) + "]"

out = f"""// GENERATED FILE: do not edit by hand.
// Sources: Tanzil Quran metadata (https://tanzil.net/res/text/metadata/quran-data.xml,
// (C) Tanzil.info, CC BY) and the quran.com API v4 (verse ruku_number / juz_number).
// Juz starts are identical in both. Rukus follow the Indo-Pak count (558):
// Tanzil's 556 plus 28:83 and 31:31, with
// Surah 26 rukus starting at 26:52 and 26:69 (Tanzil: 26:53, 26:70). All counts were validated against
// database/data/surah.csv (totalAyaat, totalRukuhaat) and ayat.csv.

// Start [surah, ayah] of Parah (Juz) 1..30.
export const JUZ = {js_pairs(juz_starts)};

// Traditional (Indo-Pak) Parah names. Boundaries above are the Madani ones
// both sources agree on; for Parah 4, 7, 11, 14, 20, 21 and 23 the Indo-Pak
// split (and so the name's opening words) is an ayah or a few earlier/later.
export const JUZ_NAMES = {names_js};

// Start [surah, ayah] of all 558 rukus (Indo-Pak count), in Mushaf order.
export const RUKU_STARTS = {js_pairs(ruku_starts)};

const cmp = (s1, a1, s2, a2) => (s1 - s2) || (a1 - a2);

// Parah (1..30) that contains surah:ayah.
export function juzOf(s, a) {{
  let lo = 0;
  let hi = JUZ.length - 1;
  while (lo < hi) {{
    const mid = (lo + hi + 1) >> 1;
    if (cmp(JUZ[mid][0], JUZ[mid][1], s, a) <= 0) lo = mid;
    else hi = mid - 1;
  }}
  return lo + 1;
}}

const RUKU_BY_SURAH = {{}};
for (const [s, a] of RUKU_STARTS) (RUKU_BY_SURAH[s] ||= []).push(a);

// Ruku number inside its surah (1-based) for surah:ayah.
export function rukuOf(s, a) {{
  const starts = RUKU_BY_SURAH[s] || [1];
  let n = 1;
  for (let i = 0; i < starts.length; i += 1) if (starts[i] <= a) n = i + 1;
  return n;
}}

export const rukuCount = (s) => (RUKU_BY_SURAH[s] || []).length;

// Inclusive range of Parah p (1..30), as [surah, ayah] pairs. The last ayah
// needs the surah lengths, so `ayatBySurah` is the /api/all ayats map.
export function juzRange(p, ayatBySurah) {{
  const start = JUZ[p - 1];
  if (p < 30) {{
    const [ns, na] = JUZ[p];
    if (na > 1) return {{ start, end: [ns, na - 1] }};
    const prev = ns - 1;
    return {{ start, end: [prev, (ayatBySurah[prev] || []).length] }};
  }}
  return {{ start, end: [114, (ayatBySurah[114] || []).length] }};
}}

// Ayat of Parah p split per surah: [{{ surah, ayahs: [[n, text], ...] }}].
export function juzSurahSegments(p, ayatBySurah) {{
  const [s1, a1] = JUZ[p - 1];
  const next = p < 30 ? JUZ[p] : [115, 1];
  const segments = [];
  for (let s = s1; s <= Math.min(next[0], 114); s += 1) {{
    const ayahs = (ayatBySurah[s] || []).filter(
      ([n]) => cmp(s, n, s1, a1) >= 0 && cmp(s, n, next[0], next[1]) < 0
    );
    if (ayahs.length) segments.push({{ surah: s, ayahs }});
  }}
  return segments;
}}
"""

with open(out_path, "w", encoding="utf-8", newline="\n") as f:
    f.write(out)
print("OK: 30 juz, 558 rukus, 114 surahs validated ->", out_path)
