import { useState } from "react";
import { trendingTopics, trendingMccs } from "../../data/landingData";
import ComingSoon from "./ComingSoon";

const PER_PAGE = 4;

function Arrow({ dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Previous trending items" : "Next trending items"}
      className="flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border-2 border-[#0F3D2E] text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

function EmptyTrendingBox() {
  return (
    <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#0F3D2E] bg-white/40 p-6 backdrop-blur-md">
      {/* Subtle decorative background shapes so the blur effect is visible */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#0F3D2E]/15 via-white/30 to-[#0F3D2E]/20" />

      <span className="rounded-full bg-[#0F3D2E] px-8 py-3 text-xl font-bold tracking-wide text-white shadow-lg sm:text-2xl">
        Coming soon
      </span>
    </div>
  );
}


export default function TrendingSection() {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(Math.max(trendingTopics.length, trendingMccs.length) / PER_PAGE);
  const go = (d) => setPage((p) => (p + d + pages) % pages);

  return (
    <section className="mx-auto flex max-w-6xl gap-2 px-3 pt-8 sm:gap-4 sm:px-4" aria-label="Trending">
      <Arrow dir="left" onClick={() => go(-1)} />
      <div className="grid min-w-0 flex-1 gap-4 md:grid-cols-2 md:gap-6">
        <EmptyTrendingBox />
        <EmptyTrendingBox />
      </div>
      <Arrow dir="right" onClick={() => go(1)} />
    </section>
  );
}
