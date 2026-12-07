// Mock data for the Micro-Credential Courses page (#19).
//
// Every record uses the exact v5 Oracle column names from
// database/02_mudabbir_schema_v5.sql, including the preserved spellings
// `mccSequnce`, `leraningLevel` and `teacingStrategy` (do not "correct" them;
// the backend will return these exact keys). Components only use the async
// getters at the bottom of this file; wiring the API means changing the getter
// bodies to fetch(...) and nothing else.
//
// Scholar userIds (101-103) match subjectsData.js.

// ---------------------------------------------------------------------------
// UI copy
// ---------------------------------------------------------------------------

export const mccUi = {
  pageTitle: "Micro-Credential Courses",
  pageIntro:
    "Short, structured courses built on the Quran. Each course has clear learning outcomes, scheduled offerings and a credential when you finish.",
  loading: "Loading…",
  emptyList: "No courses are open right now. Please check back soon.",
  openCourse: "View course",
  backToList: "All courses",
  notFoundTitle: "Course not found",
  notFoundBody: "We couldn't find that course. It may not be published yet, or the link may be wrong.",
  bannerLabel: "Micro-Credential Course",
  taughtBy: "Taught by",
  weeks: (n) => `${n} ${n === 1 ? "week" : "weeks"}`,
  hours: (n) => `${n} ${n === 1 ? "hour" : "hours"}`,
  units: (n) => `${n} ${n === 1 ? "unit" : "units"}`,
  creditHours: (n) => `${n} credit ${n === 1 ? "hour" : "hours"}`,
  free: "Free",
  fee: (amount) => `PKR ${amount.toLocaleString("en-US")}`,
  nextOffering: "Next offering",
  noUpcoming: "No upcoming offering",

  cardsTitle: "About this course",
  profileTitle: "Course Profile",
  profileDuration: "Duration",
  profileCredits: "Credit hours",
  profileUnits: "Units",
  profileScholar: "Scholar",
  profilePublished: "Published",
  closTitle: "CLOs",
  closHint: "Course Learning Outcomes",
  closUnit: "Unit",
  closTeaching: "Teaching",
  closAssessment: "Assessment",
  prereqTitle: "Pre-Requisites",
  prereqNone: "None. Everyone is welcome.",
  learnTitle: "What you'll learn",

  offeringsTitle: "Offerings",
  offeringsEmpty: "No offerings have been scheduled for this course yet.",
  offeringStart: "Starts",
  offeringEnd: "Ends",
  offeringFee: "Fee",
  offeringStatus: "Status",
  offeringStatusLabels: {
    OPEN: "Registration open",
    SCHEDULED: "Scheduled",
    CLOSED: "Closed",
    CANCELLED: "Cancelled",
  },

  registerTitle: "Register Yourself",
  registerButton: "Register now",
  registerNote: "Registration opens after sign-in.",
  registerOpenHint: "An offering is open for registration.",
  registerClosedHint: "There is no offering open for registration right now.",

  reviewsTitle: "Reviews",
  reviewsEmpty: "No reviews yet.",

  // CLOS.learningDomain / CLOS.leraningLevel display names
  domainLabels: { COGNITIVE: "Cognitive", AFFECTIVE: "Affective", PSYCHOMOTOR: "Psychomotor" },
  levelNames: {
    C1: "Remember", C2: "Understand", C3: "Apply", C4: "Analyse", C5: "Evaluate", C6: "Create",
    A1: "Receiving", A2: "Responding", A3: "Valuing", A4: "Organising", A5: "Characterising",
    P1: "Perception", P2: "Set", P3: "Guided response", P4: "Mechanism",
    P5: "Complex response", P6: "Adaptation", P7: "Origination",
  },
};

// ---------------------------------------------------------------------------
// USERS (public fields only; never password or email)
// ---------------------------------------------------------------------------

export const scholars = [
  { userId: 101, userName: "Dr. Hafsa Rehman", photoURL: null, role: "SCHOLAR", highestQualification: "PhD Islamic Studies" },
  { userId: 102, userName: "Mufti Usman Tariq", photoURL: null, role: "SCHOLAR", highestQualification: "Takhassus fil Fiqh" },
  { userId: 103, userName: "Ustadh Bilal Ahmed", photoURL: null, role: "SCHOLAR", highestQualification: "MPhil Quran and Tafseer" },
];

// Reviewers (REVIEWS_ON_MCC.reviewedBy)
export const reviewers = [
  { userId: 201, userName: "Ayesha Khan", photoURL: null, role: "LEARNER" },
  { userId: 202, userName: "Hamza Siddiqui", photoURL: null, role: "LEARNER" },
  { userId: 203, userName: "Fatima Noor", photoURL: null, role: "LEARNER" },
  { userId: 204, userName: "Abdullah Javed", photoURL: null, role: "LEARNER" },
  { userId: 205, userName: "Maryam Iqbal", photoURL: null, role: "LEARNER" },
];

// ---------------------------------------------------------------------------
// MCC (mccStatus: DRAFT / PENDING / APPROVED / ARCHIVED; duration in weeks)
// ---------------------------------------------------------------------------

export const mccs = [
  {
    mccId: 1,
    scholarId: 101,
    title: "Emaaniyat: Foundations of Faith",
    description:
      "A guided study of the six articles of faith as the Quran presents them: belief in Allah, His angels, His books, His messengers, the Last Day and the divine decree. Each unit pairs the key ayaat with reflection and short assessments.",
    duration: 6,
    creditHours: 2,
    totalUnits: 5,
    preRequisites: "None. Being able to read the Quran in Arabic script is helpful but not required.",
    mccStatus: "APPROVED",
    createdAt: "2026-11-05",
  },
  {
    mccId: 2,
    scholarId: 102,
    title: "Quranic Character: Patience and Gratitude",
    description:
      "Build two of the most praised qualities in the Quran. Learners study the ayaat on sabr and shukr, the stories that illustrate them, and practical habits for living them day to day.",
    duration: 4,
    creditHours: 1.5,
    totalUnits: 4,
    preRequisites: "Completion of Emaaniyat: Foundations of Faith, or equivalent basic knowledge of Islamic belief.",
    mccStatus: "APPROVED",
    createdAt: "2026-11-08",
  },
  {
    mccId: 3,
    scholarId: 103,
    title: "Family in the Quran",
    description:
      "What the Quran teaches about parents, spouses, children and relatives. The course follows the Quranic rights and responsibilities of each relationship and how they connect to worship.",
    duration: 5,
    creditHours: 1.5,
    totalUnits: 4,
    preRequisites: null,
    mccStatus: "APPROVED",
    createdAt: "2026-11-12",
  },
  {
    mccId: 4,
    scholarId: 103,
    title: "Justice and Social Ethics",
    description:
      "A short course on adl in the Quran: justice in judgement, testimony, trade and dealing with people one dislikes, and the Quranic link between justice and taqwa.",
    duration: 3,
    creditHours: 1,
    totalUnits: 3,
    preRequisites: "Basic familiarity with reading a Quran translation.",
    mccStatus: "APPROVED",
    createdAt: "2026-11-15",
  },
  // Not published: must not appear on the public page.
  {
    mccId: 5,
    scholarId: 102,
    title: "Introduction to Quranic Arabic",
    description: "Draft course on the most frequent words in the Quran.",
    duration: 8,
    creditHours: 3,
    totalUnits: 0,
    preRequisites: null,
    mccStatus: "DRAFT",
    createdAt: "2026-12-01",
  },
];

// ---------------------------------------------------------------------------
// MCC_UNITS (unitDuration in hours; mccSequnce is unique per mccId)
// ---------------------------------------------------------------------------

export const mccUnits = [
  { moduleId: 1, mccId: 1, unitName: "Belief in Allah (Tawheed)", unitDuration: 4, mccSequnce: 1 },
  { moduleId: 2, mccId: 1, unitName: "Belief in the Angels", unitDuration: 3, mccSequnce: 2 },
  { moduleId: 3, mccId: 1, unitName: "Belief in the Revealed Books", unitDuration: 3, mccSequnce: 3 },
  { moduleId: 4, mccId: 1, unitName: "Belief in the Messengers", unitDuration: 4, mccSequnce: 4 },
  { moduleId: 5, mccId: 1, unitName: "The Last Day and the Divine Decree", unitDuration: 5, mccSequnce: 5 },

  { moduleId: 6, mccId: 2, unitName: "What Sabr Means in the Quran", unitDuration: 3, mccSequnce: 1 },
  { moduleId: 7, mccId: 2, unitName: "Patience in Hardship: 2:153-157", unitDuration: 3, mccSequnce: 2 },
  { moduleId: 8, mccId: 2, unitName: "Gratitude and Increase: 14:7", unitDuration: 3, mccSequnce: 3 },
  { moduleId: 9, mccId: 2, unitName: "Living Sabr and Shukr Every Day", unitDuration: 2, mccSequnce: 4 },

  { moduleId: 10, mccId: 3, unitName: "Kindness to Parents", unitDuration: 3, mccSequnce: 1 },
  { moduleId: 11, mccId: 3, unitName: "Spouses: Tranquillity and Mercy", unitDuration: 3, mccSequnce: 2 },
  { moduleId: 12, mccId: 3, unitName: "Raising Children: Lessons from Luqman", unitDuration: 3, mccSequnce: 3 },
  { moduleId: 13, mccId: 3, unitName: "Ties of Kinship", unitDuration: 2, mccSequnce: 4 },

  { moduleId: 14, mccId: 4, unitName: "Justice as a Divine Command", unitDuration: 2, mccSequnce: 1 },
  { moduleId: 15, mccId: 4, unitName: "Testimony, Trusts and Trade", unitDuration: 3, mccSequnce: 2 },
  { moduleId: 16, mccId: 4, unitName: "Justice Even Towards Opponents", unitDuration: 2, mccSequnce: 3 },
];

// ---------------------------------------------------------------------------
// CLOS (leraningLevel must match learningDomain: C1-C6 / A1-A5 / P1-P7)
// ---------------------------------------------------------------------------

const clo = (cloId, moduleId, definedBy, learningDomain, leraningLevel, cloStatement, teacingStrategy, assessmentStrategy) => ({
  cloId,
  moduleId,
  cloStatement,
  definedBy,
  learningDomain,
  leraningLevel,
  teacingStrategy,
  assessmentStrategy,
  definedAt: "2026-11-20",
});

export const clos = [
  clo(1, 1, 101, "COGNITIVE", "C2", "Explain the meaning of Tawheed using ayaat from Surah Al-Ikhlas and Ayat al-Kursi.", "Guided reading and tafseer discussion", "MCQ quiz"),
  clo(2, 2, 101, "COGNITIVE", "C1", "Identify the angels named in the Quran and the duties assigned to them.", "Lecture with ayah references", "MCQ quiz"),
  clo(3, 2, 101, "AFFECTIVE", "A2", "Respond to the reminder of the recording angels by reflecting on one's own speech.", "Reflection journal", "Short written reflection"),
  clo(4, 3, 101, "COGNITIVE", "C2", "Describe the relationship between the Quran and the earlier scriptures.", "Lecture and comparison table", "Short answer questions"),
  clo(5, 4, 101, "COGNITIVE", "C4", "Analyse the duties of a messenger as described in 3:164 and 5:67.", "Group analysis of ayaat", "Structured written answer"),
  clo(6, 5, 101, "COGNITIVE", "C2", "Explain how belief in the Hereafter shapes a believer's daily choices.", "Lecture and case discussion", "MCQ quiz"),
  clo(7, 5, 101, "AFFECTIVE", "A3", "Value accountability by linking 99:7-8 to personal conduct.", "Reflection circle", "Reflection essay"),

  clo(8, 6, 102, "COGNITIVE", "C1", "Define sabr and its three types using Quranic examples.", "Lecture", "MCQ quiz"),
  clo(9, 7, 102, "COGNITIVE", "C3", "Apply the response taught in 2:156 to real situations of loss.", "Case studies", "Scenario questions"),
  clo(10, 8, 102, "COGNITIVE", "C2", "Explain the promise of increase for the grateful in 14:7.", "Tafseer reading", "Short answer questions"),
  clo(11, 9, 102, "AFFECTIVE", "A4", "Organise a weekly routine that builds patience and gratitude.", "Habit planning workshop", "Personal action plan"),
  clo(12, 9, 102, "PSYCHOMOTOR", "P3", "Recite the duas of gratitude from 27:19 and 46:15 with correct pronunciation.", "Guided recitation practice", "Oral recitation check"),

  clo(13, 10, 103, "COGNITIVE", "C2", "Explain the commands about parents in 17:23-24.", "Lecture with ayah study", "MCQ quiz"),
  clo(14, 10, 103, "AFFECTIVE", "A2", "Respond to parents with the noble speech described in 17:23.", "Role play", "Peer feedback"),
  clo(15, 11, 103, "COGNITIVE", "C2", "Describe the Quranic purpose of marriage in 30:21.", "Discussion", "Short answer questions"),
  clo(16, 12, 103, "COGNITIVE", "C4", "Analyse Luqman's advice to his son (31:13-19) as a parenting model.", "Group analysis", "Structured written answer"),
  clo(17, 13, 103, "COGNITIVE", "C3", "Apply the Quranic guidance on kinship to a family conflict scenario.", "Case study", "Scenario questions"),

  clo(18, 14, 103, "COGNITIVE", "C2", "Explain the command of justice in 16:90 and 4:58.", "Lecture", "MCQ quiz"),
  clo(19, 15, 103, "COGNITIVE", "C3", "Apply 4:135 to cases of testimony involving relatives.", "Case studies", "Scenario questions"),
  clo(20, 16, 103, "COGNITIVE", "C5", "Evaluate everyday situations against the standard of 5:8.", "Debate", "Written evaluation"),
  clo(21, 16, 103, "AFFECTIVE", "A3", "Commit to fairness towards people one disagrees with.", "Reflection circle", "Reflection essay"),
];

// ---------------------------------------------------------------------------
// MCC_OFFERING (PK mccId + offerDate; endDate > offerDate; regFee >= 0 in PKR)
// offeringStatus: SCHEDULED / OPEN / CLOSED / CANCELLED
// ---------------------------------------------------------------------------

export const mccOfferings = [
  { mccId: 1, offeredBy: 101, offerDate: "2026-10-05", endDate: "2026-11-16", regFee: 0, offeringStatus: "CLOSED" },
  { mccId: 1, offeredBy: 101, offerDate: "2027-01-11", endDate: "2027-02-22", regFee: 0, offeringStatus: "OPEN" },

  { mccId: 2, offeredBy: 102, offerDate: "2026-12-21", endDate: "2027-01-18", regFee: 1500, offeringStatus: "CANCELLED" },
  { mccId: 2, offeredBy: 102, offerDate: "2027-01-25", endDate: "2027-02-22", regFee: 1500, offeringStatus: "OPEN" },

  { mccId: 3, offeredBy: 103, offerDate: "2027-01-18", endDate: "2027-02-22", regFee: 2000, offeringStatus: "OPEN" },
  { mccId: 3, offeredBy: 103, offerDate: "2027-04-05", endDate: "2027-05-10", regFee: 2000, offeringStatus: "SCHEDULED" },

  // Course 4 has no OPEN offering, so "Register yourself" stays disabled.
  { mccId: 4, offeredBy: 103, offerDate: "2026-09-07", endDate: "2026-09-28", regFee: 1000, offeringStatus: "CLOSED" },
  { mccId: 4, offeredBy: 103, offerDate: "2027-03-01", endDate: "2027-03-22", regFee: 1000, offeringStatus: "SCHEDULED" },
];

// ---------------------------------------------------------------------------
// REVIEWS_ON_MCC (PK mccId + reviewedBy; no rating column in v5)
// ---------------------------------------------------------------------------

export const mccReviews = [
  { mccId: 1, reviewedBy: 201, reviewRemarks: "Clear and well organised. Linking each article of faith to its ayaat made it easy to revise.", addedAt: "2026-11-18T14:20:00Z" },
  { mccId: 1, reviewedBy: 202, reviewRemarks: "The unit on the angels was my favourite. The reflection tasks were short but meaningful.", addedAt: "2026-11-19T09:05:00Z" },
  { mccId: 1, reviewedBy: 203, reviewRemarks: "Good pace for beginners. I would have liked a few more practice questions in the last unit.", addedAt: "2026-11-21T17:40:00Z" },

  { mccId: 2, reviewedBy: 204, reviewRemarks: "Practical and uplifting. The habit planning workshop actually changed my routine.", addedAt: "2026-11-25T11:00:00Z" },
  { mccId: 2, reviewedBy: 205, reviewRemarks: "Loved the case studies on 2:156. Recitation practice was a nice touch.", addedAt: "2026-11-27T08:30:00Z" },

  { mccId: 3, reviewedBy: 201, reviewRemarks: "Luqman's advice unit gave me a lot to think about as a parent.", addedAt: "2026-11-29T19:15:00Z" },
  { mccId: 3, reviewedBy: 203, reviewRemarks: "Balanced and respectful treatment of family rights. Recommended.", addedAt: "2026-12-01T10:45:00Z" },

  { mccId: 4, reviewedBy: 202, reviewRemarks: "Short but deep. The debate on 5:8 was the highlight.", addedAt: "2026-10-02T13:10:00Z" },
  { mccId: 4, reviewedBy: 204, reviewRemarks: "Useful examples from trade and testimony. Would take the next offering again.", addedAt: "2026-10-03T16:25:00Z" },
];

// ---------------------------------------------------------------------------
// Getters (swap the bodies for fetch(`${import.meta.env.VITE_API_URL}/api/...`) later)
// ---------------------------------------------------------------------------

const resolve = (value) => Promise.resolve(structuredClone(value));
const isPublished = (m) => m.mccStatus === "APPROVED";
const userById = (id) => [...scholars, ...reviewers].find((u) => u.userId === id) ?? null;
const offeringsOf = (mccId) =>
  mccOfferings.filter((o) => o.mccId === mccId).sort((a, b) => a.offerDate.localeCompare(b.offerDate));
// First OPEN or SCHEDULED offering, earliest start first.
const nextOfferingOf = (mccId) =>
  offeringsOf(mccId).find((o) => o.offeringStatus === "OPEN" || o.offeringStatus === "SCHEDULED") ?? null;

/** Published (APPROVED) courses, each with its `scholar` and `nextOffering`. */
export function getMccs() {
  const rows = mccs.filter(isPublished).map((m) => ({
    ...m,
    scholar: userById(m.scholarId),
    nextOffering: nextOfferingOf(m.mccId),
  }));
  return resolve(rows);
}

/**
 * One published course with its scholar, units (by mccSequnce) each carrying
 * its CLOs, offerings (by offerDate) and reviews (with the reviewer).
 * Resolves to null if the course doesn't exist or isn't APPROVED.
 */
export function getMccById(mccId) {
  const mcc = mccs.find((m) => m.mccId === mccId);
  if (!mcc || !isPublished(mcc)) return resolve(null);

  const units = mccUnits
    .filter((u) => u.mccId === mccId)
    .sort((a, b) => a.mccSequnce - b.mccSequnce)
    .map((u) => ({ ...u, clos: clos.filter((c) => c.moduleId === u.moduleId) }));

  const reviews = mccReviews
    .filter((r) => r.mccId === mccId)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .map((r) => ({ ...r, reviewer: userById(r.reviewedBy) }));

  return resolve({
    mcc,
    scholar: userById(mcc.scholarId),
    units,
    offerings: offeringsOf(mccId),
    reviews,
  });
}
