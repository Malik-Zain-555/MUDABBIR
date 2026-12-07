// Mock data for the AI-Generated Duroos / Khutbaat page (#20).
//
// Every record uses the exact v5 Oracle column names from
// database/02_mudabbir_schema_v5.sql (KHUTBAAT, SUBJECTS, USERS). Components
// only use the async getters at the bottom of this file; wiring the API means
// changing the getter bodies to fetch(...) and nothing else.
//
// subjectIds (1-7) and scholar userIds (101-103) match subjectsData.js.
// KHUTBAAT has no audio, PDF or Dars/Khutbah-kind column in v5, so the kind
// lives in the title and Audio is "coming soon".

// ---------------------------------------------------------------------------
// UI copy
// ---------------------------------------------------------------------------

export const khutbaatUi = {
  pageTitle: "AI-Generated Duroos & Khutbaat",
  pageIntro:
    "Lessons (duroos) and sermons (khutbaat) drafted by AI from the Quranic subjects on Mudabbir, then reviewed and approved by a scholar.",
  loading: "Loading…",
  emptyList: "No approved duroos or khutbaat yet.",
  openKhutba: "Read",
  backToList: "All duroos & khutbaat",
  notFoundTitle: "Dars or khutbah not found",
  notFoundBody: "We couldn't find that dars or khutbah. It may still be awaiting review, or the link may be wrong.",
  bannerLabel: "AI-generated",
  subjectChipLabel: "Subject",
  actionsLabel: "Actions",
  audio: "Audio",
  pdf: "PDF",
  share: "Share",
  shareText: (title) => `${title} on Mudabbir`,
  linkCopied: "Link copied",
  copyFailed: "Couldn't copy the link. Please copy it from the address bar.",
  introTitle: "Introduction",
  objectivesTitle: "Learning objectives",
  outlineTitle: (subjectNameEng) => `Dars (${subjectNameEng}) Outline`,
  outlineSectionCount: (n) => `${n} ${n === 1 ? "section" : "sections"}`,
  summaryTitle: "Summary",
  summaryBadge: (reviewer) => (reviewer ? `AI generated · Reviewed by ${reviewer}` : "AI generated"),
};

// ---------------------------------------------------------------------------
// SUBJECTS (only the rows referenced below; same ids and names as subjectsData.js)
// ---------------------------------------------------------------------------

export const khutbaSubjects = [
  { subjectId: 1, subjectName: "الآخرة", subjectNameEng: "Al-Akhirah (The Hereafter)" },
  { subjectId: 4, subjectName: "الصبر", subjectNameEng: "As-Sabr (Patience)" },
  { subjectId: 5, subjectName: "الشكر", subjectNameEng: "Ash-Shukr (Gratitude)" },
  { subjectId: 6, subjectName: "بر الوالدين", subjectNameEng: "Birr al-Walidayn (Kindness to Parents)" },
  { subjectId: 7, subjectName: "العدل", subjectNameEng: "Al-Adl (Justice)" },
];

// ---------------------------------------------------------------------------
// USERS (public fields only; the approvers)
// ---------------------------------------------------------------------------

export const scholars = [
  { userId: 101, userName: "Dr. Hafsa Rehman", role: "SCHOLAR" },
  { userId: 102, userName: "Mufti Usman Tariq", role: "SCHOLAR" },
  { userId: 103, userName: "Ustadh Bilal Ahmed", role: "SCHOLAR" },
];

// ---------------------------------------------------------------------------
// KHUTBAAT
// approvalStatus: PENDING / APPROVED / REJECTED; approvedBy and approvedAt are
// both set or both null. subheading1 is required, subheading2-5 are nullable.
// learningObjectives is one objective per line.
// ---------------------------------------------------------------------------

export const khutbaat = [
  {
    khutbaId: 1,
    subjectId: 4,
    title: "Dars: Staying Patient in Hardship",
    khutbaDescription:
      "Every believer is tested, and the Quran tells us so plainly: \"We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient\" (2:155).\n\nThis dars walks through what sabr means in the Quran, why trials come, and the words Allah teaches us to say when they do. It ends with practical steps for building patience before hardship arrives, not only during it.",
    learningObjectives:
      "Define sabr using the ayaat of Surah Al-Baqarah 2:153-157\nExplain why trials are part of Allah's plan for the believer\nMemorise and understand the response taught in 2:156\nPlan one daily habit that builds patience",
    subheading1: "What sabr means: steadfastness in obedience, away from sin, and through hardship",
    subheading2: "Seek help through patience and prayer: \"Indeed, Allah is with the patient\" (2:153)",
    subheading3: "Trials are certain: fear, hunger and loss (2:155)",
    subheading4: "The words of the patient: \"Indeed we belong to Allah, and indeed to Him we will return\" (2:156)",
    subheading5: "The reward: blessings, mercy and guidance (2:157), and reward without account (39:10)",
    khutbaSummary:
      "Patience is not passive waiting; it is holding firm to obedience and trust in Allah when life is hard. The Quran tells believers to seek help through patience and prayer, promises that trials will come, and teaches the response \"to Allah we belong and to Him we return\". Those who are patient receive blessings, mercy and guidance from their Lord, and a reward without account.",
    approvalStatus: "APPROVED",
    approvedBy: 102,
    approvedAt: "2026-11-28T10:15:00Z",
  },
  {
    khutbaId: 2,
    subjectId: 5,
    title: "Dars: Gratitude in Daily Life",
    khutbaDescription:
      "\"If you are grateful, I will surely increase you [in favor]\" (14:7). Gratitude is one of the shortest roads to Allah's pleasure, yet the Quran notes that \"few of My servants are grateful\" (34:13).\n\nThis dars looks at how the Quran links remembrance, gratitude and increase, and how a believer can turn ordinary moments into shukr.",
    learningObjectives:
      "Explain the promise of increase for the grateful in 14:7\nConnect remembrance and gratitude using 2:152\nRecognise that gratitude benefits the one who is grateful (31:12)\nPractise a daily routine of thanking Allah",
    subheading1: "Remember Me; I will remember you, and be grateful to Me (2:152)",
    subheading2: "The promise of increase for the grateful (14:7)",
    subheading3: "Gratitude benefits the grateful: the wisdom of Luqman (31:12)",
    subheading4: "\"Few of My servants are grateful\" (34:13): turning blessings into worship",
    subheading5: null,
    khutbaSummary:
      "Gratitude begins with remembering Allah and recognising that every blessing is from Him. The Quran promises increase to those who are grateful and warns that denial of favour is serious. Gratitude does not benefit Allah, who is free of need; it benefits the one who is grateful. Few people are truly thankful, so the believer works to make shukr a daily habit in words and actions.",
    approvalStatus: "APPROVED",
    approvedBy: 102,
    approvedAt: "2026-11-29T09:00:00Z",
  },
  {
    khutbaId: 3,
    subjectId: 1,
    title: "Khutbah: Preparing for the Day of Return",
    khutbaDescription:
      "\"Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection\" (3:185).\n\nThis khutbah reminds the congregation that the life of this world is short and that every deed, even an atom's weight, will be seen. It calls listeners to prepare for the meeting with Allah while there is still time.",
    learningObjectives:
      "Describe how the Quran contrasts this world with the Hereafter\nExplain that no deed is too small to be weighed (99:7-8)\nReflect on the purpose of creation (23:115)\nCommit to one change in daily conduct",
    subheading1: "Every soul will taste death (3:185)",
    subheading2: "This world is amusement and diversion; the Hereafter is the true life (6:32, 29:64)",
    subheading3: "Not created without purpose (23:115)",
    subheading4: "An atom's weight of good or evil will be seen (99:7-8)",
    subheading5: "Preparing now: fear a Day when you will be returned to Allah (2:281)",
    khutbaSummary:
      "Death is certain and full recompense comes on the Day of Resurrection. The Quran describes this world as amusement and diversion, and the home of the Hereafter as the true life. People were not created without purpose; they will return to Allah and every deed, even the smallest, will be seen. The khutbah closes with a call to prepare today for the Day when every soul is repaid for what it earned.",
    approvalStatus: "APPROVED",
    approvedBy: 101,
    approvedAt: "2026-11-30T12:30:00Z",
  },
  {
    // Only subheading1-3 are set: the outline must skip the null ones.
    khutbaId: 4,
    subjectId: 7,
    title: "Khutbah: Standing Firm for Justice",
    khutbaDescription:
      "\"O you who have believed, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives\" (4:135).\n\nThis short khutbah explains that justice in the Quran is owed to everyone: to ourselves, to our families, and even to people we dislike.",
    learningObjectives:
      "Explain the command of justice in 16:90\nApply 4:135 to testimony involving relatives\nExplain why justice is \"nearer to righteousness\" (5:8)",
    subheading1: "Allah orders justice and good conduct (16:90)",
    subheading2: "Justice even against yourselves and your relatives (4:135)",
    subheading3: "Do not let hatred of a people prevent you from being just (5:8)",
    subheading4: null,
    subheading5: null,
    khutbaSummary:
      "Justice is a direct command of Allah. The Quran asks believers to stand firm for justice as witnesses for Allah, even when the truth is against themselves, their parents or their relatives, and never to let dislike of a people push them into injustice. Being just is nearer to righteousness, and Allah is aware of everything we do.",
    approvalStatus: "APPROVED",
    approvedBy: 103,
    approvedAt: "2026-12-01T08:45:00Z",
  },
  {
    // Awaiting scholar review: must not appear on the public page.
    khutbaId: 5,
    subjectId: 6,
    title: "Khutbah: The Rights of Parents",
    khutbaDescription: "Draft khutbah on 17:23-24, 31:14 and 46:15, awaiting review.",
    learningObjectives: "Explain the commands about parents in 17:23-24",
    subheading1: "Worship Allah alone, and good treatment to parents (17:23)",
    subheading2: "Lower to them the wing of humility (17:24)",
    subheading3: null,
    subheading4: null,
    subheading5: null,
    khutbaSummary: null,
    approvalStatus: "PENDING",
    approvedBy: null,
    approvedAt: null,
  },
];

// ---------------------------------------------------------------------------
// Getters (swap the bodies for fetch(`${import.meta.env.VITE_API_URL}/api/...`) later)
// ---------------------------------------------------------------------------

const resolve = (value) => Promise.resolve(structuredClone(value));
const isApproved = (k) => k.approvalStatus === "APPROVED" && k.approvedBy != null && k.approvedAt != null;
const subjectOf = (subjectId) => khutbaSubjects.find((s) => s.subjectId === subjectId) ?? null;

/** Approved duroos/khutbaat, newest approval first, each with its `subject`. */
export function getKhutbaat() {
  const rows = khutbaat
    .filter(isApproved)
    .sort((a, b) => b.approvedAt.localeCompare(a.approvedAt))
    .map((k) => ({ ...k, subject: subjectOf(k.subjectId) }));
  return resolve(rows);
}

/** One approved dars/khutbah with its subject and approver; null if missing or not approved. */
export function getKhutbaById(khutbaId) {
  const khutba = khutbaat.find((k) => k.khutbaId === khutbaId);
  if (!khutba || !isApproved(khutba)) return resolve(null);
  return resolve({
    khutba,
    subject: subjectOf(khutba.subjectId),
    approver: scholars.find((u) => u.userId === khutba.approvedBy) ?? null,
  });
}
