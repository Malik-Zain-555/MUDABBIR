import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap, TrendingUp } from "lucide-react";
import { getSubjects } from "../../data/subjectsData";
import { getMccs } from "../../data/mccData";
import RevealOnScroll from "../ui/RevealOnScroll";
import { focusRing } from "../ui/motion";

const PER_PAGE = 4;

function Arrow({ dir, onClick }) {
  const Icon = dir === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous trending items" : "Next trending items"}
      className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full border border-emerald-deep/15 bg-surface text-emerald-deep shadow-sm transition-all duration-300 hover:scale-105 hover:bg-emerald-deep hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

function Skeleton() {
  return (
    <div className="space-y-3 p-6" aria-hidden="true">
      {[80, 65, 72, 55].map((w) => (
        <div key={w} className="h-4 animate-pulse rounded-full bg-sage-tint" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

// Items of one page; wraps around when this list has fewer pages than the other.
function pageOf(items, page) {
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const p = page % pages;
  return items.slice(p * PER_PAGE, p * PER_PAGE + PER_PAGE);
}

function TrendingBox({ title, icon: Icon, index, items, allHref, allLabel }) {
  return (
    <RevealOnScroll
      index={index}
      className="relative flex min-h-[260px] flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface shadow-sm"
    >
      <header className="flex items-center justify-between gap-2 border-b border-emerald-deep/10 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-tint text-emerald-deep">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="font-bold text-emerald-deep">{title}</h3>
        </div>
        <a
          href={allHref}
          className={`inline-flex items-center gap-1 rounded-full text-sm font-semibold text-emerald-deep/80 transition-colors hover:text-emerald-rich ${focusRing}`}
        >
          {allLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>
      {items ? (
        <ul className="flex-1 divide-y divide-emerald-deep/10">
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className={`flex items-baseline justify-between gap-3 px-5 py-3 transition-colors hover:bg-sage-tint/60 ${focusRing}`}
              >
                <span className="font-semibold text-ink">{it.title}</span>
                <span className="shrink-0 text-sm text-ink/65">{it.meta}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <Skeleton />
      )}
    </RevealOnScroll>
  );
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function TrendingSection() {
  const [page, setPage] = useState(0);
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all([getSubjects(), getMccs()]).then(([subjects, mccs]) => {
      if (!alive) return;
      setData({
        subjects: subjects.map((s) => ({
          href: `/subjects?subjectId=${s.subjectId}`,
          title: s.subjectNameEng,
          meta: s.ayaatCount === 1 ? "1 ayah" : `${s.ayaatCount} ayaat`,
        })),
        mccs: mccs.map((m) => ({
          href: `/mcc?mccId=${m.mccId}`,
          title: m.title,
          meta: `${plural(m.totalUnits, "unit")} · ${plural(m.duration, "week")}`,
        })),
      });
    });
    return () => {
      alive = false;
    };
  }, []);

  const pages = data ? Math.ceil(Math.max(data.subjects.length, data.mccs.length, 1) / PER_PAGE) : 1;
  const go = (d) => setPage((p) => (p + d + pages) % pages);

  return (
    <section className="mx-auto flex max-w-6xl gap-2 px-3 pt-10 sm:gap-4 sm:px-4" aria-label="Trending">
      {pages > 1 && <Arrow dir="left" onClick={() => go(-1)} />}
      <div className="grid min-w-0 flex-1 gap-4 md:grid-cols-2 md:gap-6">
        <TrendingBox
          title="Trending subjects"
          icon={TrendingUp}
          index={0}
          items={data && pageOf(data.subjects, page)}
          allHref="/subjects"
          allLabel="All subjects"
        />
        <TrendingBox
          title="Trending courses"
          icon={GraduationCap}
          index={1}
          items={data && pageOf(data.mccs, page)}
          allHref="/mcc"
          allLabel="All courses"
        />
      </div>
      {pages > 1 && <Arrow dir="right" onClick={() => go(1)} />}
    </section>
  );
}
