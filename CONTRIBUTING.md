# Contributing to Mudabbir

New-laptop setup for team members (Ehtisham, Waleed). Do all steps before you start coding. Project rules for Claude Code live in [`CLAUDE.md`](CLAUDE.md); database details in [`database/README.md`](database/README.md).

## 0. Prerequisites

- Git, and GitHub CLI logged in as **your own** account: `gh auth login`, then check with `gh auth status`.
- Node.js LTS (for `frontend/`).
- Python 3 and [`uv`](https://docs.astral.sh/uv/) (for `backend/`; `uv` installs the Python version in `backend/.python-version` itself).
- Oracle Database 26ai Free (local, `localhost:1521/FREEPDB1`) and SQL Developer.
- Claude Code.

## 1. Pull latest `main` and set up `.env` files

```bash
git checkout main
git pull origin main
```

- Copy `backend/.env.example` → `backend/.env` and set your local Oracle `DB_PASSWORD`. Leave `WALLET_DIR` and `WALLET_PASSWORD` empty for local Oracle 26ai. `GOOGLE_CLIENT_ID` is already filled in.
- Copy `frontend/.env.example` → `frontend/.env`. `VITE_API_URL` and `VITE_GOOGLE_CLIENT_ID` are already filled in.

Never commit `.env` files.

## 2. Build your local Oracle 26ai database (23 project tables, 36 FKs)

Run in this order (full details in [`database/README.md`](database/README.md)):

1. In SQL Developer, connect as SYS → run `database/00_setup.sql`. Replace `CHANGE_ME` with your local password, but **do not commit** that change.
2. Connect as `mudabbir` → run `database/01_quran_core.sql`.
3. In a terminal inside `database/`:
   ```bash
   pip install oracledb
   python load_quran.py --check   # reads the CSVs only; should end with "Files look good."
   python load_quran.py           # asks for the mudabbir password (or set DB_PASSWORD)
   ```
   It should print `sur 114 OK`, `ayaat 6236 OK` and 558 rukus.
4. Connect as `mudabbir` → run in order:
   - `database/02_mudabbir_schema_v5.sql`
   - `database/03_team_showcase.sql`
   - `database/03_team_showcase_seed.sql`
   - `database/04_auth_verification.sql`
5. Run `SELECT COUNT(*) FROM user_tables;` and check it returns **23**.

## 3. Check the backend and frontend run

```bash
cd backend && uv sync && uv run fastapi dev main.py   # http://localhost:8000/docs should open
cd frontend && npm install && npm run dev             # http://localhost:5173 should open
```

Before opening a PR, `npm run lint` and `npm run build` (in `frontend/`) must pass.

## 4. Configure Git and Claude Code on your laptop

Git must use **your own** GitHub name and email. Check:

```powershell
git config user.name
git config user.email
```

If either is wrong or empty, set it:

```powershell
git config --global user.name "Your-GitHub-Username"
git config --global user.email "you@example.com"
```

Turn off Claude's Co-Authored-By trailers so Claude isn't added as a commit author (PowerShell):

```powershell
$p = "$env:USERPROFILE\.claude\settings.json"
New-Item -ItemType Directory -Force (Split-Path $p) | Out-Null
$c = if (Test-Path $p) { Get-Content $p -Raw | ConvertFrom-Json } else { [PSCustomObject]@{} }
$c | Add-Member -NotePropertyName "attribution" -NotePropertyValue ([PSCustomObject]@{ commit = ""; pr = "" }) -Force
$c | Add-Member -NotePropertyName "includeCoAuthoredBy" -NotePropertyValue $false -Force
[IO.File]::WriteAllText($p, ($c | ConvertTo-Json -Depth 10))
```

(`attribution` is the current setting; `includeCoAuthoredBy` is the older one, kept for older Claude Code versions. The file is written as UTF-8 without a BOM.)

Inside Claude Code, set `/model` → Sonnet and `/effort` → medium, and start a fresh conversation per issue, so we don't burn through our shared usage limit.

## 5. Branching, design system and PR rules

- **Branch** from the latest `main`, named `<issue-number>-short-name` (e.g. `9-team-page-scaffold`). Never push to `main` (it deploys to Render).
- **Design system:** use the Tailwind v4 `@theme` tokens (`bg-emerald-deep`, `bg-alabaster`, `text-gold-accent`, `font-arabic`, ...) and the shared components (`<PageShell>`, `<PageHero>`, `<RevealOnScroll>`) described in [`DESIGN.md`](DESIGN.md), so your pages match the rest of the app. No raw hex colours or font-family strings in JSX.
- **Ehtisham (#6, #7, #8):** put FastAPI endpoints under `# --- AUTH ROUTES ---` in `backend/main.py`.
- **Waleed (#9–#13):** work strictly in order starting with #9, and put FastAPI endpoints under `# --- TEAM ROUTES ---` in `backend/main.py`.
- **Database changes:** a new numbered `.sql` file in `database/` (`05_...` onwards). Never edit `00`–`04`.
- **Commits:** conventional prefixes (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`), no AI attribution lines.
- **Progress:** add a row to the change log in [`PROGRESS.md`](PROGRESS.md) in the same PR.
- **PR:** open it with `gh pr create` using the PR template, with `Closes #<issue-number>` and desktop + mobile screenshots for UI changes. Then **stop**: never run `gh pr merge` or use `--admin`. Malik-Zain-555 reviews and squash-merges into `main`.
