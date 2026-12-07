# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Mudabbir is a university FYP: a "Subject Specific Study of Quran al-Hakeem" platform (Quran reader now; later subjects, micro-credential courses (MCC), assessments, AI-generated khutbas). Three independent parts, no monorepo tooling:

- `frontend/` — React 19 + Vite + Tailwind v4 (via `@tailwindcss/vite`), plain JSX, no TypeScript, no router library.
- `backend/` — FastAPI app in a single file, `backend/main.py`, talking to Oracle via `oracledb` (thin mode, wallet).
- `database/` — Oracle 26ai SQL scripts plus one-time Python CSV loaders. Not part of the running app.
- `docs/` — design diagrams, Logical Design (`.docx`, v5 camelCase), FYP blueprint, subject ayaat/question spreadsheets. Reference only.

There are no automated tests in the repo.

## Commands

Frontend (run inside `frontend/`):
```
npm install
npm run dev        # Vite dev server, http://localhost:5173
npm run build
npm run lint       # ESLint (flat config, react-hooks + react-refresh)
```
Needs `frontend/.env` (copy `frontend/.env.example`) with `VITE_API_URL` (backend base URL, no trailing slash).

Backend (run inside `backend/`, managed with `uv`, Python 3.15 per `.python-version`):
```
uv sync
uv run fastapi dev main.py     # dev server on :8000
uv export --no-hashes --no-emit-project -o requirements.txt   # regenerate after changing deps (used for deployment)
```
Needs `backend/.env` (copy `backend/.env.example`): `DB_USER`, `DB_PASSWORD`, `DB_DSN`, `WALLET_DIR`, `WALLET_PASSWORD`. With `WALLET_DIR` empty the pool connects to local Oracle 26ai Free (`DB_DSN` defaults to `localhost:1521/FREEPDB1`); with it set, it uses the Oracle Cloud wallet in `backend/wallet/` (git-ignored) and `DB_DSN` is a TNS alias. The connection pool is created at import time, so the app will not start without a reachable DB. Routes in `main.py` are grouped under `# --- QURAN ROUTES ---`, `# --- AUTH ROUTES ---`, `# --- TEAM ROUTES ---`.

Database loaders (run inside `database/`):
```
python load_quran.py [--check]        # local Oracle 26ai Free (localhost:1521/FREEPDB1); env DB_USER/DB_DSN/DB_PASSWORD override
python load_quran_cloud.py [--check]  # Oracle Autonomous DB, wallet in database/wallet/; reuses load_quran.py's checks and INSERTs
```
`--check` validates the CSVs without connecting. Loaders empty and reload the Quran tables, so they are safe to re-run.

## Architecture notes

**Frontend routing is manual.** `src/App.jsx` checks `window.location.pathname`: `/` renders `pages/LandingPage.jsx` (built from `components/landing/*`, static content in `data/landingData.js`, styles in `styles/landing.css`); any other path renders `pages/QuranReader.jsx` (the whole reader lives there). Add new routes as page components in `pages/` and branch on the path in `App.jsx`. Keep hooks out of `App` itself.

**Reader data flow.** On mount the reader fetches `GET /api/all` once (all surahs, all Arabic ayat grouped by surah, and the bismillah), then fetches `GET /api/sur/{n}/translations` lazily per surah only when English/Urdu is switched on in verse mode, caching results in state. Reader prefs persist in `localStorage` under `mudabbir:v1:prefs`. API responses are positional arrays/tuples (e.g. surah = `[number, arabicName, englishName]`, ayah = `[number, text]`), not objects — the frontend destructures by position, so changing column order in a backend query breaks the UI.

**Backend.** `/api/all` is memoized with `lru_cache` (Quran data is static; restart to refresh). CORS allows `localhost:5173`, `localhost:3000` and the deployed `https://mudabbir.onrender.com` — add new origins there.

**Schema is v5: 21 tables in 7 modules** (+2 migration tables, 23 total), matching `docs/design-diagrams/Mudabbir - Logical Design.docx` and `5. ERD.png`. Both the local DB (Oracle 26ai Free, `localhost:1521/FREEPDB1`, user `mudabbir`) and the cloud schema (`mudabbir_low`) are built this way, in order:
1. `00_setup.sql` as SYS (creates user `mudabbir`, `CHANGE_ME` password)
2. `01_quran_core.sql`: `SUR`, `AYAAT`
3. `python load_quran.py --check` then `python load_quran.py`: fills every NOT NULL column (`revelationPeriod` MAKKI/MADANI, `totalRukuhaat`/`totalAyaat` from `data/surah.csv`, `tarteebeMushaf`, Urdu `translation` = Jalandhry, `translationEng` = Saheeh International)
4. `02_mudabbir_schema_v5.sql`: the other 19 (`USERS`, `SUBJECTS_CATEGORIES`, `SUBJECTS`, `SUBJECT_AYAAT`, `AYAT_QUESTIONS`, `MCC`, `MCC_UNITS`, `CLOS`, `REVIEWS_ON_MCC`, `MCC_REGISTRATION`, `SUBJECT_SUMMARY`, `KHUTBAAT`, `MCC_OFFERING`, `MCC_PROGRESS`, `ASSESSMENT_TYPE`, `MCC_ASSESSMENTS`, `ASSESSMENT_QUESTIONS`, `ASSESSMENT_ATTEMPT`, `LEARNER_ATTEMPT`)
5. `03_team_showcase.sql`: `TEAM_MEMBERS` (Team page, #9-#13; no FKs; `education`/`experience`/`skills`/`referencesText` are one item per line), then the re-runnable `03_team_showcase_seed.sql` (the only file #10-#13 edit)
6. `04_auth_verification.sql`: `USERS.password` nullable, `USERS.authProvider` (LOCAL/GOOGLE, LOCAL needs `password`, GOOGLE needs `googleSub`) and `googleSub` (unique), plus `EMAIL_VERIFICATION` (`verificationId`, `userId` unique FK with ON DELETE CASCADE, `codeHash`, `expiresAt`, `attempts`, `lastSentAt`)

Result: 23 project tables, 36 FK constraints, on both local and cloud (cloud also shows `DBTOOLS$EXECUTION_HISTORY`). New schema work starts at `05_...`.

`99_drop_new_tables.sql` drops the 19 tables of `02` plus `TEAM_MEMBERS` and `EMAIL_VERIFICATION` (children first, keeps SUR/AYAAT). There are no `translator`/`translation` tables any more; translations live in `AYAAT`.

**Schema rules** (details in `database/README.md`):
- Every column is camelCase exactly as in the Logical Design (`userId`, `scholarId`, `subjectId`, `ayatId`, `questionNo`, `mccId`, `accountStatus`, `registrationId`, `assessmentId`, `attemptId`, `nameMeaning`, `totalRukuhaat`, `totalAyaat`), including its preserved spellings (`prefferedLanguage`, `regitrationId`, `regitrationDate`, `mccSequnce`, `leraningLevel`, `teacingStrategy`, `assessmentAtempted`, `assessmentSeqence`, `assessementWeight`). `MCC_REGISTRATION`'s key is `regitrationId`, but columns referencing it are `registrationId`. Table names are UPPER_SNAKE. Backend SQL must use the names as written; never quote identifiers (Oracle stores them uppercase).
- One `USERS` table (not `app_user`, no subtype tables): `role` is LEARNER/SCHOLAR/ADMIN, `accountStatus` is PENDING/ACTIVE/REJECTED/BLOCKED, `password` holds a hash only. FKs such as `scholarId`/`approvedBy` point at `USERS.userId` and can't check the role, so the backend must.
- `AYAT_QUESTIONS` has key (`ayatId`, `questionNo`), so `ASSESSMENT_QUESTIONS` and `LEARNER_ATTEMPT` carry `ayatId` and use composite FKs (avoids ORA-02270). 36 FK attributes in the design = 35 FK constraints (one composite into `MCC_ASSESSMENTS`).
- Allowed status/role values are `CHECK` constraints; auto-numbers are `GENERATED BY DEFAULT AS IDENTITY`.

**Data conventions:**
- `ayatId = surahNumber * 1000 + ayatNumber` (2:255 → `2255`). `ayatId = 1001` is 1:1, the bismillah; the backend excludes it from surah lists and serves it separately, and the UI shows it above every surah except 9.
- Arabic text is stored with diacritics and without a leading bismillah.
- Use the term "subject", not "topic", in code.
- Every schema change must be committed as a new numbered `.sql` file in `database/`; never edit `00`–`04` for new work or change the DB by hand only. Keep `CHANGE_ME` in `00_setup.sql`.

## Workflow

Work happens via PRs into `main` using `.github/PULL_REQUEST_TEMPLATE.md` (summary, linked issue `Closes #`, screenshots for UI changes, tested on desktop and mobile). Commit messages use conventional prefixes (`feat:`, `chore:`).

## Note

Never add Co-Authored-By trailers or AI attribution lines to commit messages or PR descriptions.
