-- =====================================================================
-- 99_drop_new_tables.sql   (OPTIONAL reset tool)
--
-- WHAT : drops the 19 tables made by 02_mudabbir_schema_v5.sql,
--        children before parents, so 02 can be run again from clean.
-- SAFE : it does NOT touch SUR and AYAAT (the loaded Quran data).
-- WHEN : you ran a wrong/old version of 02, or the design changed
--        while the tables are still empty.
-- WARNING: deletes every row in those 19 tables. Never run it on a
--          database that holds real users, courses or results.
--
-- CONNECT AS: user MUDABBIR, then F5 (Run Script).
-- "ORA-00942: table or view does not exist" just means that table was
-- never created; it is harmless here. PURGE skips the recycle bin.
-- Tables from later migrations (03_..., 04_...) that point at these
-- (e.g. USERS) must be dropped first by that migration's own undo steps.
-- =====================================================================

-- Module 7 - assessments (deepest children first)
DROP TABLE learner_attempt       PURGE;
DROP TABLE assessment_attempt    PURGE;
DROP TABLE assessment_questions  PURGE;
DROP TABLE mcc_assessments       PURGE;
DROP TABLE assessment_type       PURGE;

-- Module 6 and 5 - progress and offerings
DROP TABLE mcc_progress          PURGE;
DROP TABLE mcc_offering          PURGE;

-- Module 3 - AI content
DROP TABLE khutbaat              PURGE;
DROP TABLE subject_summary       PURGE;

-- Module 2 - MCC
DROP TABLE mcc_registration      PURGE;
DROP TABLE reviews_on_mcc        PURGE;
DROP TABLE clos                  PURGE;
DROP TABLE mcc_units             PURGE;
DROP TABLE mcc                   PURGE;

-- Module 1 - subjects (SUR and AYAAT stay)
DROP TABLE ayat_questions        PURGE;
DROP TABLE subject_ayaat         PURGE;
DROP TABLE subjects              PURGE;
DROP TABLE subjects_categories   PURGE;

-- Module 4 - users (last: almost everything points here)
DROP TABLE users                 PURGE;

-- Check: only SUR and AYAAT should be left (plus any 03_/04_ tables)
SELECT table_name FROM user_tables ORDER BY table_name;
