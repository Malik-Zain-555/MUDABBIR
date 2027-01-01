# Progress

What is done, what is open and what comes next. For what the project is, see [`PROJECT.md`](PROJECT.md).

**Last updated:** 2027-01-01

**Next milestone:** FYP Part 1 progress presentation, expected between 30 Dec 2026 and 10 Jan 2027 (exact date not confirmed).

## How to update this file

Update it in the same PR as the work:

1. Add a row at the top of the [change log](#change-log).
2. Move the item in [Status](#status), and tick it off under [Next](#next) if it is there.
3. Change "Last updated".

## Status

### Done

- Proposal, design diagrams and Logical Design
- Database v5: 23 tables, with all 6,236 ayaat loaded
- Quran reader: Surah and Parah modes, verse and Mushaf views, Urdu and English, deep links
- Accounts: email and Google sign-in, email verification, password reset, profile
- Landing page
- Learner or Scholar sign-up, scholar verification and the admin dashboard
- UI for Subjects, MCC and Khutbaat, on mock data
- Shared design system
- Subject research: The Angels, Ar-Risalah

### Not started

| Issue | What | Owner |
|---|---|---|
| [MUDABBIR#9](https://github.com/Malik-Zain-555/MUDABBIR/issues/9) | Team page: scaffold, route and data | Waleed |
| [MUDABBIR#10](https://github.com/Malik-Zain-555/MUDABBIR/issues/10) | Team page: interactive cards | Waleed |
| [MUDABBIR#11](https://github.com/Malik-Zain-555/MUDABBIR/issues/11) | Team page: full bio with tabs | Waleed |
| [MUDABBIR#12](https://github.com/Malik-Zain-555/MUDABBIR/issues/12) | Team page: CV viewer and PDF download | Waleed |
| [MUDABBIR#13](https://github.com/Malik-Zain-555/MUDABBIR/issues/13) | Team page: shareable links | Waleed |

"Not started" means there is no branch or PR on GitHub yet. These five were due with Sprint 3 on 9 Dec 2026.

## Next

### Before the Part 1 presentation

- [ ] Team showcase (issues 9 to 13, in order)
- [ ] Research for the other four subjects: Tawheed, As-Suhuf, Al-Akhirah, Al-Qadr
- [ ] Bring the progress slides and project report up to date and add them to `docs/`
- [ ] Prepare and rehearse the demo: landing, reader, subject, course, khutba, sign-up
- [ ] Confirm the presentation date

### Part 2

- [ ] Connect Subjects, MCC and Khutbaat to the database
- [x] Admin dashboard and scholar verification
- [ ] Scholar panel, and course and content controls for admins
- [ ] Semantic search and ranking of ayaat
- [ ] AI-generated summaries and khutbaat, with citations
- [ ] Graded assessments, course progress and certificates
- [ ] Evaluation

## Known gaps

- The only automated tests cover accounts, scholar verification and the admin routes (`backend/tests/`).
- Subjects, MCC and Khutbaat show mock data, including sample scholar names and reviews.
- The backend sleeps on Render's free plan, so the first login after a quiet period is slow.

## Change log

Newest first. One row per merged PR or notable change. PR dates are GitHub merge dates (UTC).

| Date | Change | PR |
|---|---|---|
| 2027-01-01 | FYP-I project report added in `docs/fyp-1-progress/` | |
| 2027-01-01 | Learner or Scholar sign-up, scholar verification and admin dashboard; run `05_scholar_verification.sql` before deploying | |
| 2026-12-31 | Company renamed to TrioAI Solutions (page now at `/trio-ai`); photo carousel and five service cards | |
| 2026-12-29 | Angels summary no longer mentions the internal research sheet | |
| 2026-12-27 | English, Urdu and Arabic summaries for all six subjects (mock data) | |
| 2026-12-27 | Codevora company page at `/codevora` with project detail pages, opened from the footer logo | |
| 2026-12-27 | Landing page footer shows Codevora, the company name, with its logo | |
| 2026-12-22 | Project documents split into `PROJECT.md`, `PROGRESS.md` and `DESIGN.md`; shorter `CLAUDE.md` | |
| 2026-12-17 | Better navbar dropdowns; Subjects, MCC and Khutbaat list pages | 35 |
| 2026-12-11 | Navbar quick-link panels, photo hero, landing redesign | 33 |
| 2026-12-10 | Landing page shows the real subjects, course and duroos | 32 |
| 2026-12-09 | Only read-only inputs are greyed out | 31 |
| 2026-12-09 | Email verification, forgot password, account settings | 30 |
| 2026-12-09 | Sign-up and login popup with Google | 29 |
| 2026-12-08 | Contributor guide and README update | 27, 28 |
| 2026-12-08 | Reader loads the Quran from static JSON | 26 |
| 2026-12-07 | Reader redesign: Parah mode, Mushaf flow, deep links | 25 |
| 2026-12-07 | Design system: Tailwind v4 tokens, motion, icons | 24 |
| 2026-12-07 | Subjects, MCC and Khutbaat pages on mock data | 21, 22, 23 |
| 2026-12-07 | Team showcase and email verification tables | 17 |
| 2026-12-07 | Database v5 with camelCase columns | 14, 16 |
| 2026-12-07 | Reader split into its own page; Google client ID in env examples | 5, 15 |
| 2026-12-05 | First landing page; PR template | 3, 4 |
| 2026-12-01 | Urdu and English translations | |
| 2026-11-29 | First reader, with verse and page modes | |
| 2026-11-28 | FastAPI backend, React frontend, cloud database loader | |
| 2026-11-25 | Subject research for The Angels; first UI sketches | |
| 2026-11-17 | Final design diagrams and SQL files | |
| 2026-11-14 | Oracle 26ai setup and Quran loader | |
| 2026-10-04 | Project Proposal and Plan (Template 04) | |
| 2026-09-11 | Project started; proposal presentation | |
