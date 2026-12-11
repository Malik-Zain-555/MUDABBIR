import { KHUTBAAT_PATH, MCC_PATH, QURAN_PATH, SUBJECTS_PATH, marqueeUi } from "../../data/landingData";
import { mccOfferings, mccs } from "../../data/mccData";
import { khutbaat } from "../../data/khutbaatData";
import { subjects } from "../../data/subjectsData";
import { formatDate, formatFee } from "../mcc/format";
import IslamicStar from "../ui/IslamicStar";

// Seconds each item stays on screen; the loop speed scales with the item count.
const SECONDS_PER_ITEM = 8;

// "Al-Qadr (Divine Decree)" -> "Divine Decree".
const plainName = (eng) => eng.match(/\(([^)]+)\)/)?.[1] ?? eng;

// Real news, newest first within each kind, then interleaved so kinds alternate.
function buildItems() {
  const courses = mccOfferings
    .filter((o) => o.offeringStatus === "OPEN")
    .sort((a, b) => a.offerDate.localeCompare(b.offerDate))
    .map((o) => {
      const course = mccs.find((m) => m.mccId === o.mccId && m.mccStatus === "APPROVED");
      return (
        course && {
          key: `mcc-${o.mccId}-${o.offerDate}`,
          tag: marqueeUi.tags.course,
          text: marqueeUi.course(course.title, formatDate(o.offerDate), o.regFee === 0 ? marqueeUi.free : formatFee(o.regFee)),
          href: `${MCC_PATH}?mccId=${course.mccId}`,
        }
      );
    })
    .filter(Boolean);

  const duroos = khutbaat
    .filter((k) => k.approvalStatus === "APPROVED" && k.approvedAt)
    .sort((a, b) => b.approvedAt.localeCompare(a.approvedAt))
    .slice(0, 3)
    .map((k) => {
      const isKhutbah = k.title.startsWith("Khutbah");
      return {
        key: `khutba-${k.khutbaId}`,
        tag: isKhutbah ? marqueeUi.tags.khutbah : marqueeUi.tags.dars,
        text: k.title.replace(/^(Dars|Khutbah):\s*/, ""),
        href: `${KHUTBAAT_PATH}?khutbaId=${k.khutbaId}`,
      };
    });

  const names = subjects.map((s) => plainName(s.subjectNameEng));
  const general = [
    names.length > 1 && {
      key: "subjects",
      tag: marqueeUi.tags.subjects,
      text: marqueeUi.subjects(names.length, names[0], names.at(-1)),
      href: SUBJECTS_PATH,
    },
    { key: "quran", tag: marqueeUi.tags.quran, text: marqueeUi.quran, href: QURAN_PATH },
  ].filter(Boolean);

  const lanes = [courses, duroos, general];
  const out = [];
  for (let i = 0; lanes.some((l) => i < l.length); i++) lanes.forEach((l) => l[i] && out.push(l[i]));
  return out;
}

const items = buildItems();

function Item({ item, hidden }) {
  return (
    <a
      href={item.href}
      tabIndex={hidden ? -1 : undefined}
      className="group/item flex items-center gap-3 whitespace-nowrap rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-emerald-deep/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
    >
      <span className="rounded-full bg-emerald-deep px-2.5 py-1 text-xs font-bold text-gold-accent">{item.tag}</span>
      <span className="text-[15px] font-semibold text-emerald-deep underline-offset-4 group-hover/item:underline">{item.text}</span>
    </a>
  );
}

export default function MarqueeStrip() {
  if (items.length === 0) return null;

  // Two identical groups so the loop has no gap (track moves -50%).
  const group = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.key} className="flex items-center">
          <Item item={item} hidden={hidden} />
          <IslamicStar className="mx-5 h-4 w-4 shrink-0 text-emerald-deep/50" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={marqueeUi.ariaLabel} className="relative flex items-stretch bg-gold-accent shadow-md shadow-emerald-deep/15">
      {/* Pinned label */}
      <div className="relative z-10 flex shrink-0 items-center gap-2.5 bg-emerald-deep py-3 pl-4 pr-5 text-sm font-extrabold text-gold-accent sm:pl-6">
        <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-accent opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-accent" />
        </span>
        {marqueeUi.label}
        {/* Arrow-shaped edge into the ribbon */}
        <span aria-hidden="true" className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rotate-45 bg-emerald-deep" />
      </div>

      {/* Scrolling items; pauses on hover or keyboard focus. With reduced motion it stops and scrolls by hand. */}
      <div
        className="group/ticker flex-1 overflow-hidden py-2 motion-reduce:overflow-x-auto"
        style={{ maskImage: "linear-gradient(to right, transparent, black 3%, black 96%, transparent)" }}
      >
        <div
          className="flex w-max animate-marquee pl-6 group-hover/ticker:[animation-play-state:paused] group-focus-within/ticker:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: `${items.length * SECONDS_PER_ITEM}s` }}
        >
          {group(false)}
          <div className="contents motion-reduce:hidden">{group(true)}</div>
        </div>
      </div>
    </section>
  );
}
