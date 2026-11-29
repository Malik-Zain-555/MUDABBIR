-- =====================================================================
-- 03_module1_v4_changes.sql
-- Mudabbir: bring SUR and AYAAT (Module 1) in line with Logical
-- Design v4, keeping all loaded data.
--
-- RUN WITH: Run Script (F5), as user MUDABBIR.
-- Each ALTER commits by itself. If a statement fails, fix it and rerun
-- from that statement (rerunning one that already worked just gives a
-- harmless "already exists" or "invalid identifier" error).
--
-- NOTES
--   * Oracle stores unquoted names in UPPERCASE. surahNumber is stored
--     as SURAHNUMBER and works the same in every query.
--   * Renaming tables and columns keeps data and keeps all foreign keys
--     and constraints working.
--   * PART A needs only the Quran tables (01) and is already done.
--     The other Module 1 tables (subjectsCategories, subjects,
--     subject_ayaat, ayat_questions) are created directly by
--     02_mudabbir_schema_v4.sql, so no "Part B" is needed.
--     PART C is for later.
-- =====================================================================


-- =====================================================================
-- PART A: SUR and AYAAT (these hold data)
-- =====================================================================

-- ---- SUR (was surah) ----
ALTER TABLE surah RENAME TO sur;
ALTER TABLE sur RENAME COLUMN surah_id         TO surahNumber;
ALTER TABLE sur RENAME COLUMN name_arabic      TO surahName;
ALTER TABLE sur RENAME COLUMN name_english     TO surahNameEng;
ALTER TABLE sur RENAME COLUMN revelation_place TO revelationPeriod;
ALTER TABLE sur RENAME COLUMN total_ayat       TO total_ayaat;

ALTER TABLE sur ADD (
    total_rukuhaat   NUMBER(3),
    surahIntro       VARCHAR2(500 CHAR),
    surahIntroEng    VARCHAR2(500 CHAR),
    surahSummary     VARCHAR2(500 CHAR),
    surahSummaryEng  VARCHAR2(500 CHAR)
);

-- ---- AYAAT (was ayat) ----
ALTER TABLE ayat RENAME TO ayaat;
ALTER TABLE ayaat RENAME COLUMN ayat_id     TO ayatId;
ALTER TABLE ayaat RENAME COLUMN ayat_number TO ayatNumber;
ALTER TABLE ayaat RENAME COLUMN surah_id    TO surahNumber;
ALTER TABLE ayaat RENAME COLUMN arabic_text TO arabicText;

ALTER TABLE ayaat ADD (
    tarteebeMushaf  NUMBER(4),
    translation     VARCHAR2(4000 CHAR),   -- Urdu
    translationEng  VARCHAR2(4000 CHAR),   -- English
    audioLink       VARCHAR2(500 CHAR)
);

-- tarteebeMushaf: position 1..6236 across the whole Quran
MERGE INTO ayaat a
USING (SELECT ayatId, ROW_NUMBER() OVER (ORDER BY surahNumber, ayatNumber) rn FROM ayaat) x
ON (a.ayatId = x.ayatId)
WHEN MATCHED THEN UPDATE SET a.tarteebeMushaf = x.rn;

-- Urdu translation: translator_id 4 = Fateh Muhammad Jalandhry
-- (use 5 for Maududi instead, if that is the one you choose)
MERGE INTO ayaat a
USING (SELECT ayat_id, translation_text FROM translation WHERE translator_id = 4) t
ON (a.ayatId = t.ayat_id)
WHEN MATCHED THEN UPDATE SET a.translation = t.translation_text;

-- English translation: translator_id 1 = Saheeh International
-- (use 2 for Yusuf Ali or 3 for Pickthall instead, if you choose one of them)
MERGE INTO ayaat a
USING (SELECT ayat_id, translation_text FROM translation WHERE translator_id = 1) t
ON (a.ayatId = t.ayat_id)
WHEN MATCHED THEN UPDATE SET a.translationEng = t.translation_text;

COMMIT;

ALTER TABLE ayaat MODIFY (tarteebeMushaf NOT NULL);

-- Check: all four numbers should be 6236
SELECT COUNT(*) total, COUNT(tarteebeMushaf) mushaf,
       COUNT(translation) urdu, COUNT(translationEng) english
FROM ayaat;


-- =====================================================================
-- PART C: RUN LATER, only after you have checked the Part A numbers
-- and the website still works. These two tables are not in v4.
-- (TAFSEER and SUBJECT_SURAH were never created by 02_mudabbir_schema_v4.sql.)
-- =====================================================================
-- DROP TABLE translation;
-- DROP TABLE translator;
