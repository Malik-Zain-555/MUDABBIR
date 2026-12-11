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

// Hero carousel: one slide per service (text on the left, photos on the right).
export const services = [
  {
    id: "quran-reader",
    // Openly licensed photos (via Openverse). CC BY / BY-SA need the credit shown;
    // CC0 photos need none, so their credit is empty.
    photos: {
      background: { src: "/hero/quran-reader-bg.jpg", credit: "dullhunk (CC BY-SA 2.0)" },
      frames: [
        { src: "/hero/quran-reader-1.jpg", alt: "A folding Quran stand (rehal)", credit: "" },
        { src: "/hero/quran-reader-2.jpg", alt: "A man reading the Quran", credit: "" },
      ],
    },
    eyebrow: "Read Quran",
    arabic: "القرآن الكريم",
    title: "Read the Quran, ayah by ayah",
    blurb:
      "All 114 surahs in Arabic, with Urdu and English side by side. Read by surah or by parah, or let the text flow like a printed Mushaf.",
    facts: ["114 Surahs", "6,236 Ayaat", "30 Parahs"],
    live: true,
    href: QURAN_PATH,
    cta: "Open the Quran reader",
  },
  {
    id: "subject-study",
    // Openly licensed photos (via Openverse). CC BY / BY-SA need the credit shown;
    // CC0 photos need none, so their credit is empty.
    photos: {
      background: { src: "/hero/subject-study-bg.jpg", credit: "" },
      frames: [
        { src: "/hero/subject-study-1.jpg", alt: "A hand holding an open Quran", credit: "" },
        { src: "/hero/subject-study-2.jpg", alt: "Hands holding a small mushaf", credit: "Jorge Franganillo (CC BY 2.0)" },
      ],
    },
    eyebrow: "Subjects",
    arabic: "الموضوعات",
    title: "One subject, the whole Quran",
    blurb:
      "Tawheed, the angels, the revealed books, the messengers, the Hereafter and divine decree: each subject gathers its ayaat in one place, with a scholar's summary and questions to reflect on.",
    facts: ["Ayaat gathered by theme", "Scholar summaries", "Reflection questions"],
    live: true,
    href: SUBJECTS_PATH,
    cta: "Explore subjects",
  },
  {
    id: "mcc",
    // Openly licensed photos (via Openverse). CC BY / BY-SA need the credit shown;
    // CC0 photos need none, so their credit is empty.
    photos: {
      background: { src: "/hero/mcc-bg.jpg", credit: "" },
      frames: [
        { src: "/hero/mcc-1.jpg", alt: "Students studying in a university library", credit: "midnightbreakfastcafe (CC BY 2.0)" },
        { src: "/hero/mcc-2.jpg", alt: "Graduates in caps and gowns", credit: "COD Newsroom (CC BY 2.0)" },
      ],
    },
    eyebrow: "Courses",
    arabic: "الدورات",
    title: "One course, six pillars of faith",
    blurb:
      "Emaaniyat: Foundations of Faith takes you through all six subjects, one unit each, with short assessments and a certificate when you finish. More courses are coming soon.",
    facts: ["6 units", "Short assessments", "Certificate on completion"],
    live: true,
    href: MCC_PATH,
    cta: "View the course",
  },
  {
    id: "ai-duroos",
    // Openly licensed photos (via Openverse). CC BY / BY-SA need the credit shown;
    // CC0 photos need none, so their credit is empty.
    photos: {
      background: { src: "/hero/ai-duroos-bg.jpg", credit: "Prof. Mortel (CC BY 2.0)" },
      frames: [
        { src: "/hero/ai-duroos-1.jpg", alt: "A carved wooden minbar", credit: "Prof. Mortel (CC BY 2.0)" },
        { src: "/hero/ai-duroos-2.jpg", alt: "An imam speaking in a mosque", credit: "" },
      ],
    },
    eyebrow: "Khutbaat",
    arabic: "دروس وخطب",
    title: "AI duroos, scholar approved",
    blurb:
      "Lessons and Friday sermons generated from the subjects you study. A scholar checks and approves every one before it is published.",
    facts: ["AI drafted", "Scholar approved", "Print as PDF"],
    live: true,
    href: KHUTBAAT_PATH,
    cta: "Read duroos and khutbaat",
  },
];

// "Our Services" cards on the landing page (TrendingSection): one photo each,
// kept short because the hero carousel already explains the details.
// `photo` points at a photo in `services` (by slide id and index) so the
// credit stays with the image.
export const servicesUi = [
  {
    key: "subjects",
    arabic: "موضوعات",
    title: "Quranic subjects",
    intro: "One theme, every ayah that speaks to it.",
    cta: "Explore subjects",
    href: SUBJECTS_PATH,
    photo: { slide: "subject-study", index: 0 },
  },
  {
    key: "courses",
    arabic: "دورات",
    title: "Micro-credential course",
    intro: "One course on the six pillars of faith. More coming soon.",
    cta: "View the course",
    href: MCC_PATH,
    photo: { slide: "mcc", index: 0 },
  },
];

// "AI Content Generation" card on the landing page (AiDuroosBox).
export const aiCard = {
  arabic: "دروس وخطب",
  title: "AI duroos and khutbaat",
  intro: "Drafted by AI from the subjects, approved by a scholar before anyone reads them.",
  cta: "Read duroos and khutbaat",
  href: KHUTBAAT_PATH,
  photo: { slide: "ai-duroos", index: 1 },
};

// News ribbon under the hero. Items are built from the course, khutbaat and
// subject data in MarqueeStrip, so they stay true as that data changes.
export const marqueeUi = {
  label: "Latest",
  ariaLabel: "Latest from Mudabbir",
  tags: { course: "Enrolling", dars: "New dars", khutbah: "New khutbah", subjects: "Subjects", quran: "Quran" },
  course: (title, start, fee) => `${title}. Starts ${start}, ${fee}`,
  subjects: (n, first, last) => `${n} subjects to study through the whole Quran, from ${first} to ${last}`,
  quran: "All 114 surahs in Arabic, with Urdu and English side by side",
  free: "free to join",
};

// Site footer.
export const footerUi = {
  ctaTitle: "Begin with one surah today",
  ctaText: "Read the Quran with Urdu and English, then follow a subject through it.",
  ctaButton: "Open the Quran reader",
  mission: "Subject Specific Study of Quran al-Hakeem: read the Quran, follow one subject through it, and learn with a scholar's guidance.",
  ayah: { arabic: "أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ", english: "Then do they not reflect upon the Qur'an?", ref: "An-Nisa 4:82" },
  columns: [
    { title: "Study", links: [{ label: "Read Quran", href: QURAN_PATH }, { label: "Subjects", href: SUBJECTS_PATH }, { label: "Course", href: MCC_PATH }] },
    { title: "Explore", links: [{ label: "Home", href: "/" }, { label: "Duroos & khutbaat", href: KHUTBAAT_PATH }] },
  ],
  accountTitle: "Account",
  myAccount: "My account",
  team: "Mudabbir Team",
};

// "Mudabbir Statistics" band. Values are counted from the data in StatsCircles,
// so they always match what the site actually holds.
export const statsUi = {
  ariaLabel: "Mudabbir in numbers",
  items: {
    surahs: { label: "Surahs", note: "in the reader, with Urdu and English", href: QURAN_PATH },
    subjects: { label: "Subjects", note: "the articles of faith", href: SUBJECTS_PATH },
    ayaat: { label: "Ayaat", note: "gathered under those subjects", href: SUBJECTS_PATH },
    courses: { label: "Course", labelPlural: "Courses", note: "one unit per subject, more coming", href: MCC_PATH },
    khutbaat: { label: "Duroos & khutbaat", note: "each approved by a scholar", href: KHUTBAAT_PATH },
  },
};

// Navbar hover panel for Read Quran. Arabic names are copied from public/quran/all.json.
export const quranMenu = {
  blurb: "Arabic text with Urdu and English translations, by surah or by parah.",
  // Featured in the navbar's Read Quran card (ayaat counts and periods match public/quran).
  popularSurahs: [
    { number: 1, arabic: "ٱلْفَاتِحَة", english: "Al-Fātihah", ayaat: 7, period: "Makki", about: "The Opening, recited in every unit of the prayer." },
    { number: 18, arabic: "ٱلْكَهْف", english: "Al-Kahf", ayaat: 110, period: "Makki", about: "The People of the Cave, Musa and Al-Khidr, and Dhul-Qarnayn." },
    { number: 36, arabic: "يس", english: "Yāsīn", ayaat: 83, period: "Makki", about: "The message, the messengers, and the signs of the resurrection." },
    { number: 67, arabic: "ٱلْمُلْك", english: "Al-Mulk", ayaat: 30, period: "Makki", about: "The Sovereignty: Allah created death and life to test who is best in deeds." },
  ],
  famousAyaat: [
    { label: "Ayat al-Kursi", surah: 2, ayah: 255 },
    { label: "Last ayaat of Al-Baqarah", surah: 2, ayah: 285 },
    { label: "Reflect upon its verses", surah: 38, ayah: 29 },
  ],
  parahs: [1, 15, 30],
};
