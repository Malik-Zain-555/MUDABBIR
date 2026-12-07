-- =====================================================================
-- 03_team_showcase_seed.sql
-- Sample rows for TEAM_MEMBERS (1 supervisor + 3 developers).
--
-- RUN AFTER : 03_team_showcase.sql
-- CONNECT AS: user MUDABBIR, then F5 (Run Script)
-- SAFE TO RE-RUN: it empties TEAM_MEMBERS first, then inserts and
--                 commits, so every run gives the same rows.
--
-- The text below is PLACEHOLDER content. Issues #10-#13 replace it with
-- the real names, bios, photos and CVs by editing THIS file only.
-- education / experience / skills / referencesText: one item per line.
-- photoUrl / cvUrl stay NULL until the files exist in frontend/public.
-- Keep the slugs stable: shared links (/team?member=<slug>) use them.
-- =====================================================================

DELETE FROM team_members;

INSERT INTO team_members (slug, fullName, roleTitle, memberType, department, contribution,
    shortBio, fullBio, education, experience, skills, referencesText,
    photoUrl, cvUrl, email, linkedinUrl, githubUrl, displayOrder, isActive)
VALUES ('project-supervisor', 'Project Supervisor', 'FYP Supervisor', 'SUPERVISOR',
    'Faculty of Computing, Riphah International University',
    'Supervises the Mudabbir final year project.',
    'Placeholder bio for the project supervisor.',
    'Placeholder full biography for the project supervisor. Replace it in 03_team_showcase_seed.sql (issue #11).',
    'PhD (placeholder)' || CHR(10) || 'MS (placeholder)',
    'Faculty member (placeholder)',
    'Research supervision' || CHR(10) || 'Software engineering',
    'Available on request',
    NULL, NULL, NULL, NULL, NULL, 1, 1);

INSERT INTO team_members (slug, fullName, roleTitle, memberType, department, contribution,
    shortBio, fullBio, education, experience, skills, referencesText,
    photoUrl, cvUrl, email, linkedinUrl, githubUrl, displayOrder, isActive)
VALUES ('malik-zain', 'Malik Zain', 'Team Lead, Database and Backend', 'DEVELOPER',
    'BS Computer Science',
    'Oracle schema v5, FastAPI backend and the Quran reader.',
    'Placeholder bio for Malik Zain.',
    'Placeholder full biography. Replace it in 03_team_showcase_seed.sql (issue #11).',
    'BS Computer Science, Riphah International University (placeholder)',
    'Mudabbir FYP (placeholder)',
    'Oracle SQL' || CHR(10) || 'Python and FastAPI' || CHR(10) || 'React',
    'Available on request',
    NULL, NULL, NULL, NULL, 'https://github.com/Malik-Zain-555', 2, 1);

INSERT INTO team_members (slug, fullName, roleTitle, memberType, department, contribution,
    shortBio, fullBio, education, experience, skills, referencesText,
    photoUrl, cvUrl, email, linkedinUrl, githubUrl, displayOrder, isActive)
VALUES ('ehtisham', 'Ehtisham', 'Developer, Landing Page and Authentication', 'DEVELOPER',
    'BS Computer Science',
    'Landing page, sign-up, login and email verification.',
    'Placeholder bio for Ehtisham.',
    'Placeholder full biography. Replace it in 03_team_showcase_seed.sql (issue #11).',
    'BS Computer Science, Riphah International University (placeholder)',
    'Mudabbir FYP (placeholder)',
    'React' || CHR(10) || 'Tailwind CSS' || CHR(10) || 'FastAPI',
    'Available on request',
    NULL, NULL, NULL, NULL, 'https://github.com/Ehtisham-Mongol', 3, 1);

INSERT INTO team_members (slug, fullName, roleTitle, memberType, department, contribution,
    shortBio, fullBio, education, experience, skills, referencesText,
    photoUrl, cvUrl, email, linkedinUrl, githubUrl, displayOrder, isActive)
VALUES ('waleed', 'Waleed', 'Developer, Team and Supervisor Showcase', 'DEVELOPER',
    'BS Computer Science',
    'Team page, bio modal, CV viewer and shareable links.',
    'Placeholder bio for Waleed.',
    'Placeholder full biography. Replace it in 03_team_showcase_seed.sql (issue #11).',
    'BS Computer Science, Riphah International University (placeholder)',
    'Mudabbir FYP (placeholder)',
    'React' || CHR(10) || 'FastAPI' || CHR(10) || 'Oracle SQL',
    'Available on request',
    NULL, NULL, NULL, NULL, 'https://github.com/Waleed0917', 4, 1);

COMMIT;

-- Check: 4 rows, supervisor first
SELECT displayOrder, slug, fullName, memberType FROM team_members ORDER BY displayOrder;
