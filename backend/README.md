# Mudabbir backend

FastAPI app in `main.py`, talking to Oracle through `oracledb`. See the root [`README.md`](../README.md) for setup.

## Why the Quran reader doesn't call this API

Render's free web services sleep after ~15 minutes without traffic, and waking one up (container start + Oracle
wallet connection + queries) took up to a minute. The Quran text never changes, so the reader loads static copies
of the API responses from the frontend's own host instead (a CDN that never sleeps), and keeps them in the
browser's Cache Storage for repeat visits:

| Static file (frontend) | Same shape as |
|---|---|
| `frontend/public/quran/all.json` | `GET /api/all` |
| `frontend/public/quran/tr/{n}.json` | `GET /api/sur/{n}/translations` |

Regenerate them only after reloading the Quran tables, then commit the output:

```
uv run python export_quran_static.py
```

If the content changes, also bump `QURAN_CACHE` in `frontend/src/components/reader/readerUtils.js` so browsers
drop their stored copy.

## Speed settings in `main.py`

- GZip on every response over 1 KB (`/api/all`: 1.34 MB → ~270 KB).
- `/api/all` is cached in memory and warmed at startup, so the first request after a restart doesn't run the queries.
- Quran routes send `Cache-Control: public, max-age=86400`.
- The pool pings idle connections (`ping_interval=60`) so connections dropped by Oracle Cloud are replaced.
- `GET /api/health` returns `{"ok": true}` without touching the database.

## Keeping the API awake (optional, for future dynamic routes)

To stop the free Render service sleeping (useful once auth/subjects/team routes exist), point a free uptime pinger
(UptimeRobot, cron-job.org) at `https://<backend>.onrender.com/api/health` every 10 minutes. One always-on service
is ~730 h/month, inside Render's 750 free hours.

## Admins and scholar verification

Run `database/05_scholar_verification.sql` first. Then create the first admin (there is no web route for this):

```
uv run python create_admin.py
```

It uses the database in `backend/.env`, so point that at the cloud database to create the live site's admin. Proof documents are stored in `SCHOLAR_APPLICATIONS` and served only to admins.

Tests need a throwaway local database and refuse to run with a cloud wallet:

```
uv run --with pytest pytest tests
```
