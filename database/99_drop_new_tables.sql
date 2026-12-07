-- =====================================================================
-- 99_drop_new_tables.sql   (OPTIONAL reset tool)
--
-- WHAT : drops the 19 tables made by 02_mudabbir_schema_v5.sql plus
--        TEAM_MEMBERS (03_team_showcase.sql) and EMAIL_VERIFICATION
--        (04_auth_verification.sql), children before parents, so
--        02, 03, 03_seed and 04 can be run again from clean.
-- SAFE : it does NOT touch SUR and AYAAT (the loaded Quran data).
-- WHEN : you ran a wrong/old version of 02, or the design changed
--        while the tables are still empty.
-- WARNING: deletes every row in those 21 tables. Never run it on a
--          database that holds real users, courses or results.
--
-- CONNECT AS: user MUDABBIR, then F5 (Run Script).
-- "ORA-00942: table or view does not exist" just means that table was
-- never created; it is harmless here. PURGE skips the recycle bin.
-- The USERS columns added by 04 (authProvider, googleSub) go away with
-- USERS itself. Tables from LATER migrations (05_... onwards) that
-- point at these must be added to the top of this file.
-- =====================================================================

-- Migrations 04 and 03 (EMAIL_VERIFICATION points at USERS)
DROP TABLE email_verification    PURGE;
DROP TABLE team_members          PURGE;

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

-- Check: only SUR and AYAAT should be left 
SELECT table_name FROM user_tables ORDER BY table_name;
