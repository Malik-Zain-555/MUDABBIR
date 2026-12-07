-- =====================================================================
-- 01_quran_core.sql
-- Mudabbir v5: the two Quran tables, SUR and AYAAT
-- (Module 1 of docs/design-diagrams/Mudabbir - Logical Design.docx)
--
-- RUN AFTER : 00_setup.sql
-- CONNECT AS: user MUDABBIR  (SQL Developer connection "mudabbir_dev",
--             service FREEPDB1)
-- HOW       : File > Open, then F5 (Run Script)
-- NEXT      : python load_quran.py --check, then python load_quran.py
--             (fills both tables), then 02_mudabbir_schema_v5.sql
--
-- NOTES
--   * Both tables are created EMPTY; load_quran.py fills them from
--     data/surah.csv, data/ayat.csv and data/translation.csv.
--   * ayatId = surahNumber * 1000 + ayatNumber
--       1:1 -> 1001 (the bismillah), 2:255 -> 2255, 114:6 -> 114006
--   * Oracle stores unquoted names in UPPERCASE: surahNumber is stored
--     as SURAHNUMBER and can be written either way in queries.
--   * Text columns use CHAR semantics so Arabic/Urdu lengths count
--     characters, not bytes.
-- =====================================================================


-- ---------------------------------------------------------------------
-- SUR : one row per surah (114 rows)
-- ---------------------------------------------------------------------
CREATE TABLE sur (
    surahNumber       NUMBER(3)            NOT NULL,
    surahName         VARCHAR2(60 CHAR)    NOT NULL,   -- Arabic name
    surahNameEng      VARCHAR2(60 CHAR)    NOT NULL,
    name_meaning      VARCHAR2(100 CHAR),
    revelationPeriod  VARCHAR2(10 CHAR)    NOT NULL,
    total_rukuhaat    NUMBER(3)            NOT NULL,
    total_ayaat       NUMBER(3)            NOT NULL,
    surahIntro        VARCHAR2(500 CHAR),
    surahIntroEng     VARCHAR2(500 CHAR),
    surahSummary      VARCHAR2(500 CHAR),
    surahSummaryEng   VARCHAR2(500 CHAR),
    CONSTRAINT pk_sur              PRIMARY KEY (surahNumber),
    CONSTRAINT ck_sur_number       CHECK (surahNumber BETWEEN 1 AND 114),
    CONSTRAINT ck_sur_period       CHECK (revelationPeriod IN ('MAKKI', 'MADANI')),
    CONSTRAINT ck_sur_rukuhaat     CHECK (total_rukuhaat BETWEEN 1 AND 40),
    CONSTRAINT ck_sur_total_ayaat  CHECK (total_ayaat BETWEEN 3 AND 286)
);


-- ---------------------------------------------------------------------
-- AYAAT : one row per ayat (6,236 rows), Arabic text plus one Urdu
--         (translation) and one English (translationEng) translation
-- ---------------------------------------------------------------------
CREATE TABLE ayaat (
    ayatId          NUMBER(6)              NOT NULL,
    ayatNumber      NUMBER(3)              NOT NULL,
    surahNumber     NUMBER(3)              NOT NULL,
    tarteebeMushaf  NUMBER(4)              NOT NULL,
    arabicText      VARCHAR2(4000 CHAR)    NOT NULL,
    translation     VARCHAR2(4000 CHAR),   -- Urdu
    translationEng  VARCHAR2(4000 CHAR),   -- English
    audioLink       VARCHAR2(500 CHAR),
    CONSTRAINT pk_ayaat               PRIMARY KEY (ayatId),
    CONSTRAINT fk_ayaat_sur           FOREIGN KEY (surahNumber) REFERENCES sur (surahNumber),
    CONSTRAINT uq_ayaat_surah_number  UNIQUE (surahNumber, ayatNumber),
    CONSTRAINT uq_ayaat_mushaf        UNIQUE (tarteebeMushaf),
    CONSTRAINT ck_ayaat_id            CHECK (ayatId = surahNumber * 1000 + ayatNumber),
    CONSTRAINT ck_ayaat_number        CHECK (ayatNumber >= 1),
    CONSTRAINT ck_ayaat_mushaf        CHECK (tarteebeMushaf BETWEEN 1 AND 6236)
);
-- (no extra index needed on surahNumber: uq_ayaat_surah_number starts with it)


-- ---------------------------------------------------------------------
-- Check: you should see AYAAT and SUR (both empty until the loader runs)
-- ---------------------------------------------------------------------
SELECT table_name FROM user_tables WHERE table_name IN ('SUR', 'AYAAT') ORDER BY table_name;
