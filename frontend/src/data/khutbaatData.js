// Mock data for the AI-Generated Duroos / Khutbaat page (#20).
//
// Every record uses the exact v5 Oracle column names from
// database/02_mudabbir_schema_v5.sql (KHUTBAAT, SUBJECTS, USERS). Components
// only use the async getters at the bottom of this file; wiring the API means
// changing the getter bodies to fetch(...) and nothing else.
//
// subjectIds (1-6) and scholar userIds (101-103) match subjectsData.js.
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
  kindFilterLabel: "Filter by type",
  kindFilters: [
    { value: null, label: "All" },
    { value: "Dars", label: "Dars" },
    { value: "Khutbah", label: "Khutbah" },
  ],
  approvedBy: "Approved by",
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
  { subjectId: 1, subjectName: "التوحيد", subjectNameEng: "At-Tawheed (Oneness of Allah)" },
  { subjectId: 2, subjectName: "الملائكة", subjectNameEng: "Al-Mala'ikah (The Angels)" },
  { subjectId: 3, subjectName: "الصحف", subjectNameEng: "As-Suhuf (The Revealed Books)" },
  { subjectId: 4, subjectName: "الرسالة", subjectNameEng: "Ar-Risalah (Prophethood)" },
  { subjectId: 5, subjectName: "الآخرة", subjectNameEng: "Al-Akhirah (The Hereafter)" },
  { subjectId: 6, subjectName: "القدر", subjectNameEng: "Al-Qadr (Divine Decree)" },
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
    subjectId: 1,
    title: "Dars: Knowing the One God",
    khutbaDescription:
      "\"Say, He is Allah, [who is] One\" (112:1). Four short ayaat of Surah Al-Ikhlas carry the whole of Tawheed, and the Prophet ﷺ described this surah as equal to a third of the Quran.\n\nThis dars reads Surah Al-Ikhlas and Ayat al-Kursi side by side to show who Allah is, why He alone deserves worship, and why associating partners with Him is the gravest wrong.",
    learningObjectives:
      "Explain the four statements of Surah Al-Ikhlas (112:1-4)\nDescribe Allah's attributes named in Ayat al-Kursi (2:255)\nUse 21:22 to explain why there can only be one God\nExplain why shirk is the sin Allah does not forgive (4:48)",
    subheading1: "He is Allah, One; the Eternal Refuge; nothing is equal to Him (112:1-4)",
    subheading2: "Your god is one God; there is no deity except Him (2:163)",
    subheading3: "The Ever-Living, the Sustainer of all existence: Ayat al-Kursi (2:255)",
    subheading4: "Had there been other gods, the heavens and earth would have been ruined (21:22)",
    subheading5: "The one sin not forgiven: associating partners with Allah (4:48)",
    khutbaSummary:
      "Tawheed is the foundation of faith: Allah is One, the Eternal Refuge, who neither begets nor was born, and nothing is equal to Him. Ayat al-Kursi describes Him as the Ever-Living who sustains everything and never tires or sleeps. The order of the heavens and earth itself shows there is only one God. Because worship belongs to Him alone, associating partners with Allah is the one sin He does not forgive for whoever dies upon it.",
    approvalStatus: "APPROVED",
    approvedBy: 101,
    approvedAt: "2026-12-04T09:00:00Z",
  },
  {
    khutbaId: 2,
    subjectId: 2,
    title: "Khutbah: The Angels Who Never Disobey",
    khutbaDescription:
      "\"Whoever disbelieves in Allah, His angels, His books, His messengers, and the Last Day has certainly gone far astray\" (4:136).\n\nThis khutbah introduces the angels as the Quran describes them: obedient servants who brought down revelation, who record every word we speak, and who never disobey Allah in what He commands.",
    learningObjectives:
      "Explain why belief in the angels is part of faith (4:136)\nName the angels mentioned in 2:97-98 and their role\nDescribe the recording angels in 50:17-18\nReflect on how this belief changes our speech",
    subheading1: "Belief in the angels is a pillar of faith (4:136)",
    subheading2: "The angels obeyed the command to prostrate to Adam (2:34)",
    subheading3: "Jibreel brought the Quran down upon the Prophet's heart (2:97-98)",
    subheading4: "Messengers with wings, two, three and four (35:1)",
    subheading5: "Two recorders, and not a word goes unwritten (50:17-18)",
    khutbaSummary:
      "Believing in the angels is part of faith, and denying them is going far astray. The Quran shows them obeying Allah's command to prostrate to Adam, and names Jibreel, who brought the Quran down upon the Prophet's heart, and Mikael. Allah made them messengers with wings, and appointed two angels who record every word a person utters. Knowing that every word is written is a daily reason to guard the tongue.",
    approvalStatus: "APPROVED",
    approvedBy: 101,
    approvedAt: "2026-12-03T11:20:00Z",
  },
  {
    khutbaId: 3,
    subjectId: 3,
    title: "Dars: The Books Allah Sent Down",
    khutbaDescription:
      "\"The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers\" (2:285).\n\nThis dars traces the revealed books named in the Quran, from the scriptures of Ibrahim and Musa to the Tawrah, the Zabur and the Injeel, and explains why the Quran is the final book that confirms and safeguards them all.",
    learningObjectives:
      "Explain why belief in all the revealed books is part of faith (2:285)\nName the scriptures mentioned in 87:18-19, 4:163, 5:44 and 5:46\nExplain how the Quran confirms and stands over earlier books (5:48)",
    subheading1: "The believers believe in all of Allah's books (2:285)",
    subheading2: "The scriptures of Ibrahim and Musa (87:18-19)",
    subheading3: "The Tawrah with guidance and light, and the Injeel confirming it (5:44, 5:46)",
    subheading4: "The Zabur given to Dawud (4:163)",
    subheading5: "The Quran: confirming what came before and a criterion over it (3:3, 5:48)",
    khutbaSummary:
      "Allah guided people through revealed books, and the believers accept all of them. The Quran mentions the scriptures of Ibrahim and Musa, the Tawrah with its guidance and light, the Zabur given to Dawud, and the Injeel given to Isa. The Quran was then revealed in truth, confirming what came before it and standing as a criterion over it, so it is the book a believer turns to for guidance today.",
    approvalStatus: "APPROVED",
    approvedBy: 102,
    approvedAt: "2026-12-02T14:10:00Z",
  },
  {
    // Only subheading1-3 are set: the outline must skip the null ones.
    khutbaId: 4,
    subjectId: 4,
    title: "Khutbah: A Mercy to the Worlds",
    khutbaDescription:
      "\"And We have not sent you, [O Muhammad], except as a mercy to the worlds\" (21:107).\n\nThis short khutbah reflects on the mission of the Prophet ﷺ: a messenger to all of mankind, sent to recite Allah's verses, purify people and teach them the Book and wisdom.",
    learningObjectives:
      "Explain the universal mission of the Prophet ﷺ (7:158, 21:107)\nDescribe the three duties of the Messenger in 3:164\nExplain why the Prophet ﷺ is a human messenger (18:110)",
    subheading1: "Sent to all of mankind as a mercy to the worlds (7:158, 21:107)",
    subheading2: "Reciting, purifying and teaching the Book and wisdom (3:164)",
    subheading3: "A human being to whom revelation comes (18:110)",
    subheading4: null,
    subheading5: null,
    khutbaSummary:
      "The Prophet Muhammad ﷺ was sent to all of mankind as a mercy to the worlds. Allah describes his mission as reciting His verses, purifying the believers and teaching them the Book and wisdom. He is a human being to whom revelation came, and he called people to worship Allah alone, never himself. Following him is how we receive that mercy.",
    approvalStatus: "APPROVED",
    approvedBy: 103,
    approvedAt: "2026-12-01T08:45:00Z",
  },
  {
    khutbaId: 5,
    subjectId: 5,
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
    khutbaId: 6,
    subjectId: 6,
    title: "Dars: Trusting Allah's Decree",
    khutbaDescription:
      "\"No disaster strikes upon the earth or among yourselves except that it is in a register before We bring it into being\" (57:22).\n\nThis dars explains belief in Al-Qadr: that Allah created everything in measure and knows and has written all that happens. It shows how this belief brings calm in loss, humility in success, and trust while still making every effort.",
    learningObjectives:
      "Explain that Allah created all things with predestination (54:49)\nDescribe Allah's complete knowledge of the unseen (6:59)\nExplain the purpose of belief in Qadr given in 57:22-23\nConnect Qadr with trust and effort (9:51, 65:3)",
    subheading1: "All things were created with predestination (54:49)",
    subheading2: "With Him are the keys of the unseen; not a leaf falls without His knowledge (6:59)",
    subheading3: "Every disaster is in a register before it happens (57:22)",
    subheading4: "So you do not despair over loss or exult over gain (57:23)",
    subheading5: "Whoever relies upon Allah, He is sufficient for him (9:51, 65:3)",
    khutbaSummary:
      "Allah created everything in measure, knows the unseen completely, and wrote every event before it came into being. The Quran gives the purpose of this belief directly: so that a believer does not despair over what is lost or become arrogant over what is gained. Nothing strikes us except what Allah has decreed, and whoever relies on Him finds Him sufficient, so the believer works hard and leaves the outcome to Allah.",
    approvalStatus: "APPROVED",
    approvedBy: 102,
    approvedAt: "2026-11-29T09:00:00Z",
  },
  {
    // Awaiting scholar review: must not appear on the public page.
    khutbaId: 7,
    subjectId: 1,
    title: "Khutbah: Ayat al-Kursi, the Greatest Ayah",
    khutbaDescription: "Draft khutbah on 2:255, awaiting review.",
    learningObjectives: "Explain the attributes of Allah named in 2:255",
    subheading1: "The Ever-Living, the Sustainer of all existence (2:255)",
    subheading2: "His Kursi extends over the heavens and the earth (2:255)",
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
const approverOf = (k) => scholars.find((u) => u.userId === k.approvedBy) ?? null;

// The kind is the title's prefix: "Dars: Knowing the One God" -> "Dars" and
// "Knowing the One God". Kind is null when a title has no known prefix.
const KIND_PREFIX = /^(Dars|Khutbah):\s*/;
export const khutbaKind = (title) => title.match(KIND_PREFIX)?.[1] ?? null;
export const khutbaName = (title) => title.replace(KIND_PREFIX, "");

/** Approved duroos/khutbaat, newest approval first, each with its `subject` and `approver`. */
export function getKhutbaat() {
  const rows = khutbaat
    .filter(isApproved)
    .sort((a, b) => b.approvedAt.localeCompare(a.approvedAt))
    .map((k) => ({ ...k, subject: subjectOf(k.subjectId), approver: approverOf(k) }));
  return resolve(rows);
}

/** One approved dars/khutbah with its subject and approver; null if missing or not approved. */
export function getKhutbaById(khutbaId) {
  const khutba = khutbaat.find((k) => k.khutbaId === khutbaId);
  if (!khutba || !isApproved(khutba)) return resolve(null);
  return resolve({
    khutba,
    subject: subjectOf(khutba.subjectId),
    approver: approverOf(khutba),
  });
}
