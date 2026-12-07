# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Mudabbir is a university FYP: a "Subject Specific Study of Quran al-Hakeem" platform (Quran reader now; later subjects, micro-credential courses (MCC), assessments, AI-generated khutbas). Three independent parts, no monorepo tooling:

- `frontend/` — React 19 + Vite + Tailwind v4 (via `@tailwindcss/vite`), plain JSX, no TypeScript, no router library.
- `backend/` — FastAPI app in a single file, `backend/main.py`, talking to Oracle via `oracledb` (thin mode, wallet).
- `database/` — Oracle 26ai SQL scripts plus one-time Python CSV loaders. Not part of the running app.
- `docs/` — design diagrams, Logical Design v4 (`.docx`), FYP blueprint, subject ayaat/question spreadsheets. Reference only.

There are no automated tests in the repo.

## Commands

Frontend (run inside `frontend/`):
```
npm install
npm run dev        # Vite dev server, http://localhost:5173
npm run build
npm run lint       # ESLint (flat config, react-hooks + react-refresh)
```
Needs `frontend/.env` with `VITE_API_URL` (backend base URL, no trailing slash).

Backend (run inside `backend/`, managed with `uv`, Python 3.15 per `.python-version`):
```
uv sync
uv run fastapi dev main.py     # dev server on :8000
uv export --no-hashes --no-emit-project -o requirements.txt   # regenerate after changing deps (used for deployment)
```
Needs `backend/.env` with `DB_USER`, `DB_PASSWORD`, `DB_DSN`, `WALLET_DIR`, `WALLET_PASSWORD`. The Oracle Cloud wallet lives in `backend/wallet/` (git-ignored). The connection pool is created at import time, so the app will not start without a reachable DB.

Database loaders (run inside `database/`):
```
python load_quran.py [--check]        # local Oracle Free (localhost:1521/FREEPDB1)
python load_quran_cloud.py [--check]  # Oracle Autonomous DB, wallet in database/wallet/
```
`--check` validates the CSVs without connecting. Loaders truncate and reload, so they are safe to re-run.

## Architecture notes

**Frontend routing is manual.** `src/App.jsx` checks `window.location.pathname`: `/` renders `pages/LandingPage.jsx` (built from `components/landing/*`, static content in `data/landingData.js`, styles in `styles/landing.css`); any other path renders `pages/QuranReader.jsx` (the whole reader lives there). Add new routes as page components in `pages/` and branch on the path in `App.jsx`. Keep hooks out of `App` itself.

**Reader data flow.** On mount the reader fetches `GET /api/all` once (all surahs, all Arabic ayat grouped by surah, and the bismillah), then fetches `GET /api/sur/{n}/translations` lazily per surah only when English/Urdu is switched on in verse mode, caching results in state. Reader prefs persist in `localStorage` under `mudabbir:v1:prefs`. API responses are positional arrays/tuples (e.g. surah = `[number, arabicName, englishName]`, ayah = `[number, text]`), not objects — the frontend destructures by position, so changing column order in a backend query breaks the UI.

**Backend.** `/api/all` is memoized with `lru_cache` (Quran data is static; restart to refresh). CORS allows `localhost:5173`, `localhost:3000` and the deployed `https://mudabbir.onrender.com` — add new origins there.

**Schema is mid-migration to Logical Design v4 — the live DB does not match `database/README.md`.** The README documents the original snake_case build (`surah`, `ayat`, `01` → loader → `02_mudabbir_schema.sql`, 36 tables). The current schema the backend uses is v4:
1. `00_setup.sql` → `01_quran_core.sql` → loader
2. `03_module1_v4_changes.sql` Part A: renames `surah`→`sur`, `ayat`→`ayaat`, columns to camelCase (`surahNumber`, `surahName`, `surahNameEng`, `ayatId`, `ayatNumber`, `arabicText`), and copies one Urdu (`translation`, Jalandhry) and one English (`translationEng`, Saheeh International) translation into `ayaat`.
3. `02_mudabbir_schema_v4.sql` for the remaining tables (Module 1 tables in camelCase: `subjectsCategories`, `subjects`, `subject_ayaat`, `ayat_questions`; other modules stay snake_case).
4. Part C of `03` (drop `translator`/`translation`) is deferred.

Backend SQL must use the v4 names. `02_mudabbir_schema.sql` and `99_drop_new_tables.sql` belong to the pre-v4 layout.

**Data conventions** (from `database/README.md`, still valid):
- `ayatId = surahNumber * 1000 + ayatNumber` (2:255 → `2255`). `ayatId = 1001` is 1:1, the bismillah; the backend excludes it from surah lists and serves it separately, and the UI shows it above every surah except 9.
- Arabic text is stored with diacritics and without a leading bismillah.
- `USER` is reserved in Oracle, so the user entity is `app_user`; role subtypes (`learner`, `scholar`, `admin`) share `user_id` and the DB rejects a subtype row whose `app_user.role` doesn't match. Allowed status/role values are enforced by `CHECK` constraints.
- Use the term "subject", not "topic", in code.
- Every schema change must be committed as a `.sql` file in `database/`; never change the DB by hand only. Keep `CHANGE_ME` in `00_setup.sql`.

## Workflow

Work happens via PRs into `main` using `.github/PULL_REQUEST_TEMPLATE.md` (summary, linked issue `Closes #`, screenshots for UI changes, tested on desktop and mobile). Commit messages use conventional prefixes (`feat:`, `chore:`).

## Note

Never add Co-Authored-By trailers or AI attribution lines to commit messages or PR descriptions.
