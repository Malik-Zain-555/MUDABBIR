import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, PenLine } from "lucide-react";
import { KHUTBAAT_PATH } from "../../data/landingData";
import { getKhutbaById, getKhutbaat } from "../../data/khutbaatData";
import RevealOnScroll from "../ui/RevealOnScroll";
import { btnOutline, btnPrimary } from "../ui/classes";
import { EASE, focusRing } from "../ui/motion";

// "Dars: Gratitude in Daily Life" -> { kind: "Dars", name: "Gratitude in Daily Life" }
function splitTitle(title) {
  const m = title.match(/^(Dars|Khutbah)\s*:\s*(.+)$/i);
  return m ? { kind: m[1], name: m[2] } : { kind: "Dars", name: title };
}

// First quoted ayah with its reference, e.g. "... patient" (2:155)
function firstAyah(text) {
  const m = text.match(/"([^"]+)"\s*\((\d+:\d+(?:-\d+)?)\)/);
  return m ? { text: m[1], ref: m[2] } : null;
}

const outlineOf = (k) =>
  [k.subheading1, k.subheading2, k.subheading3, k.subheading4, k.subheading5].filter(Boolean);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const OUTLINE_SHOWN = 3;

// Every item is drawn in the same grid cell and only the active one is shown,
// so the box always has the height of the tallest item and never jumps.
function Feature({ item, active }) {
  const { khutba, subject, approver } = item;
  const { kind, name } = splitTitle(khutba.title);
  const ayah = firstAyah(khutba.khutbaDescription);
  const outline = outlineOf(khutba);

  return (
    <motion.article
      initial={false}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: active ? 0.45 : 0, ease: EASE }}
      aria-hidden={!active}
      inert={!active}
      className={`col-start-1 row-start-1 flex h-full flex-col ${active ? "" : "invisible"}`}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-accent">
            {kind}
            {subject && <span className="text-ink/45"> · {subject.subjectNameEng}</span>}
          </p>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-emerald-deep sm:text-3xl">
            {name}
          </h3>
        </div>
        {subject && (
          <span lang="ar" dir="rtl" className="hidden shrink-0 font-arabic text-4xl leading-none text-emerald-deep/80 sm:block">
            {subject.subjectName}
          </span>
        )}
      </div>

      {ayah && (
        <blockquote className="mt-6 border-l-2 border-gold-accent pl-5">
          <p className="text-lg leading-8 text-ink/85">“{ayah.text}”</p>
          <footer className="mt-1 text-sm font-semibold text-emerald-rich">Quran {ayah.ref}</footer>
        </blockquote>
      )}

      <div className="mb-8 mt-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50">Outline</p>
        <ol className="mt-3 space-y-2.5">
          {outline.slice(0, OUTLINE_SHOWN).map((point, i) => (
            <li key={point} className="flex gap-4 text-[15px] leading-6 text-ink/80">
              <span className="w-6 shrink-0 pt-px text-sm font-bold tabular-nums text-gold-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{point}</span>
            </li>
          ))}
          {outline.length > OUTLINE_SHOWN && (
            <li className="pl-10 text-sm text-ink/50">
              and {outline.length - OUTLINE_SHOWN} more {outline.length - OUTLINE_SHOWN === 1 ? "point" : "points"}
            </li>
          )}
        </ol>
      </div>

      {/* Text wraps inside its column; the button never moves to its own line. */}
      <div className="mt-auto flex flex-col gap-4 border-t border-emerald-deep/10 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-tint text-emerald-rich">
            <PenLine className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 text-sm leading-5">
            <p className="truncate text-ink/60">
              Reviewed by <span className="font-semibold text-ink">{approver?.userName ?? "a scholar"}</span>
            </p>
            <p className="whitespace-nowrap text-ink/50">
              Drafted with AI · <time dateTime={khutba.approvedAt}>{formatDate(khutba.approvedAt)}</time>
            </p>
          </div>
        </div>
        <a href={`${KHUTBAAT_PATH}?khutbaId=${khutba.khutbaId}`} className={`${btnPrimary} shrink-0 self-start sm:min-w-[11.5rem] sm:self-auto`}>
          Read the {kind.toLowerCase()}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

function IndexItem({ item, active, onSelect }) {
  const { kind, name } = splitTitle(item.title);
  return (
    <li className="min-w-[15rem] snap-start lg:min-w-0">
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={`relative w-full rounded-2xl px-4 py-3.5 text-left transition-colors ${
          active ? "" : "hover:bg-sage-tint/60"
        } ${focusRing}`}
      >
        {active && (
          <motion.span
            layoutId="duroos-active"
            className="absolute inset-0 rounded-2xl border border-emerald-deep/10 bg-surface shadow-sm"
            transition={{ duration: 0.35, ease: EASE }}
          />
        )}
        <span className="relative block">
          <span className={`block text-[11px] font-bold uppercase tracking-[0.18em] ${active ? "text-gold-accent" : "text-ink/45"}`}>
            {kind}
          </span>
          <span className={`mt-1 block font-bold leading-snug ${active ? "text-emerald-deep" : "text-ink/80"}`}>
            {name}
          </span>
          {item.subject && (
            <span className="mt-0.5 block text-sm text-ink/55">{item.subject.subjectNameEng}</span>
          )}
        </span>
      </button>
    </li>
  );
}

function Skeleton() {
  return (
    <div className="space-y-4 p-8" aria-hidden="true">
      {[30, 70, 90, 85, 60].map((w, i) => (
        <div key={i} className="h-4 animate-pulse rounded-full bg-sage-tint" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

export default function AiDuroosBox() {
  const [items, setItems] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const [details, setDetails] = useState(null);

  // Load every approved item's detail up front so all of them can be measured.
  useEffect(() => {
    let alive = true;
    getKhutbaat()
      .then((rows) => Promise.all(rows.map((k) => getKhutbaById(k.khutbaId))).then((d) => [rows, d]))
      .then(([rows, d]) => {
        if (!alive) return;
        setItems(rows);
        setDetails(d.filter(Boolean));
        if (rows.length) setActiveId(rows[0].khutbaId);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <RevealOnScroll as="section" className="mx-auto max-w-6xl px-3 pt-10 sm:px-4" aria-label="Duroos and khutbaat">
      <div className="grid overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface shadow-sm lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="min-h-[420px] p-6 sm:p-10">
          {details?.length ? (
            <div className="grid h-full">
              {details.map((d) => (
                <Feature key={d.khutba.khutbaId} item={d} active={d.khutba.khutbaId === activeId} />
              ))}
            </div>
          ) : (
            <Skeleton />
          )}
        </div>

        <aside className="order-first flex flex-col border-b border-emerald-deep/10 bg-alabaster p-4 sm:p-5 lg:order-none lg:border-b-0 lg:border-l">
          <div className="flex items-baseline justify-between px-2 pb-3 pt-1">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-rich">In the collection</h3>
            {items && <span className="text-xs font-semibold tabular-nums text-ink/45">{items.length} approved</span>}
          </div>
          {items ? (
            <ul className="scroll-thin -mx-1 flex snap-x gap-1 overflow-x-auto px-1 pb-1 lg:flex-col lg:overflow-visible">
              {items.map((k) => (
                <IndexItem
                  key={k.khutbaId}
                  item={k}
                  active={k.khutbaId === activeId}
                  onSelect={() => setActiveId(k.khutbaId)}
                />
              ))}
            </ul>
          ) : (
            <Skeleton />
          )}
          <div className="mt-4 lg:mt-auto lg:pt-4">
            <a href={KHUTBAAT_PATH} className={`${btnOutline} lg:w-full`}>
              Browse all duroos and khutbaat
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </RevealOnScroll>
  );
}
