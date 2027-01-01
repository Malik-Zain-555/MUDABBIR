# Admin dashboard and scholar verification: design

Approved 2027-01-01.

## Intent
Only verified people act as scholars, and an admin has one place to check them and manage accounts.

## Goals
- Sign-up asks Learner or Scholar. Learners confirm the email code and are in.
- Scholars confirm the code, then submit an application that an admin approves or rejects.
- An admin dashboard that the server refuses to everyone but an ACTIVE ADMIN.

## Non-goals
Course and content controls, and a scholar dashboard: Subjects, MCC and Khutbaat are still mock data.

## Anti-goals
Anyone being able to sign up as admin; proof documents reachable by a public URL; collecting government ID numbers.

## Approaches
- **Documents in Oracle (chosen):** private, survives Render restarts, backed up with the data; uses database space, so files are capped at 5 MB.
- Server disk: simple, but Render's free disk is wiped on deploy.
- Outside file storage: scales better, but adds a service and keys.

## Design
- **Sign-up:** a Learner / Scholar choice, also applied to Google sign-up. Login does not ask; the account knows its role.
- **Application:** highest qualification, institution, field of study, years of experience, current position, one degree or sanad (PDF, JPG or PNG, 5 MB), optional reference contact.
- **Status:** a PENDING scholar can log in only to the application page ("not submitted", "under review"). A REJECTED scholar sees the reason and can resubmit. Approval makes the account ACTIVE and emails them; rejection needs a reason and emails it.
- **Admin:** overview counts; scholar applications (view document, approve, reject); users (search, filter, block, unblock); action history. An admin cannot block themselves or another admin.
- **First admin:** a command-line script promotes or creates it. No route can create an admin.
- **Access:** every `/api/admin/*` route reads the role and status from the database on each request. The page itself shows "not found" to non-admins.
- **Database:** new migration `05_scholar_verification.sql` for the application and the action history. Existing column names stay.

## Left to the builder
Layout (per `DESIGN.md`), route names, paging sizes.
