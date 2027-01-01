# Mudabbir - Database Setup Guide (v5)

This folder builds the **Mudabbir database** on your own **Oracle AI Database 26ai Free** and loads the Quran into it.
The schema follows `docs/design-diagrams/Mudabbir - Logical Design.docx` and `docs/design-diagrams/5. ERD.png`: **21 tables in 7 modules, 36 foreign-key attributes**. Two migrations add the Sprint 2/3 tables (`TEAM_MEMBERS`, `EMAIL_VERIFICATION`), so those give 23 tables. `05_scholar_verification.sql` adds `SCHOLAR_APPLICATIONS` and `ADMIN_ACTIONS`, so a finished database has **25 tables and 39 foreign keys**.

Follow the steps in order. Each step says what to do and what you should see.

---

## 1. What you need

| Tool | Why | Notes |
|---|---|---|
| Oracle AI Database 26ai Free | The database | Windows installer (or Docker on Linux/Mac). You choose the `SYS` password while installing. Write it down. |
| Oracle SQL Developer (latest) | Runs the `.sql` files | SQL*Plus or SQLcl (`sql`) work too. |
| Python 3.9+ with `oracledb` | Runs `load_quran.py` | `pip install oracledb` |

Every teammate builds their own local copy. These scripts make all copies identical.

**Is the database running?** On Windows, open *Services* and check that **OracleServiceFREE** and the **...TNSListener** service are *Running*. Start them if they are not, because most connection errors come from this.

---

## 2. What is in this folder

```
database/
├── 00_setup.sql               creates the database user "mudabbir"           (run as SYS)
├── 01_quran_core.sql          creates SUR and AYAAT                           (run as mudabbir)
├── load_quran.py              fills SUR and AYAAT from data/*.csv
├── 02_mudabbir_schema_v5.sql  creates the other 19 tables                     (run as mudabbir)
├── 03_team_showcase.sql       creates TEAM_MEMBERS (Team page, #9-#13)         (run as mudabbir)
├── 03_team_showcase_seed.sql  sample TEAM_MEMBERS rows, safe to re-run         (run as mudabbir)
├── 04_auth_verification.sql   USERS auth columns + EMAIL_VERIFICATION (#7-#8)  (run as mudabbir)
├── 99_drop_new_tables.sql     OPTIONAL: drops the tables from 02, 03 and 04 so you can redo them
├── load_quran_cloud.py        same load, into Oracle Cloud (Autonomous DB) through database/wallet/
└── data/
    ├── surah.csv              114 surahs (incl. total_rukuhaat)
    ├── ayat.csv               6,236 ayaat, Arabic text
    └── translation.csv        5 translations x 6,236 (the loader takes 1 Urdu + 1 English)
```

**Run order: `00` → `01` → `load_quran.py --check` → `load_quran.py` → `02` → `03_team_showcase` → `03_team_showcase_seed` → `04_auth_verification` → `05_scholar_verification`.**

---

## 3. Step-by-step setup

### Step 1 - Admin connection (SQL Developer)

Click the green **+** and fill in:

| Field | Value |
|---|---|
| Name | `free_admin` |
| Username / Role | `sys` / `SYSDBA` |
| Password | your SYS password from the install |
| Hostname / Port | `localhost` / `1521` |
| **Service name** | `FREEPDB1` (the *Service name* option, **not** SID) |

**Test** must say *Success*. Oracle Free has a container `FREE` with a pluggable database `FREEPDB1` inside it, and all project work happens in `FREEPDB1`.

SQL*Plus instead: `sqlplus sys@localhost:1521/FREEPDB1 as sysdba`

### Step 2 - Create the project user (`00_setup.sql`)

1. Open `00_setup.sql` on `free_admin`.
2. Replace `CHANGE_ME` with your own password (keep the double quotes). **Don't commit this change.**
3. Press **F5** (Run Script).

You should see `CON_NAME` = **FREEPDB1**, "User MUDABBIR created." and "Grant succeeded."

### Step 3 - Project connection

Make a second connection named `mudabbir_dev`: user `mudabbir`, your password from step 2, role *default*, `localhost` / `1521` / service `FREEPDB1`.
**Every other `.sql` file runs on `mudabbir_dev`.**

SQL*Plus instead: `sqlplus mudabbir@localhost:1521/FREEPDB1`

### Step 4 - Create SUR and AYAAT (`01_quran_core.sql`)

On `mudabbir_dev`: open `01_quran_core.sql`, press **F5**. You should see two "Table created." lines, then `AYAAT` and `SUR` listed.

### Step 5 - Load the Quran (`load_quran.py`)

In a terminal **inside the `database` folder**:

```
pip install oracledb
python load_quran.py --check     # reads the CSVs only, touches no database
python load_quran.py             # asks for the mudabbir password, then loads
```

`--check` should end with `Files look good.` The load should print `sur 114 OK`, `ayaat 6236 OK`, 6,236 Urdu and English translations, and 558 rukus.

- The connection defaults to `mudabbir` @ `localhost:1521/FREEPDB1`. Override with the environment variables `DB_USER`, `DB_DSN`, `DB_PASSWORD`.
- Safe to re-run: it empties AYAAT and SUR first.
- How each NOT NULL column is filled: `revelationPeriod` comes from `revelation_place` (Makkah → `MAKKI`, Madinah → `MADANI`), `totalRukuhaat` and `totalAyaat` come from `surah.csv` (CSV columns `total_rukuhaat`, `total_ayat`), `tarteebeMushaf` is the ayat's position 1-6236 in Mushaf order, and `translation` (Urdu, Jalandhry) and `translationEng` (English, Saheeh International) come from `translation.csv`.

Quick test: `SELECT arabicText FROM ayaat WHERE ayatId = 2001;` must return `الم` with **no bismillah** in front.

### Step 6 - Create the other 19 tables (`02_mudabbir_schema_v5.sql`)

On `mudabbir_dev`: open `02_mudabbir_schema_v5.sql`, press **F5**. The two checks at the end must show:

1. `TABLES_TOTAL` = **21**
2. `FOREIGN_KEYS` = **35** (see section 5 for why it's 35 and not 36)

### Step 7 - Team page and auth tables (`03` and `04`)

These are already in `main`, so run them right after `02`, all on `mudabbir_dev` with **F5**:

1. `03_team_showcase.sql` (once): creates `TEAM_MEMBERS` for the Team page (#9-#13).
2. `03_team_showcase_seed.sql`: 4 sample rows (1 supervisor, 3 developers). It's safe to re-run, and the check at the end lists them. Real names, bios and CVs replace the placeholders through this file only.
3. `04_auth_verification.sql` (once): makes `USERS.password` optional (Google accounts have none), adds `USERS.authProvider` (`LOCAL`/`GOOGLE`, default `LOCAL`) and `USERS.googleSub` (unique), and creates `EMAIL_VERIFICATION` (#7-#8).
4. `05_scholar_verification.sql` (once, on local **and** cloud): creates `SCHOLAR_APPLICATIONS` and `ADMIN_ACTIONS`, and requires a scholar's qualification only once the account is `ACTIVE`.

The checks at the end of `04` must show `TABLES_TOTAL` = **23** and `FOREIGN_KEYS` = **36**.

### Step 8 - Point the backend at it

Copy `backend/.env.example` to `backend/.env` and set `DB_PASSWORD`. Leave `WALLET_DIR` empty for the local database. Then from `backend/`, run `uv sync` and `uv run fastapi dev main.py`. http://localhost:8000/api/sur should list 114 surahs.


### Oracle Cloud (Autonomous Database)

The deployed site reads the cloud schema `mudabbir` (TNS alias `mudabbir_low`), so rebuilding it takes the live Quran reader down for about a minute. Ask the team first.

1. Put the wallet in `database/wallet/` (git-ignored).
2. In Database Actions (SQL worksheet) or SQL Developer with the wallet, drop the old project tables. Don't touch Oracle's own `DBTOOLS$...` tables.
3. Run `01_quran_core.sql`, then `python load_quran_cloud.py --check` and `python load_quran_cloud.py` (it asks for the user and wallet passwords; `DB_USER`, `DB_DSN`, `WALLET_DIR`, `DB_PASSWORD` and `WALLET_PASSWORD` can be set as environment variables instead). Then run `02_mudabbir_schema_v5.sql`, `03_team_showcase.sql`, `03_team_showcase_seed.sql`, `04_auth_verification.sql` and `05_scholar_verification.sql`.
4. Check: 114 surahs, 6,236 ayaat and 23 project tables. `SELECT COUNT(*) FROM user_tables` shows **24** on the cloud, because `DBTOOLS$EXECUTION_HISTORY` belongs to Database Actions.

---

## 4. The 21 tables (v5)

| # | Module | Tables |
|---|---|---|
| 1 | Quranic Subject's Data Management | `SUR`, `AYAAT`, `SUBJECTS_CATEGORIES`, `SUBJECTS`, `SUBJECT_AYAAT`, `AYAT_QUESTIONS` |
| 2 | Micro-Credential Course Management | `MCC`, `CLOS`, `MCC_UNITS`, `REVIEWS_ON_MCC`, `MCC_REGISTRATION` |
| 3 | AI Content Curation | `SUBJECT_SUMMARY`, `KHUTBAAT` |
| 4 | User Records Management | `USERS` |
| 5 | Course Offering and User Enrollment | `MCC_OFFERING` |
| 6 | Course Progress Management | `MCC_PROGRESS` |
| 7 | Learner Assessment Management | `ASSESSMENT_TYPE`, `MCC_ASSESSMENTS`, `ASSESSMENT_QUESTIONS`, `ASSESSMENT_ATTEMPT`, `LEARNER_ATTEMPT` |
| + | Migrations (not design entities) | `TEAM_MEMBERS` (`03`), `EMAIL_VERIFICATION` (`04`) |

ERD kinds: 11 regular, 7 associative (`SUBJECT_AYAAT`, `REVIEWS_ON_MCC`, `MCC_REGISTRATION`, `MCC_ASSESSMENTS`, `ASSESSMENT_QUESTIONS`, `ASSESSMENT_ATTEMPT`, `LEARNER_ATTEMPT`), and 3 weak (`AYAT_QUESTIONS`, `MCC_OFFERING`, `MCC_PROGRESS`).

The old layout (`surah`, `ayat`, `translator`, `translation`, `app_user` + `learner`/`scholar`/`admin`, 36 tables) is gone. If you built it before, drop the user (`DROP USER mudabbir CASCADE;` as SYS) and start again from step 2.

---

## 5. Rules and conventions

- **Every column name is camelCase, exactly as in the Logical Design** (`userId`, `scholarId`, `subjectId`, `ayatId`, `questionNo`, `mccId`, `accountStatus`, `registrationId`, `assessmentId`, `attemptId`, `nameMeaning`, `totalRukuhaat`, `totalAyaat`, ...), including its preserved spellings: `prefferedLanguage`, `regitrationId`, `regitrationDate`, `mccSequnce`, `leraningLevel`, `teacingStrategy`, `assessmentAtempted`, `assessmentSeqence`, `assessementWeight`. Note that `MCC_REGISTRATION`'s own key is `regitrationId`, while the columns pointing at it are `registrationId`. Table names stay UPPER_SNAKE as in the ERD. Use these spellings in backend SQL. If a name is ever corrected, correct it in the design document, a new migration and the backend together.
- Oracle stores unquoted names in UPPERCASE (`surahNumber` is stored as `SURAHNUMBER`). Write them unquoted; never create quoted mixed-case names.
- **"Subject", never "topic"**, in tables, columns and code.
- **`USERS`**, not `USER` (reserved) and not the old `app_user`. One table holds every role: `role` is `LEARNER`, `SCHOLAR` or `ADMIN`. Columns like `scholarId`, `approvedBy`, `definedBy` or `reviewedBy` point at `USERS.userId`. A foreign key can't check the role, so **the backend must check it** (for example, only a SCHOLAR may create an MCC).
- **`USERS.password` holds a hash** (argon2/bcrypt), never the plain password. `email` is unique. After `04`, `password` may be NULL only for Google accounts: `authProvider` is `LOCAL` (needs `password`) or `GOOGLE` (needs `googleSub`, unique). `EMAIL_VERIFICATION` keeps at most one pending code per user (`codeHash`, `expiresAt`, `attempts`, `lastSentAt`) and is deleted with its user.
- **Ayat id:** `ayatId = surahNumber × 1000 + ayatNumber` (2:255 → `2255`). `ayatId = 1001` is 1:1, the bismillah. The backend leaves it out of surah lists and serves it separately.
- **Arabic text** is stored with diacritics and **without** a leading bismillah (except 1:1).
- **Auto-numbers:** `GENERATED BY DEFAULT AS IDENTITY`. Oracle numbers new rows, but an import may still supply its own id.
- **Allowed values** are `CHECK` constraints, for example:
  - `USERS.role`: LEARNER, SCHOLAR, ADMIN. `USERS.accountStatus`: PENDING, ACTIVE, REJECTED, BLOCKED. `prefferedLanguage`: URDU, ENGLISH. `gender`: MALE, FEMALE. A SCHOLAR needs `highestQualification`.
  - `SUR.revelationPeriod`: MAKKI, MADANI
  - `MCC.mccStatus`: DRAFT, PENDING, APPROVED, ARCHIVED
  - `MCC_REGISTRATION.registrationStatus`: PENDING, ACTIVE, COMPLETED, CANCELLED. `paymentStatus`: UNPAID, PAID, REFUNDED. `feedbackRating`: 1-5.
  - `MCC_OFFERING.offeringStatus`: SCHEDULED, OPEN, CLOSED, CANCELLED, and `endDate > offerDate`
  - `MCC_PROGRESS.progressStatus`: NOT_STARTED, IN_PROGRESS, COMPLETED
  - `CLOS.learningDomain` / `leraningLevel`: COGNITIVE C1-C6, AFFECTIVE A1-A5, PSYCHOMOTOR P1-P7
  - assessment types: QUIZ, ASSIGNMENT, MIDTERM, FINAL, and passing marks ≤ total marks
  - `KHUTBAAT.approvalStatus`: PENDING, APPROVED, REJECTED
- **Constraint names:** `pk_`, `fk_`, `uq_`, `ck_`; indexes `ix_`. Every foreign-key column has an index (Oracle doesn't add them itself).

### Composite keys and ORA-02270

`AYAT_QUESTIONS` is a weak entity of `AYAAT`, so its key is **(`ayatId`, `questionNo`)**, and `questionNo` restarts at 1 for every ayat. A foreign key has to point at a whole primary or unique key, so a bare `questionNo → AYAT_QUESTIONS` fails with **ORA-02270: no matching unique or primary key**. So:

- `ASSESSMENT_QUESTIONS` gets an `ayatId` column. Its key is (`mccId`, `assessmentId`, `ayatId`, `questionNo`). It has one composite FK (`mccId`, `assessmentId`) → `MCC_ASSESSMENTS` and one composite FK (`ayatId`, `questionNo`) → `AYAT_QUESTIONS`.
- `LEARNER_ATTEMPT` gets an `ayatId` column. Its key is (`attemptId`, `ayatId`, `questionNo`), and it has a composite FK (`ayatId`, `questionNo`) → `AYAT_QUESTIONS`.

This is the only place the schema adds something the design document doesn't list. The design's **36 FK attributes** become **35 FK constraints**, because `ASSESSMENT_QUESTIONS.mccId` and `.assessmentId` share one composite constraint. Each constraint is tagged `-- FK n` in the scripts.

---

## 6. Adding a schema change (migrations)

Never change the database by hand only. Every change is a new numbered file in this folder, committed with your PR:

1. Take the next free number. `03_team_showcase.sql` (+ `03_team_showcase_seed.sql`, the only file #10-#13 edit) and `04_auth_verification.sql` are taken and merged, as is `05_scholar_verification.sql`, so the next one is **`06_...`**. Never edit a merged `03`/`04`/`05` schema file; put changes in a new file. Use short snake_case names. Never edit `00`-`02` for new work.
2. Start the file with a header like the existing ones: what it does, what to run first, and who connects as what.
3. Only add things (`CREATE TABLE`, `ALTER TABLE ... ADD`). Follow the naming rules above, and add an `ix_` index for every new FK column.
4. At the bottom, put the undo steps as comments (`-- DROP TABLE ... PURGE;`), children first.
5. Run it on your own database, then say in the PR description which file teammates must run.
6. If you add a table that points at one of these tables, add its `DROP TABLE` to the top of `99_drop_new_tables.sql`, so that script still drops children first.

---

## 7. If something goes wrong

| Error | What to do |
|---|---|
| `ORA-12541` / `ORA-12514` / `ORA-12241` | Database or listener not running, or wrong service. Start **OracleServiceFREE** and the listener in Windows Services, and use service `FREEPDB1`. |
| `ORA-01017` | Wrong user/password. A password with special characters must be in **double quotes** in SQL. |
| `ORA-28000` account locked | As SYS: `ALTER USER mudabbir ACCOUNT UNLOCK;` |
| `ORA-01920` user exists | `00_setup.sql` already ran; skip it. |
| `ORA-00955` name already used | The table exists. Run `99_drop_new_tables.sql`, then `02`, `03`, `03_seed` and `04` again. |
| `ORA-01430` / `ORA-02261` while running `04` | `04` already ran (the columns/constraint exist). Skip it. |
| `ORA-02291` / `ORA-02292` | A foreign key blocked you (the parent row is missing, or a child still uses it). Fix the data or the order. |
| `ORA-02270` | An FK points at only part of a composite key (see section 5). |
| `ORA-00942` while running `99` | That table was never created. Harmless. |
| `load_quran.py` can't find CSVs | Run it from inside `database/`. |
| Arabic shows as boxes | Only the font in SQL Developer's grid. The data is fine. |

`99_drop_new_tables.sql` drops the 19 tables of `02` plus `TEAM_MEMBERS` and `EMAIL_VERIFICATION`, children first, and **keeps SUR/AYAAT**. It deletes all their rows, so never run it on real data. To rebuild everything: as SYS, `DROP USER mudabbir CASCADE;`, then start from step 2.

---

## 8. Data source

The Quran text and translations come from **Tanzil.net** (Saheeh International, Yusuf Ali, Pickthall, Jalandhry, Maududi), provided by our supervisor. Tanzil asks for attribution and for the text not to be changed, so keep the credit in the final report. The ruku counts in `surah.csv` follow the common Indo-Pak mushaf (558 in total).

## 9. Security

- Never commit a real password. `00_setup.sql` keeps `CHANGE_ME`, and real values go only in `backend/.env`, which git ignores.
- `database/wallet/` and `backend/wallet/` (cloud wallets) are git-ignored too.
