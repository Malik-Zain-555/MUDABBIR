-- =====================================================================
-- 00_setup.sql
-- Creates the database user (schema) "mudabbir" that owns all
-- Mudabbir tables, in the local Oracle AI Database 26ai Free.
--
-- RUN ONCE, as the admin:
--   * SQL Developer connection: user SYS, role SYSDBA,
--     host localhost, port 1521, SERVICE NAME FREEPDB1 (not FREE)
--     (SQL*Plus: sqlplus sys@localhost:1521/FREEPDB1 as sysdba)
--   * Replace CHANGE_ME with YOUR OWN password (keep the double quotes)
--   * File > Open, then F5 (Run Script)
--
-- NEVER commit your real password to Git. Keep CHANGE_ME in this file.
-- Put the same password in backend/.env as DB_PASSWORD.
-- =====================================================================

-- Check first: must show FREEPDB1. If it shows FREE or CDB$ROOT, you are
-- connected to the wrong container; fix the connection's service name.
SHOW CON_NAME;

CREATE USER mudabbir IDENTIFIED BY "CHANGE_ME"
    DEFAULT TABLESPACE users
    TEMPORARY TABLESPACE temp
    QUOTA UNLIMITED ON users;

GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE SEQUENCE,
      CREATE PROCEDURE, CREATE TRIGGER, CREATE TYPE, CREATE SYNONYM
    TO mudabbir;

-- Only if you later get "ORA-28000: the account is locked":
-- ALTER USER mudabbir ACCOUNT UNLOCK;

-- Only to start completely over (deletes ALL Mudabbir tables and data):
-- DROP USER mudabbir CASCADE;
