# Mudabbir

**Subject Specific Study of Quran al-Hakeem.** This is our university final-year project (FYP).

Mudabbir is a web platform for studying the Quran by subject. The **Quran reader** (Arabic, with Urdu and English translations) is live today. Still being built:
- **Subjects:** Quranic subjects, their ayaat and MCQs
- **Micro-Credential Courses (MCC):** units, CLOs, registration, progress and certificates
- **Assessments**
- **AI-generated content:** subject summaries and khutbaat

Live site: https://mudabbir.onrender.com (deploys from `main`). The reader loads the Quran from static files on the frontend host, so it opens instantly even when the free Render backend is asleep.

## Project documents

| File | What it covers |
|---|---|
| [`PROJECT.md`](PROJECT.md) | What Mudabbir is, why, scope, architecture and folder structure |
| [`PROGRESS.md`](PROGRESS.md) | Status, next steps and change log |
| [`DESIGN.md`](DESIGN.md) | Design system and UI rules |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | New-laptop setup and PR rules |
| [`database/README.md`](database/README.md) | Database setup, tables and conventions |
| [`docs/README.md`](docs/README.md) | Index of diagrams, templates and research |
| [`CLAUDE.md`](CLAUDE.md) | Instructions for Claude Code |

---

## Architecture

```
MUDABBIR/
├── frontend/   React 19 + Vite + Tailwind v4 (plain JSX, no router library)
├── backend/    FastAPI in one file (backend/main.py), Oracle via python-oracledb
├── database/   Oracle 26ai SQL scripts + one-time Python CSV loaders (not part of the running app)
└── docs/       Logical Design, ERD and other diagrams, UI sketches (docs/ui_v-1/), FYP blueprint
```

| Part | What it does | Key files |
|---|---|---|
| **frontend/** | `src/App.jsx` chooses the page from `window.location.pathname`: `/` shows `pages/LandingPage.jsx`, `/subjects`, `/mcc`, `/khutbaat` and `/account` show their pages, `/login`, `/signup` and the other auth paths open the login popup, and any other path shows `pages/QuranReader.jsx` (Surah and Parah modes, verse and Mushaf views, deep links such as `?surah=2` or `?parah=30`). The reader reads the Quran from static JSON in `public/quran/` (see below), not from the API. New pages go in `src/pages/`, components in `src/components/<area>/`, static/mock data in `src/data/`, and CSS in `src/styles/`. The API base URL for other calls comes from `VITE_API_URL`. | `src/App.jsx`, `src/pages/*`, `src/components/reader/*`, `public/quran/` |
| **backend/** | REST API under `/api/...`. `GET /api/all` returns all surahs and ayaat (cached in memory and loaded at startup), `GET /api/sur/{n}/translations` returns Urdu/English, and `GET /api/health` is a ping route that doesn't touch the database. Responses are gzipped. `export_quran_static.py` copies the Quran routes into the frontend's static files. Routes are grouped in `main.py` under `# --- QURAN ROUTES ---`, `# --- AUTH ROUTES ---` and `# --- TEAM ROUTES ---`. It connects to local Oracle when `WALLET_DIR` is empty and to the Oracle Cloud wallet when it's set. | `main.py`, `export_quran_static.py`, [`backend/README.md`](backend/README.md) |
| **database/** | v5 schema: **21 tables in 7 modules**, matching `docs/design-diagrams/Mudabbir - Logical Design.docx` and `5. ERD.png`, plus `TEAM_MEMBERS` and `EMAIL_VERIFICATION` from the `03`/`04` migrations (23 tables, 36 FK constraints). | `00_setup.sql`, `01_quran_core.sql`, `load_quran.py`, `02_mudabbir_schema_v5.sql`, `03_*`, `04_auth_verification.sql`, [`database/README.md`](database/README.md) |
| **docs/** | Reference only: design diagrams, Logical Design, UI v1 sketches, subject spreadsheets. | |

API responses and the static Quran files are often **positional arrays** (a surah is `[number, arabicName, englishName, revelationPeriod, totalAyaat, totalRukuhaat]`, an ayah is `[number, text]`), so don't reorder the columns in backend queries.

### Quran data loading

Render's free backend sleeps after about 15 minutes without traffic, and waking it took up to a minute. The Quran text never changes, so the reader loads static copies of the API responses from the frontend host instead:

| Static file | Same shape as |
|---|---|
| `frontend/public/quran/all.json` | `GET /api/all` |
| `frontend/public/quran/tr/{n}.json` | `GET /api/sur/{n}/translations` |

The browser keeps them in Cache Storage (`mudabbir-quran-v1`), so repeat visits load from the device. After reloading the Quran tables, regenerate and commit them with `cd backend && uv run python export_quran_static.py`, and bump `QURAN_CACHE` in `frontend/src/components/reader/readerUtils.js` if the text changed. Details are in [`backend/README.md`](backend/README.md).

---

## Quick start (local)

You need **Oracle AI Database 26ai Free** + SQL Developer, **Python** with [uv](https://docs.astral.sh/uv/) (backend: Python 3.15, see `backend/.python-version`), and **Node.js** (LTS) with npm.

Setting up a new laptop as a team member? Follow the full checklist in [`CONTRIBUTING.md`](CONTRIBUTING.md).

### 1. Database (once)

Follow [`database/README.md`](database/README.md). In short:

1. As SYS on `localhost:1521/FREEPDB1`, run `00_setup.sql` (put your own password in place of `CHANGE_ME`, but don't commit it).
2. As `mudabbir`, run `01_quran_core.sql`.
3. `cd database`, `pip install oracledb`, `python load_quran.py --check`, then `python load_quran.py`.
4. As `mudabbir`, run `02_mudabbir_schema_v5.sql`. Its checks should show 21 tables and 35 FK constraints.
5. As `mudabbir`, run `03_team_showcase.sql`, `03_team_showcase_seed.sql` and `04_auth_verification.sql`. The checks in `04` should show 23 tables and 36 FK constraints.
6. Run any later numbered migrations (`05_...`) in order.

### 2. Backend

```bash
cd backend
cp .env.example .env        # set DB_PASSWORD; leave WALLET_DIR empty for local Oracle
uv sync
uv run fastapi dev main.py  # http://localhost:8000  (API docs: /docs)
```

Check: http://localhost:8000/api/health returns `{"ok":true}` and http://localhost:8000/api/sur lists 114 surahs. The backend won't start if the database can't be reached, because the connection pool opens at startup.

### 3. Frontend

```bash
cd frontend
cp .env.example .env        # VITE_API_URL=http://localhost:8000
npm install
npm run dev                 # http://localhost:5173
npm run lint                # must pass before a PR
```

Open http://localhost:5173 for the landing page, http://localhost:5173/quran for the reader, and `/subjects`, `/mcc` or `/khutbaat` for the other pages.

If you only work on frontend UI, you can skip steps 1 and 2. The reader uses the static files in `public/quran/` and the other pages use mock data from `src/data/`, so you need the backend only for new API work.

---

## Team workflow

Full setup and PR rules for contributors: [`CONTRIBUTING.md`](CONTRIBUTING.md).

1. **Pick an issue** assigned to you. It lists the exact files to create or edit, and the milestone tells you the sprint.
2. **Branch from the latest `main`** and name it `<issue-number>-short-name` (for example `9-team-page-scaffold`). **Never push to `main`**, because it deploys to Render.
3. **Commit** with conventional prefixes: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
4. **Database changes** must be a new numbered `.sql` file in `database/` (see its README, section 6). Never change the database by hand only.
5. **Secrets:** never commit `.env` files, wallets or real passwords. Use the `.env.example` files, and keep `CHANGE_ME` in `00_setup.sql`.
6. **Pull request into `main`** using `.github/PULL_REQUEST_TEMPLATE.md`: include a summary and `Closes #<issue>`, add desktop + mobile screenshots for UI changes, and make sure `npm run lint` / `npm run build` pass. Then stop: only the repository lead (Malik-Zain-555) merges, after review, with `gh pr merge <number> --squash --delete-branch` (one clean commit per PR, no merge commits).
7. **Naming:** say "subject", never "topic", in code. Database column names follow the Logical Design exactly.

## Team

Developed by the Mudabbir team (Malik-Zain-555, Ehtisham-Mongol, Waleed0917) under faculty supervision. Quran text and translations come from [Tanzil.net](https://tanzil.net).
