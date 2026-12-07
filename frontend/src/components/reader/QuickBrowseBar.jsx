import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { JUZ_NAMES } from "../../data/quranMeta";

const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);

const TABS = [
  { id: "surah", label: "Surah", count: 114 },
  { id: "parah", label: "Parah", count: 30 },
];

const ARROW =
  "hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-deep/15 bg-surface text-emerald-deep transition hover:bg-sage-tint focus-visible:outline-2 focus-visible:outline-emerald-deep disabled:pointer-events-none disabled:opacity-30 md:inline-flex";

// Always-visible Surah | Parah switch with a horizontal chip strip of every
// Surah or Parah. The Search button opens the full QuickSwitcher grid.
export default function QuickBrowseBar({ tab, onTab, surahList, view, onSelect, onOpenSearch }) {
  const stripRef = useRef(null);
  const centeredOnce = useRef(false);
  const [edges, setEdges] = useState({ left: false, right: true });

  const items =
    tab === "surah"
      ? surahList.map((s) => ({ id: s.id, label: s.en }))
      : JUZ_NAMES.map((n, i) => ({ id: i + 1, label: n.en }));

  const updateEdges = () => {
    const el = stripRef.current;
    if (!el) return;
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };

  // Track whether the strip can scroll further (also after resizes)
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => {
      setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Centre the active chip inside the strip. This scrolls the strip only;
  // element.scrollIntoView would also move the page (and undo deep-link scrolls).
  useEffect(() => {
    const strip = stripRef.current;
    const chip = strip?.querySelector('[aria-current="true"]');
    if (!strip || !chip) return;
    const left = chip.offsetLeft - strip.clientWidth / 2 + chip.offsetWidth / 2;
    // Jump straight there on first render, glide on later changes
    strip.scrollTo({ left: Math.max(left, 0), behavior: centeredOnce.current ? "smooth" : "auto" });
    centeredOnce.current = true;
  }, [tab, view]);

  const scrollBy = (dir) => {
    const el = stripRef.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Browse surahs and parahs"
      className="mb-4 flex flex-col gap-3 rounded-2xl border border-emerald-deep/10 bg-surface p-2.5 shadow-sm md:flex-row md:items-center"
    >
      <div className="flex shrink-0 items-center gap-2">
        <div role="tablist" aria-label="Browse by" className="flex rounded-full bg-sage-tint p-1">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTab(t.id)}
                className={`relative isolate rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep ${
                  active ? "text-white" : "text-emerald-deep/70 hover:text-emerald-deep"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="browse-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-emerald-deep shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {t.label}{" "}
                <span className={active ? "text-gold-accent" : "text-emerald-deep/50"}>({t.count})</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onOpenSearch}
          aria-haspopup="dialog"
          aria-keyshortcuts={IS_MAC ? "Meta+K /" : "Control+K /"}
          className="ml-auto inline-flex h-9 items-center gap-2 rounded-full border border-emerald-deep/15 bg-surface px-3 text-sm font-semibold text-emerald-deep transition hover:border-emerald-deep hover:bg-sage-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep md:ml-0"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className="md:sr-only">View all</span>
          <kbd className="hidden rounded-md border border-emerald-deep/15 bg-alabaster px-1.5 py-0.5 font-sans text-[11px] font-semibold text-ink/55 sm:inline">
            {IS_MAC ? "⌘K" : "Ctrl K"}
          </kbd>
        </button>
      </div>

      <div className="flex min-w-0 flex-1 items-center gap-1.5">
        <button type="button" className={ARROW} onClick={() => scrollBy(-1)} disabled={!edges.left} aria-label="Scroll left">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <ul
          ref={stripRef}
          onScroll={updateEdges}
          className="scroll-thin relative flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1"
        >
          {items.map((it) => {
            const active = view.kind === tab && view.id === it.id;
            return (
              <li key={it.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onSelect(tab, it.id)}
                  aria-current={active ? "true" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-deep ${
                    active
                      ? "bg-emerald-deep text-white shadow-md shadow-emerald-deep/20"
                      : "bg-sage-tint text-emerald-deep hover:bg-emerald-deep/10"
                  }`}
                >
                  <span className={active ? "text-gold-accent" : "text-emerald-deep/55"}>{it.id}.</span> {it.label}
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" className={ARROW} onClick={() => scrollBy(1)} disabled={!edges.right} aria-label="Scroll right">
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
