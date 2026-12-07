import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { JUZ_NAMES } from "../../data/quranMeta";
import { EASE } from "../ui/motion";
import { plain } from "./readerUtils";

const TABS = [
  { id: "surah", label: "Surah", count: 114 },
  { id: "parah", label: "Parah", count: 30 },
];

const CARD =
  "flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-deep";
const cardTone = (active) =>
  active
    ? "border-emerald-deep bg-emerald-deep text-white shadow-md shadow-emerald-deep/20"
    : "border-emerald-deep/10 bg-alabaster text-emerald-deep hover:border-emerald-deep/30 hover:bg-sage-tint";

// Collapsible Surah | Parah grid selector above the banner. Open when the
// reader loads; collapses after a pick so it doesn't push the verses down.
export default function QuickBrowseBar({ tab, onTab, surahList, view, onSelect }) {
  const [expanded, setExpanded] = useState(true);
  const [query, setQuery] = useState("");

  const surahs = useMemo(() => {
    const q = plain(query);
    if (!q) return surahList;
    return surahList.filter((s) => String(s.id) === q || plain(s.en).includes(q) || plain(s.ar).includes(q));
  }, [surahList, query]);

  const pick = (kind, id) => {
    setExpanded(false);
    onSelect(kind, id);
  };

  const chooseTab = (id) => {
    onTab(id);
    setExpanded(true);
  };

  return (
    <nav aria-label="Browse surahs and parahs" className="mb-4 rounded-2xl border border-emerald-deep/10 bg-surface p-2.5 shadow-sm">
      <div className="flex items-center gap-2">
        <div role="tablist" aria-label="Browse by" className="grid flex-1 grid-cols-2 gap-1 rounded-xl bg-sage-tint p-1">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="browse-grid"
                onClick={() => chooseTab(t.id)}
                className={`relative isolate rounded-lg px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep sm:text-base ${
                  active ? "text-white" : "text-emerald-deep/70 hover:text-emerald-deep"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="browse-tab"
                    className="absolute inset-0 -z-10 rounded-lg bg-emerald-deep shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {t.label} <span className={active ? "text-gold-accent" : "text-emerald-deep/50"}>({t.count})</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-controls="browse-grid"
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-emerald-deep/15 bg-surface px-3 text-sm font-semibold text-emerald-deep transition hover:bg-sage-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
        >
          <span className="hidden sm:inline">{expanded ? "Hide grid" : "Show grid"}</span>
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
          <span className="sr-only sm:hidden">{expanded ? "Hide grid" : "Show grid"}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id="browse-grid"
            key="grid"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            {tab === "parah" ? (
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {JUZ_NAMES.map((n, i) => {
                  const id = i + 1;
                  const active = view.kind === "parah" && view.id === id;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => pick("parah", id)}
                        aria-current={active ? "true" : undefined}
                        className={`${CARD} ${cardTone(active)}`}
                      >
                        <span className={`text-xs font-bold ${active ? "text-gold-accent" : "text-emerald-deep/55"}`}>{id}</span>
                        <span lang="ar" dir="rtl" className="font-arabic text-lg leading-[1.8]">
                          {n.ar}
                        </span>
                        <span className={`w-full truncate text-xs font-semibold ${active ? "text-white/85" : "text-ink/65"}`}>
                          {n.en}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-3">
                <div className="relative mb-2">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && surahs[0] && pick("surah", surahs[0].id)}
                    placeholder="Search surah name or number"
                    aria-label="Search surah"
                    className="w-full rounded-xl border border-emerald-deep/15 bg-alabaster py-2 pl-9 pr-3 text-sm transition focus-visible:border-emerald-deep focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent/50"
                  />
                </div>
                {surahs.length === 0 ? (
                  <p className="p-2 text-sm text-ink/60">No surah found.</p>
                ) : (
                  <ul className="scroll-thin grid max-h-[22rem] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {surahs.map((s) => {
                      const active = view.kind === "surah" && view.id === s.id;
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => pick("surah", s.id)}
                            aria-current={active ? "true" : undefined}
                            className={`${CARD} ${cardTone(active)}`}
                          >
                            <span className={`text-xs font-bold ${active ? "text-gold-accent" : "text-emerald-deep/55"}`}>{s.id}</span>
                            <span className="w-full truncate text-sm font-semibold">{s.en}</span>
                            <span lang="ar" dir="rtl" className="font-arabic text-lg leading-[1.8]">
                              {s.ar}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
