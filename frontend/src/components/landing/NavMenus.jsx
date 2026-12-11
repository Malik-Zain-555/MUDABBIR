import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, FileDown } from "lucide-react";
import { KHUTBAAT_PATH, MCC_PATH, QURAN_PATH, SUBJECTS_PATH, quranMenu } from "../../data/landingData";
import { subjectAyaat, subjects, subjectsCategories } from "../../data/subjectsData";
import { mccs, mccUi } from "../../data/mccData";
import { khutbaSubjects, khutbaat } from "../../data/khutbaatData";
import { EASE, focusRing as focus } from "../ui/motion";
import ComingSoon from "./ComingSoon";

// The panel that opens under a navbar quick link. Two panes:
//  - left: a light sage "cover" with the section's Arabic name, a few facts
//    and the main button;
//  - right: a list built for that section (surahs, subjects by category,
//    courses by week, duroos and khutbaat).
// Every panel has the same size; Navbar slides one shared panel between links.

export const PANEL_WIDTH = 760; // keep in sync with w-[760px] below

// "Iman (Beliefs)" -> "Iman", "Family and Society" -> "Family & Society".
const shortCategory = (name = "") => name.split(" (")[0].replace(" and ", " & ");
// "Al-Qadr (Divine Decree)" -> "Divine Decree".
const plainName = (eng) => eng.match(/\(([^)]+)\)/)?.[1] ?? eng;

const liveCourses = () => mccs.filter((m) => m.mccStatus === "APPROVED");
const approvedKhutbaat = () => khutbaat.filter((k) => k.approvalStatus === "APPROVED");

// Row shared by every list: full-width link with a soft tint on hover.
const row = `group flex items-center gap-3 rounded-xl px-3 transition-colors duration-200 ${focus}`;

function RowArrow() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-emerald-deep/0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-deep"
    />
  );
}

function ListHeading({ children, aside }) {
  return (
    <div className="mb-2 flex items-baseline justify-between px-3">
      <p className="text-sm font-bold text-emerald-deep">{children}</p>
      {aside && <p className="text-xs font-medium text-ink/60">{aside}</p>}
    </div>
  );
}

// --- Read Quran ---------------------------------------------------------------

function QuranList() {
  const kursi = quranMenu.famousAyaat.find((a) => a.label === "Ayat al-Kursi");
  const chips = [
    kursi && { label: "Ayat al-Kursi", href: `${QURAN_PATH}?surah=${kursi.surah}&ayah=${kursi.ayah}` },
    { label: "Surah Al-Mulk", href: `${QURAN_PATH}?surah=67` },
    { label: "Parah 30", href: `${QURAN_PATH}?parah=30` },
  ].filter(Boolean);
  return (
    <div className="flex h-full flex-col">
      <ListHeading aside="114 in the reader">Popular surahs</ListHeading>
      <ul className="divide-y divide-gold-accent/20">
        {quranMenu.popularSurahs.map((s) => (
          <li key={s.number}>
            <a href={`${QURAN_PATH}?surah=${s.number}`} className={`${row} py-2.5 hover:bg-sage-tint`}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-accent/60 text-sm font-bold tabular-nums text-emerald-deep transition-colors group-hover:border-emerald-deep group-hover:bg-emerald-deep group-hover:text-white">
                {s.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold leading-snug text-emerald-deep">{s.english}</span>
                <span className="block text-xs font-medium text-ink/60">
                  {s.period}, {s.ayaat} ayaat
                </span>
                <span className="mt-0.5 line-clamp-1 text-[13px] text-ink/70">{s.about}</span>
              </span>
              <span lang="ar" dir="rtl" className="font-arabic text-[2rem] leading-none text-emerald-deep">
                {s.arabic}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-2 px-3 pt-3">
        <span className="text-[13px] font-semibold text-ink/70">Jump to</span>
        {chips.map((c) => (
          <a
            key={c.label}
            href={c.href}
            className={`rounded-full border border-gold-accent/60 bg-surface px-3 py-1 text-[13px] font-semibold text-emerald-deep transition-colors hover:border-emerald-deep hover:bg-emerald-deep hover:text-white ${focus}`}
          >
            {c.label}
          </a>
        ))}
      </div>
    </div>
  );
}

// --- Subjects -----------------------------------------------------------------

function SubjectsList() {
  return (
    <div>
      <ListHeading aside={`${subjects.length} subjects`}>Browse subjects</ListHeading>
      <div className="space-y-3">
        {subjectsCategories.map((c) => (
          <section key={c.categoryId} aria-label={shortCategory(c.categoryName)}>
            <p className="mx-3 flex items-center gap-2 border-b border-emerald-deep/10 pb-1 text-xs font-bold text-emerald-rich">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold-accent" />
              {c.categoryName}
            </p>
            <ul className="mt-1 grid grid-cols-2 gap-x-1">
              {subjects
                .filter((s) => s.categoryId === c.categoryId)
                .map((s) => (
                  <li key={s.subjectId}>
                    <a href={`${SUBJECTS_PATH}?subjectId=${s.subjectId}`} className={`${row} py-1 hover:bg-sage-tint`}>
                      <span className="min-w-0 flex-1 text-sm font-semibold text-emerald-deep">{plainName(s.subjectNameEng)}</span>
                      <span lang="ar" dir="rtl" className="font-arabic text-[1.4rem] !leading-[1.6] text-emerald-deep/80">
                        {s.subjectName}
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

// --- Courses ------------------------------------------------------------------

function CoursesList() {
  return (
    <div>
      <ListHeading aside="Open for enrolment">Courses you can join</ListHeading>
      <ul className="space-y-1">
        {liveCourses()
          .slice(0, 4)
          .map((m) => (
            <li key={m.mccId}>
              <a href={`${MCC_PATH}?mccId=${m.mccId}`} className={`${row} py-2 hover:bg-sage-tint`}>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold leading-snug text-emerald-deep">{m.title}</span>
                  <span className="mt-0.5 line-clamp-1 text-[13px] text-ink/70">{m.description}</span>
                  <span className="mt-1.5 flex items-center gap-3">
                    {/* One segment per week of the course. */}
                    <span aria-hidden="true" className="flex gap-0.5">
                      {Array.from({ length: m.duration }, (_, w) => (
                        <span
                          key={w}
                          className="h-1.5 w-4 rounded-full bg-emerald-rich/60 transition-colors group-hover:bg-gold-accent"
                        />
                      ))}
                    </span>
                    <span className="text-xs font-semibold text-ink/70">
                      {mccUi.weeks(m.duration)}, {mccUi.units(m.totalUnits)}
                    </span>
                  </span>
                </span>
                <RowArrow />
              </a>
            </li>
          ))}
      </ul>
      <p className="mx-3 mt-3 flex items-center gap-2 rounded-xl border border-dashed border-gold-accent/50 bg-sage-tint/40 px-3 py-2.5 text-[13px] text-ink/70">
        <ComingSoon className="shrink-0 whitespace-nowrap" />
        {mccUi.comingSoonBody}
      </p>
    </div>
  );
}

// --- Khutbaat & Duroos --------------------------------------------------------

function KhutbaatList() {
  return (
    <div>
      <ListHeading aside="Approved by a scholar">Latest duroos and khutbaat</ListHeading>
      <ul className="space-y-1">
        {approvedKhutbaat()
          .slice(0, 4)
          .map((k) => {
            const subject = khutbaSubjects.find((s) => s.subjectId === k.subjectId);
            const isKhutbah = k.title.startsWith("Khutbah");
            return (
              <li key={k.khutbaId}>
                <a href={`${KHUTBAAT_PATH}?khutbaId=${k.khutbaId}`} className={`${row} py-2.5 hover:bg-sage-tint`}>
                  <span
                    className={`w-[4.5rem] shrink-0 rounded-md py-1 text-center text-xs font-bold ${
                      isKhutbah ? "bg-emerald-deep text-white" : "bg-sage-tint text-emerald-deep ring-1 ring-gold-accent/50"
                    }`}
                  >
                    {isKhutbah ? "Khutbah" : "Dars"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-bold leading-snug text-emerald-deep">
                      {k.title.replace(/^(Dars|Khutbah):\s*/, "")}
                    </span>
                    {subject && <span className="block text-xs font-medium text-ink/60">Subject: {plainName(subject.subjectNameEng)}</span>}
                    <span className="mt-0.5 line-clamp-1 text-[13px] text-ink/70">{k.khutbaSummary}</span>
                  </span>
                  <span
                    className="flex shrink-0 items-center gap-1 rounded-full bg-sage-tint px-2.5 py-1 text-xs font-semibold text-emerald-deep transition-colors group-hover:bg-emerald-deep group-hover:text-white"
                    title="Can be printed as a PDF"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF
                  </span>
                </a>
              </li>
            );
          })}
      </ul>
    </div>
  );
}

// --- Menu definitions ---------------------------------------------------------

const MENUS = {
  [QURAN_PATH]: {
    arabic: "القرآن الكريم",
    title: "Read the Quran",
    intro: "Arabic with Urdu and English, by surah or by parah.",
    facts: [
      ["114", "surahs"],
      ["30", "parahs"],
      ["6,236", "ayaat"],
    ],
    cta: "Open the reader",
    List: QuranList,
  },
  [SUBJECTS_PATH]: {
    arabic: "موضوعات",
    title: "Quranic subjects",
    intro: "Follow one theme through the whole Quran, with a scholar's summary.",
    facts: [
      [String(subjects.length), "subjects"],
      [String(subjectAyaat.filter((r) => r.approvedBy != null).length), "ayaat linked"],
    ],
    cta: "View all subjects",
    List: SubjectsList,
  },
  [MCC_PATH]: {
    arabic: "دورات",
    title: "Micro-credential courses",
    intro: "One course on the six articles of faith, studied unit by unit. More are on the way.",
    facts: [[String(liveCourses().length), liveCourses().length === 1 ? "open course" : "open courses"]],
    badge: { Icon: Award, text: "Certificate when you finish" },
    cta: "View courses",
    List: CoursesList,
  },
  [KHUTBAAT_PATH]: {
    arabic: "خطبات و دروس",
    title: "Duroos and khutbaat",
    intro: "Drafted from a Quranic subject, then approved by a scholar.",
    facts: [[String(approvedKhutbaat().length), "approved"]],
    badge: { Icon: FileDown, text: "Print any of them as a PDF" },
    cta: "View all",
    List: KhutbaatList,
  },
};

function Cover({ menu, href }) {
  return (
    <div className="bg-star-pattern-light flex flex-col border-r border-emerald-deep/10 p-6 text-ink">
      <p lang="ar" dir="rtl" className={`whitespace-nowrap font-arabic leading-[1.6] text-emerald-deep ${menu.arabic.length > 10 ? "text-[2rem]" : "text-[2.5rem]"}`}>
        {menu.arabic}
      </p>
      <span aria-hidden="true" className="ml-auto mt-3 h-0.5 w-10 rounded-full bg-gold-accent" />
      <p className="mt-3 text-xl font-extrabold leading-tight text-emerald-deep">{menu.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">{menu.intro}</p>

      <dl className="mt-5 flex gap-6 border-t border-emerald-deep/10 pt-4">
        {menu.facts.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="mt-1 text-xs text-ink/60">{label}</dt>
            <dd className="text-2xl font-extrabold tabular-nums leading-none text-emerald-deep">{n}</dd>
          </div>
        ))}
      </dl>
      {menu.badge && (
        <p className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-emerald-rich">
          <menu.badge.Icon className="h-4 w-4 text-gold-accent" aria-hidden="true" />
          {menu.badge.text}
        </p>
      )}

      <a
        href={href}
        className={`group mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-emerald-deep/20 transition-colors hover:bg-emerald-rich ${focus}`}
      >
        {menu.cta}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </a>
    </div>
  );
}

// caret: x offset (px) of the hovered link's centre inside the panel.
export default function NavMenu({ link, caret }) {
  const menu = MENUS[link.href];
  if (!menu) return null;
  const { List } = menu;
  return (
    <div className="relative w-[760px]">
      {/* Gold pointer to the hovered link, sitting on the gold top edge; glides when the panel moves. */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ left: caret }}
        transition={{ duration: 0.25, ease: EASE }}
        className="absolute -top-1 z-10 h-2.5 w-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-gold-accent"
      />
      <div className="h-[420px] overflow-hidden rounded-2xl border border-emerald-deep/10 bg-surface shadow-2xl shadow-emerald-deep/35">
        <div aria-hidden="true" className="h-0.5 bg-gold-accent" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={link.href}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="grid h-[calc(100%-2px)] grid-cols-[264px_1fr]"
          >
            <Cover menu={menu} href={link.href} />
            <div className="scroll-thin overflow-y-auto bg-surface p-4">
              <List />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
