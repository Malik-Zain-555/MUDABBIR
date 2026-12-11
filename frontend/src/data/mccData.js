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
  comingSoonTitle: "More courses are on the way",
  comingSoonBody: "New courses will be added as Mudabbir covers more subjects.",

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
      "A guided study of the six articles of faith as the Quran presents them: belief in Allah, His angels, His books, His messengers, the Last Day and the divine decree. One unit for each subject on Mudabbir, pairing its key ayaat with reflection and short assessments.",
    duration: 6,
    creditHours: 2,
    totalUnits: 6,
    preRequisites: "None. Being able to read the Quran in Arabic script is helpful but not required.",
    mccStatus: "APPROVED",
    createdAt: "2026-11-05",
  },
];

// ---------------------------------------------------------------------------
// MCC_UNITS (unitDuration in hours; mccSequnce is unique per mccId)
// ---------------------------------------------------------------------------

export const mccUnits = [
  { moduleId: 1, mccId: 1, unitName: "Belief in Allah (Tawheed)", unitDuration: 4, mccSequnce: 1 },
  { moduleId: 2, mccId: 1, unitName: "Belief in the Angels", unitDuration: 3, mccSequnce: 2 },
  { moduleId: 3, mccId: 1, unitName: "Belief in the Revealed Books (As-Suhuf)", unitDuration: 3, mccSequnce: 3 },
  { moduleId: 4, mccId: 1, unitName: "Belief in the Messengers (Ar-Risalah)", unitDuration: 4, mccSequnce: 4 },
  { moduleId: 5, mccId: 1, unitName: "Belief in the Last Day (Al-Akhirah)", unitDuration: 3, mccSequnce: 5 },
  { moduleId: 6, mccId: 1, unitName: "Belief in the Divine Decree (Al-Qadr)", unitDuration: 3, mccSequnce: 6 },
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
  clo(8, 6, 101, "COGNITIVE", "C3", "Apply the purpose of belief in Qadr given in 57:22-23 to situations of loss and success.", "Case studies", "Scenario questions"),
];

// ---------------------------------------------------------------------------
// MCC_OFFERING (PK mccId + offerDate; endDate > offerDate; regFee >= 0 in PKR)
// offeringStatus: SCHEDULED / OPEN / CLOSED / CANCELLED
// ---------------------------------------------------------------------------

export const mccOfferings = [
  { mccId: 1, offeredBy: 101, offerDate: "2026-10-05", endDate: "2026-11-16", regFee: 0, offeringStatus: "CLOSED" },
  { mccId: 1, offeredBy: 101, offerDate: "2027-01-11", endDate: "2027-02-22", regFee: 0, offeringStatus: "OPEN" },
  { mccId: 1, offeredBy: 101, offerDate: "2027-04-05", endDate: "2027-05-17", regFee: 0, offeringStatus: "SCHEDULED" },
];

// ---------------------------------------------------------------------------
// REVIEWS_ON_MCC (PK mccId + reviewedBy; no rating column in v5)
// ---------------------------------------------------------------------------

export const mccReviews = [
  { mccId: 1, reviewedBy: 201, reviewRemarks: "Clear and well organised. Linking each article of faith to its ayaat made it easy to revise.", addedAt: "2026-11-18T14:20:00Z" },
  { mccId: 1, reviewedBy: 202, reviewRemarks: "The unit on the angels was my favourite. The reflection tasks were short but meaningful.", addedAt: "2026-11-19T09:05:00Z" },
  { mccId: 1, reviewedBy: 203, reviewRemarks: "Good pace for beginners. The unit on Qadr gave me a lot of calm.", addedAt: "2026-11-21T17:40:00Z" },
  { mccId: 1, reviewedBy: 204, reviewRemarks: "Ayat al-Kursi in the first unit was beautiful. I finally understand what I recite every night.", addedAt: "2026-11-25T11:00:00Z" },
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
