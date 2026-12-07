import { useState } from "react";
import { ChevronLeft, ChevronRight, GraduationCap, TrendingUp } from "lucide-react";
import { trendingTopics, trendingMccs } from "../../data/landingData";
import RevealOnScroll from "../ui/RevealOnScroll";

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

function EmptyTrendingBox({ title, icon: Icon, index }) {
  return (
    <RevealOnScroll index={index} className="relative flex min-h-[260px] flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface shadow-sm">
      <header className="flex items-center gap-2 border-b border-emerald-deep/10 px-5 py-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-tint text-emerald-deep">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="font-bold text-emerald-deep">{title}</h3>
      </header>
      <div className="relative flex flex-1 items-center justify-center p-6">
        {/* Blurred skeleton rows behind the label */}
        <div className="absolute inset-0 space-y-3 p-6 opacity-60 blur-[2px]" aria-hidden="true">
          {[80, 65, 72, 55].map((w) => (
            <div key={w} className="h-4 rounded-full bg-sage-tint" style={{ width: `${w}%` }} />
          ))}
        </div>
        <span className="relative rounded-full bg-emerald-deep px-6 py-2.5 text-base font-bold tracking-wide text-white shadow-lg shadow-emerald-deep/25">
          Coming soon
        </span>
      </div>
    </RevealOnScroll>
  );
}

export default function TrendingSection() {
  const [, setPage] = useState(0);
  const pages = Math.ceil(Math.max(trendingTopics.length, trendingMccs.length) / PER_PAGE);
  const go = (d) => setPage((p) => (p + d + pages) % pages);

  return (
    <section className="mx-auto flex max-w-6xl gap-2 px-3 pt-10 sm:gap-4 sm:px-4" aria-label="Trending">
      <Arrow dir="left" onClick={() => go(-1)} />
      <div className="grid min-w-0 flex-1 gap-4 md:grid-cols-2 md:gap-6">
        <EmptyTrendingBox title="Trending subjects" icon={TrendingUp} index={0} />
        <EmptyTrendingBox title="Trending courses" icon={GraduationCap} index={1} />
      </div>
      <Arrow dir="right" onClick={() => go(1)} />
    </section>
  );
}
