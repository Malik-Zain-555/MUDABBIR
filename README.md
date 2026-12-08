# Mudabbir

**Subject Specific Study of Quran al-Hakeem.** This is our university final-year project (FYP).

Mudabbir is a web platform for studying the Quran by subject. The **Quran reader** (Arabic, with Urdu and English translations) is live today. Still being built:
- **Subjects:** Quranic subjects, their ayaat and MCQs
- **Micro-Credential Courses (MCC):** units, CLOs, registration, progress and certificates
- **Assessments**
- **AI-generated content:** subject summaries and khutbaat

Live site: https://mudabbir.onrender.com (deploys from `main`)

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
| **frontend/** | `src/App.jsx` chooses the page from `window.location.pathname`: `/` shows `pages/LandingPage.jsx`, and other paths show `pages/QuranReader.jsx`. New pages go in `src/pages/`, components in `src/components/<area>/`, static/mock data in `src/data/`, and CSS in `src/styles/`. The API base URL comes from `VITE_API_URL`. | `src/App.jsx`, `src/pages/*`, `src/components/landing/*` |
| **backend/** | REST API under `/api/...`. `GET /api/all` returns all surahs and ayaat (cached), and `GET /api/sur/{n}/translations` returns Urdu/English. Routes are grouped in `main.py` under `# --- QURAN ROUTES ---`, `# --- AUTH ROUTES ---` and `# --- TEAM ROUTES ---`. It connects to local Oracle when `WALLET_DIR` is empty and to the Oracle Cloud wallet when it's set. | `main.py`, `pyproject.toml`, `.env.example` |
| **database/** | v5 schema: **21 tables, 7 modules**, matching `docs/design-diagrams/Mudabbir - Logical Design.docx` and `5. ERD.png`. | `00_setup.sql`, `01_quran_core.sql`, `load_quran.py`, `02_mudabbir_schema_v5.sql`, [`database/README.md`](database/README.md) |
| **docs/** | Reference only: design diagrams, Logical Design, UI v1 sketches, subject spreadsheets. | |

API responses are often **positional arrays** (a surah is `[number, arabicName, englishName]`), so don't reorder the columns in backend queries.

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

Check: http://localhost:8000/api/sur lists 114 surahs. The backend won't start if the database can't be reached, because the connection pool opens at startup.

### 3. Frontend

```bash
cd frontend
cp .env.example .env        # VITE_API_URL=http://localhost:8000
npm install
npm run dev                 # http://localhost:5173
npm run lint                # must pass before a PR
```

Open http://localhost:5173 for the landing page, and http://localhost:5173/quran for the reader.

If you only work on frontend UI, you can skip steps 1 and 2 and use mock data from `src/data/`. You need the backend running only for API calls.

---

## Team workflow

Full setup and PR rules for contributors: [`CONTRIBUTING.md`](CONTRIBUTING.md).

1. **Pick an issue** assigned to you. It lists the exact files to create or edit, and the milestone tells you the sprint.
2. **Branch from the latest `main`** and name it `<issue-number>-short-name` (for example `9-team-page-scaffold`). **Never push to `main`**, because it deploys to Render.
3. **Commit** with conventional prefixes: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
4. **Database changes** must be a new numbered `.sql` file in `database/` (see its README, section 6). Never change the database by hand only.
5. **Secrets:** never commit `.env` files, wallets or real passwords. Use the `.env.example` files, and keep `CHANGE_ME` in `00_setup.sql`.
6. **Pull request into `main`** using `.github/PULL_REQUEST_TEMPLATE.md`: include a summary and `Closes #<issue>`, add desktop + mobile screenshots for UI changes, and make sure `npm run lint` / `npm run build` pass. Wait for review before merging.
7. **Naming:** say "subject", never "topic", in code. Database column names follow the Logical Design exactly.

## Team

Developed by the Mudabbir team (Malik-Zain-555, Ehtisham-Mongol, Waleed0917) under faculty supervision. Quran text and translations come from [Tanzil.net](https://tanzil.net).
