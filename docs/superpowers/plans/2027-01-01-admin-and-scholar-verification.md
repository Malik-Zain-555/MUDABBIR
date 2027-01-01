# Admin dashboard and scholar verification: implementation plan

> **For agentic workers:** use superpowers:executing-plans.

**Goal:** scholars are verified by an admin; only admins reach the admin dashboard.

**Spec:** `docs/superpowers/specs/2027-01-01-admin-and-scholar-verification-design.md`

**Stack:** FastAPI in `backend/main.py`, Oracle 26ai, React 19 + Tailwind v4.

## Global constraints
- Column names exactly as in the schema; schema changes only in `05_scholar_verification.sql`.
- Proof file: PDF, JPG or PNG, at most 5 MB, type decided by its first bytes.
- A PENDING account counts as email-verified when it has no `email_verification` row.
- Every protected route reads `accountStatus` (and `role`) from the database.
- UI follows `DESIGN.md`; check desktop and 375 px.

## Review focus
- Google sign-in, code entry or password reset must never activate a scholar.
- A blocked admin's or learner's old token must stop working at once.
- Unblocking must not activate an unapproved scholar.
- A file that is not really a PDF/image, or over 5 MB, is refused.
- Approving twice, or deciding an application that is not PENDING, answers 409.

## Task 1: schema, sign-up roles and login states
**Files:** `database/05_scholar_verification.sql`, `backend/main.py` (AUTH), `backend/tests/test_accounts.py`
- Tables `scholar_applications` (PK userId) and `admin_actions`; `ck_users_scholar_qual` becomes `role <> 'SCHOLAR' OR accountStatus <> 'ACTIVE' OR highestQualification IS NOT NULL`.
- `SignupIn.role` and `GoogleIn.role`: `"LEARNER" | "SCHOLAR"`, default LEARNER.
- `user_body` adds `accountStatus`. Verified PENDING/REJECTED scholars get a token from login, verify-email, Google and reset-password.
- Tests: learner flow; `role: ADMIN` is 422; scholar stays PENDING through code, Google and reset; `/profile` is 401 for them; resend creates no code once verified.

## Task 2: application and admin routes, first-admin script
**Files:** `backend/main.py` (new SCHOLAR and ADMIN sections), `backend/create_admin.py`, tests
- `GET|POST /api/scholar/application` (POST multipart; resubmit from REJECTED returns to PENDING).
- `GET /api/admin/overview`, `/applications`, `/applications/{userId}/document`, `/users?q&role&status&offset`, `/history`; `POST /applications/{userId}/approve|reject`, `/users/{userId}/block|unblock`. Body `{remarks}`: required for reject and block.
- Tests: every admin route is 401 without a token and 404 for a learner and a scholar; the review focus cases; history rows are written.

## Task 3: frontend
**Files:** `data/authApi.js`, `data/authData.js`, `data/adminData.js`, `data/adminApi.js`, `components/auth/{RoleChoice,SignupForm,GoogleButton,AuthModal,VerifyEmail}.jsx`, `pages/{ScholarApplicationPage,AdminPage}.jsx`, `components/admin/*`, `components/landing/Navbar.jsx`, `App.jsx`
- Routes `/scholar-application` and `/admin`; non-admins see `NotFoundState`.
- A scholar who is not ACTIVE lands on `/scholar-application` after login.
- Verify: `npm run lint && npm run build`, then a browser run of the whole flow against the real backend, desktop and mobile.

## Task 4: documents
`database/README.md`, `backend/README.md`, `CLAUDE.md`, `PROJECT.md`, `PROGRESS.md`.
