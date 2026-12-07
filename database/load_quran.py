"""
load_quran.py - fills the Mudabbir v5 Quran tables SUR and AYAAT in the
local Oracle 26ai Free database from the CSV files in data/.

Before running:
    1. Run 00_setup.sql (as SYS) and 01_quran_core.sql (as mudabbir).
    2. pip install oracledb
Run (from inside this folder):
    python load_quran.py --check    -> only reads and checks the CSV files
    python load_quran.py            -> loads into Oracle (asks for the password)

Connection: user mudabbir at localhost:1521/FREEPDB1. Override with the
environment variables DB_USER, DB_DSN and DB_PASSWORD if yours differ.

Safe to run again: it empties AYAAT and SUR first, then reloads them.
(If 02_mudabbir_schema_v5.sql has already been run, that still works as
long as SUBJECT_AYAAT and AYAT_QUESTIONS are empty.)

Where each column comes from:
    SUR.surahNumber, surahNameEng, surahName, nameMeaning, totalAyaat,
        totalRukuhaat                           <- data/surah.csv
    SUR.revelationPeriod                        <- surah.csv revelation_place
                                                   (Makkah -> MAKKI, Madinah -> MADANI)
    AYAAT.ayatId, surahNumber, ayatNumber, arabicText <- data/ayat.csv
    AYAAT.tarteebeMushaf                        <- position 1..6236 in Mushaf order
    AYAAT.translation    (Urdu)                 <- translation.csv, translator 4 (Jalandhry)
    AYAAT.translationEng (English)              <- translation.csv, translator 1 (Saheeh International)
"""
import csv
import getpass
import os
import sys
from pathlib import Path

HERE = Path(__file__).parent

DB_USER = os.getenv("DB_USER", "mudabbir")
DB_DSN = os.getenv("DB_DSN", "localhost:1521/FREEPDB1")   # host:port/service name

URDU_TRANSLATOR = 4      # Fateh Muhammad Jalandhry (5 = Maududi)
ENGLISH_TRANSLATOR = 1   # Saheeh International (2 = Yusuf Ali, 3 = Pickthall)

PERIOD = {"Makkah": "MAKKI", "Madinah": "MADANI"}
EXPECTED = {"sur": 114, "ayaat": 6236}
TOTAL_RUKUHAAT = 558


def read_csv(name):
    with open(HERE / "data" / name, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def load_files():
    """Build the SUR and AYAAT rows; stop with a clear message on bad data."""
    sur = []
    for r in read_csv("surah.csv"):
        if r["revelation_place"] not in PERIOD:
            sys.exit(f"surah.csv: unknown revelation_place {r['revelation_place']!r} for surah {r['surah_id']}")
        sur.append((
            int(r["surah_id"]), r["name_arabic"], r["name_english"], r["name_meaning"] or None,
            PERIOD[r["revelation_place"]], int(r["total_rukuhaat"]), int(r["total_ayat"]),
        ))

    urdu, english = {}, {}
    for r in read_csv("translation.csv"):
        translator = int(r["translator_id"])
        if translator == URDU_TRANSLATOR:
            urdu[int(r["ayat_id"])] = r["translation_text"]
        elif translator == ENGLISH_TRANSLATOR:
            english[int(r["ayat_id"])] = r["translation_text"]

    ayat_rows = sorted(read_csv("ayat.csv"), key=lambda r: (int(r["surah_id"]), int(r["ayat_number"])))
    ayaat = []
    for mushaf_position, r in enumerate(ayat_rows, start=1):
        ayat_id = int(r["ayat_id"])
        ayaat.append((
            ayat_id, int(r["ayat_number"]), int(r["surah_id"]), mushaf_position,
            r["arabic_text"], urdu.get(ayat_id), english.get(ayat_id),
        ))
    return {"sur": sur, "ayaat": ayaat}


def check_files(data):
    problems = []
    for table, rows in data.items():
        ok = len(rows) == EXPECTED[table]
        print(f"  {table:6} {len(rows):>5} rows (expected {EXPECTED[table]})  {'OK' if ok else 'WRONG'}")
        if not ok:
            problems.append(f"{table} row count")

    sur, ayaat = data["sur"], data["ayaat"]
    per_surah = {}
    for ayat_id, ayat_no, surah_no, *_ in ayaat:
        per_surah[surah_no] = per_surah.get(surah_no, 0) + 1
        if ayat_id != surah_no * 1000 + ayat_no:
            problems.append(f"ayatId {ayat_id} is not surahNumber * 1000 + ayatNumber")
    for surah_no, *_, rukus, total_ayaat in sur:
        if per_surah.get(surah_no) != total_ayaat:
            problems.append(f"surah {surah_no}: totalAyaat {total_ayaat} but ayat.csv has {per_surah.get(surah_no)}")
    rukus = sum(row[5] for row in sur)
    print(f"  rukus  {rukus:>5} total  (expected {TOTAL_RUKUHAAT})  {'OK' if rukus == TOTAL_RUKUHAAT else 'WRONG'}")
    if rukus != TOTAL_RUKUHAAT:
        problems.append("totalRukuhaat sum")
    missing_ur = sum(1 for row in ayaat if row[5] is None)
    missing_en = sum(1 for row in ayaat if row[6] is None)
    print(f"  missing translations: Urdu {missing_ur}, English {missing_en}  {'OK' if not missing_ur + missing_en else 'WRONG'}")
    if missing_ur or missing_en:
        problems.append("missing translations")

    if problems:
        sys.exit("CSV check failed - stopping:\n  " + "\n  ".join(problems[:20]))


def read_and_check():
    """Read the CSVs and stop on bad data. Shared with load_quran_cloud.py."""
    data = load_files()
    print("Checking CSV files...")
    check_files(data)
    return data


def load_into(conn, data):
    """Empty and refill SUR and AYAAT on an open connection, then print the
    counts. Shared with load_quran_cloud.py, so both write the same columns."""
    import oracledb

    cur = conn.cursor()

    # Empty the tables (child first) so the script can be re-run
    cur.execute("DELETE FROM ayaat")
    cur.execute("DELETE FROM sur")

    num = oracledb.DB_TYPE_NUMBER

    cur.setinputsizes(num, 60, 60, 100, 10, num, num)
    cur.executemany(
        "INSERT INTO sur (surahNumber, surahName, surahNameEng, nameMeaning, "
        "revelationPeriod, totalRukuhaat, totalAyaat) "
        "VALUES (:1, :2, :3, :4, :5, :6, :7)",
        data["sur"],
    )

    cur.setinputsizes(num, num, num, num, 4000, 4000, 4000)
    cur.executemany(
        "INSERT INTO ayaat (ayatId, ayatNumber, surahNumber, tarteebeMushaf, "
        "arabicText, translation, translationEng) "
        "VALUES (:1, :2, :3, :4, :5, :6, :7)",
        data["ayaat"],
    )

    conn.commit()

    print("Loaded. Counts in the database:")
    ok = True
    for table in ("sur", "ayaat"):
        cur.execute(f"SELECT COUNT(*) FROM {table}")
        n = cur.fetchone()[0]
        ok &= n == EXPECTED[table]
        print(f"  {table:6} {n:>5}  {'OK' if n == EXPECTED[table] else 'WRONG'}")
    cur.execute("SELECT COUNT(translation), COUNT(translationEng) FROM ayaat")
    ur, en = cur.fetchone()
    cur.execute("SELECT SUM(totalRukuhaat) FROM sur")
    rukus = cur.fetchone()[0]
    ok &= ur == en == EXPECTED["ayaat"] and rukus == TOTAL_RUKUHAAT
    print(f"  translations: Urdu {ur}, English {en}; rukus {rukus}  {'OK' if ok else 'WRONG'}")
    return ok


def main():
    data = read_and_check()
    if "--check" in sys.argv:
        print("Files look good. (No database was touched.)")
        return

    import oracledb

    password = os.getenv("DB_PASSWORD") or getpass.getpass(f"Password for {DB_USER}@{DB_DSN}: ")
    conn = oracledb.connect(user=DB_USER, password=password, dsn=DB_DSN)
    print(f"Connected to Oracle as {DB_USER} ({DB_DSN}).")
    try:
        if not load_into(conn, data):
            sys.exit("Counts in the database are wrong.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
