// Hard-coded sample data for the landing page.
// The backend has no routes for any of this yet. Replace with API calls later.

// TODO: confirm the real route of the Quran reader once routing is decided.
export const QURAN_PATH = "/quran";
export const SUBJECTS_PATH = "/subjects";
export const MCC_PATH = "/mcc";
export const KHUTBAAT_PATH = "/khutbaat";

export const navLinks = [
  { label: "Home", href: "/", type: "link" },
  { label: "Read Quran", href: QURAN_PATH, type: "link" },
  { label: "Subjects", href: SUBJECTS_PATH, type: "link" },
  { label: "Courses", href: MCC_PATH, type: "link" },
  { label: "Khutbaat", href: KHUTBAAT_PATH, type: "link" },
  { label: "Login", href: "/login", type: "auth", mode: "login" },
  { label: "Sign up", href: "/signup", type: "auth", mode: "signup" },
];

export const services = [
  {
    id: "quran-reader",
    title: "Quran Reader",
    blurb: "Read the Quran ayah by ayah, right in your browser.",
    arabic: "القرآن الكريم",
    live: true,
    href: QURAN_PATH,
    cta: "Open the Quran reader",
  },
  {
    id: "subject-study",
    title: "Subject-wise Study",
    blurb: "Follow a theme such as patience, justice or family through the Quran.",
    arabic: "الموضوعات",
    live: true,
    href: SUBJECTS_PATH,
    cta: "Explore subjects",
  },
  {
    id: "mcc",
    title: "Micro-Credential Courses",
    blurb: "Short courses with a certificate when you finish.",
    arabic: "الدورات",
    live: true,
    href: MCC_PATH,
    cta: "Browse courses",
  },
  {
    id: "ai-duroos",
    title: "AI Duroos and Khutbat",
    blurb: "Lessons and sermons drafted by AI from the Quran topics you study.",
    arabic: "دروس وخطب",
    live: true,
    href: KHUTBAAT_PATH,
    cta: "Read duroos and khutbaat",
  },
];

export const marqueeText =
  "Welcome to Mudabbir. Read the Quran today. More study tools are on the way.";

export const stats = [
  { label: "Total Topics", value: 120 },
  { label: "Total Users", value: 2450 },
  { label: "Total Courses", value: 18 },
];
