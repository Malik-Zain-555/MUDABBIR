# Project

What Mudabbir is, why it exists, what is in scope and how the parts fit together. For what is done and what is next, see [`PROGRESS.md`](PROGRESS.md).

## What it is

**Mudabbir: Subject Specific Study of Quran al-Hakeem** is a university final-year project (FYP). It is a web platform for studying the Quran **by subject** instead of only surah by surah. A learner picks a subject, reads the ayaat about it with a summary, answers questions, and can take a short course on it.

Live site: <https://mudabbir.onrender.com>

## Why it is needed

- **Most Quran reading is linear.** To learn what the Quran says about the angels, a learner has to collect ayaat from many surahs alone.
- **There is no guided path.** A list of ayaat is not a course with outcomes, progress and assessment.
- **Preparing a dars or khutba is slow.** Teachers and khateebs collect ayaat and explanations by hand.
- **Trust matters.** A general AI chatbot can misquote an ayah. Here the text must come from a verified source.

## Rules the product must follow

1. Quran text always comes from the verified database (Tanzil), never from an AI model's memory.
2. Every claim in generated content cites its ayah.
3. If there is not enough evidence, the system says so instead of guessing.
4. Mudabbir is a study aid, not a fatwa engine.
5. A qualified person reviews subject content and generated output.

## Users

| Role | What they do |
|---|---|
| Learner | Reads the Quran, studies subjects, takes courses and assessments |
| Scholar | Prepares and reviews subjects, courses and khutbaat |
| Admin | Approves users and content |

Learners and scholars can sign up. A learner is active once the email code is entered. A scholar then sends a qualification and proof document, and waits for an admin at `/scholar-application`. Admins are created only with `backend/create_admin.py` and work at `/admin`. Scholars have no content tools yet.

## Modules

| Module | What the learner gets | State on `main` |
|---|---|---|
| Quran reader | Arabic with Urdu and English, by Surah or Parah, verse or Mushaf view | Works on real data |
| Accounts | Email and Google sign-up, email verification, password reset, profile | Works with the backend |
| Subjects | Ayaat, summary and questions for each subject | UI only, mock data |
| Micro-Credential Courses (MCC) | Units, CLOs, offerings, reviews, registration | UI only, mock data |
| Duroos and Khutbaat | Sermon-style lessons with an outline and PDF print | UI only, mock data, no AI yet |
| Assessments | Graded tests inside a course | Database tables only |
| Team showcase | Supervisor and team profiles with CVs | Database table only |

## Scope

**Subjects:** only the six articles of faith, all in the category *Iman (Beliefs)*. The ids are those in `frontend/src/data/subjectsData.js`.

| Id | Subject |
|---|---|
| 1 | At-Tawheed (Oneness of Allah) |
| 2 | Al-Mala'ikah (The Angels) |
| 3 | As-Suhuf (The Revealed Books) |
| 4 | Ar-Risalah (Prophethood) |
| 5 | Al-Akhirah (The Hereafter) |
| 6 | Al-Qadr (Divine Decree) |

**Courses:** one, *Emaaniyat: Foundations of Faith*, with one unit per subject. Duroos and khutbaat use only these six subjects. Don't add other subjects or courses until the scope grows.

**FYP Part 1:** requirements and design, the full database, the reader, accounts, the UI of the main modules, and subject research.

**FYP Part 2:** connect the mock pages to the database, scholar and admin panels, semantic search, AI-generated summaries and khutbaat, graded assessments, course progress and certificates, and evaluation. The AI plan is in [`docs/fyp-extras/Mudabbir FYP Blueprint.md`](docs/fyp-extras/Mudabbir%20FYP%20Blueprint.md).

## Architecture

```
Browser
  │
  ├── Quran text ──▶ static JSON on the frontend host (public/quran/)
  │
  └── Accounts ────▶ FastAPI (backend/main.py) ──▶ Oracle 26ai
                          │
                          ├──▶ Google (checks sign-in tokens)
                          └──▶ Brevo (sends emails)
```

| Part | Technology | Why |
|---|---|---|
| Frontend | React 19, Vite, Tailwind v4, plain JSX | Component-based, and simple enough for the whole team |
| Backend | FastAPI (Python) | Input validation and automatic API docs; Python also suits the AI work in Part 2 |
| Database | Oracle 26ai, local Free edition or Autonomous Cloud | Strong constraints, and built-in vector search for Part 2 |
| Accounts | Argon2 password hashes, 7-day JWT, Google sign-in | Passwords are never stored in plain text |
| Email | Brevo HTTPS API | Render's free plan can block mail-server ports |
| Hosting | Render, deployed from `main` | Free tier |

### Main flows

**Reading.** The reader loads all the Arabic text from one static file and keeps it in the browser. It fetches Urdu and English one surah at a time, only when they are switched on. It never waits for the backend, which sleeps on the free plan.

**Signing up by email.** The backend creates a `PENDING` account and emails a 6-digit code that lasts 15 minutes and allows 5 tries. The right code makes the account `ACTIVE` and logs the user in.

**Signing in with Google.** The backend checks Google's token, then finds, links or creates the account. No code is needed, because Google has already verified the email.

**Resetting a password.** The user gets an emailed link that works once, for 30 minutes.

**Quran data.** CSV files → `load_quran.py` → Oracle → `export_quran_static.py` → `frontend/public/quran/`.

## Folder structure

```
MUDABBIR/
├── README.md          Start here: overview and quick start
├── PROJECT.md         What, why, scope, architecture (this file)
├── PROGRESS.md        Status, next steps, change log
├── DESIGN.md          Design system and UI rules
├── CONTRIBUTING.md    New-laptop setup and PR rules
├── CLAUDE.md          Instructions for Claude Code
├── .github/           PR and issue templates
├── frontend/
│   ├── public/        Static files: Quran JSON, brand images, hero photos
│   └── src/
│       ├── App.jsx    Path → page map
│       ├── pages/     One component per page
│       ├── components/
│       │   ├── ui/    Shared kit used by every page
│       │   └── <area>/   account, auth, khutbaat, landing, mcc, reader, subjects
│       ├── data/      Mock data, page text and API helpers
│       ├── styles/    CSS that Tailwind can't express
│       └── index.css  Design tokens
├── backend/
│   ├── main.py        The whole API
│   └── export_quran_static.py   Writes the static Quran files
├── database/          Numbered SQL scripts, CSV data and loaders
└── docs/              Diagrams, templates and research (index: docs/README.md)
```

## Team

| Member | GitHub | Main work |
|---|---|---|
| Zain Ali (lead) | Malik-Zain-555 | Database, backend, reader, design system, subject pages, reviews and merges |
| Ehtisham Hussain | Ehtisham-Mongol | Landing page, accounts, navigation and list pages |
| Waleed Ahmad | Waleed0917 | Logical Design and diagrams, team showcase |

Supervisor: Dr. Muhammad Sajid Qureshi.

## Glossary

| Term | Meaning |
|---|---|
| Ayah, ayaat | Verse, verses |
| Surah | Chapter (114) |
| Parah (Juz) | One of 30 parts of the Quran |
| Ruku | A section within a surah |
| Mushaf | The printed page layout of the Quran |
| Dars, duroos | Lesson, lessons |
| Khutba, khutbaat | Sermon, sermons |
| MCC | Micro-Credential Course |
| CLO | Course Learning Outcome |
