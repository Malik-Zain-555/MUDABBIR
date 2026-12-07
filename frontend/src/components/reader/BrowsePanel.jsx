import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { JUZ_NAMES } from "../../data/quranMeta";
import { plain } from "./readerUtils";

const TABS = [
  { id: "surah", label: "Surah", count: 114 },
  { id: "parah", label: "Parah", count: 30 },
];

const CARD =
  "flex h-full w-full min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-deep";
const cardTone = (active) =>
  active
    ? "border-emerald-deep bg-emerald-deep text-white shadow-md shadow-emerald-deep/20"
    : "border-emerald-deep/10 bg-alabaster text-emerald-deep hover:border-emerald-deep/30 hover:bg-sage-tint";

// Surah | Parah tile picker: 2 tabs, instant search, scrolling tile grid.
// Used in the desktop sidebar, the mobile drawer and the Ctrl+K modal.
// `instance` keeps layoutIds unique; `gridCols` sets the columns; `compact`
// gives small tiles (number, Arabic, short English) for the sidebar/drawer;
// `gridHeight` sets the grid's height (fixed in the sidebar so switching
// tabs never changes the panel height).
export default function BrowsePanel({
  instance,
  tab,
  onTab,
  surahList,
  view,
  onSelect,
  autoFocus,
  gridCols = "grid-cols-2",
  compact = false,
  gridHeight = "flex-1",
  className = "",
}) {
  const [query, setQuery] = useState("");
  const gridRef = useRef(null);

  const items = useMemo(() => {
    const q = plain(query);
    const all =
      tab === "surah"
        ? surahList.map((s) => ({ id: s.id, en: s.en, ar: s.ar }))
        : JUZ_NAMES.map((n, i) => ({ id: i + 1, en: n.en, ar: n.ar }));
    if (!q) return all;
    return all.filter((it) => String(it.id) === q || plain(it.en).includes(q) || plain(it.ar).includes(q));
  }, [tab, surahList, query]);

  // Keep the active tile in view inside the grid (never scrolls the page)
  useEffect(() => {
    const grid = gridRef.current;
    const el = grid?.querySelector('[aria-current="true"]');
    if (!grid || !el) return;
    const top = el.offsetTop - grid.clientHeight / 2 + el.offsetHeight / 2;
    grid.scrollTo({ top: Math.max(top, 0) });
  }, [tab, view]);

  return (
    <div className={`flex min-h-0 flex-col rounded-3xl border border-emerald-deep/10 bg-surface p-3 shadow-sm ${className}`}>
      <div role="tablist" aria-label="Browse by" className="grid grid-cols-2 gap-1 rounded-xl bg-sage-tint p-1">
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTab(t.id)}
              className={`relative isolate rounded-lg px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep ${
                active ? "text-white" : "text-emerald-deep/70 hover:text-emerald-deep"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`${instance}-tab`}
                  className="absolute inset-0 -z-10 rounded-lg bg-emerald-deep shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {t.label} <span className={active ? "text-gold-accent" : "text-emerald-deep/50"}>({t.count})</span>
            </button>
          );
        })}
      </div>

      <div className="relative my-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && items[0] && onSelect(tab, items[0].id)}
          autoFocus={autoFocus}
          placeholder={tab === "surah" ? "Search surah name or number" : "Search parah name or number"}
          aria-label={tab === "surah" ? "Search surah" : "Search parah"}
          className="w-full rounded-xl border border-emerald-deep/15 bg-alabaster py-2 pl-9 pr-3 text-sm transition focus-visible:border-emerald-deep focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent/50"
        />
      </div>

      {items.length === 0 ? (
        <p className={`min-h-0 p-2 text-sm text-ink/60 ${gridHeight}`}>No {tab} found.</p>
      ) : (
        <ul
          ref={gridRef}
          aria-label={tab === "surah" ? "Surahs" : "Parahs"}
          className={`scroll-thin relative -mr-1 grid min-h-0 content-start overflow-y-auto pr-1 ${gridHeight} ${
            compact ? "gap-1.5" : "gap-2"
          } ${gridCols}`}
        >
          {items.map((it) => {
            const active = view.kind === tab && view.id === it.id;
            return (
              <li key={it.id}>
                <button
                  type="button"
                  onClick={() => onSelect(tab, it.id)}
                  aria-current={active ? "true" : undefined}
                  title={`${it.id}. ${it.en}`}
                  className={`${CARD} ${cardTone(active)} ${compact ? "rounded-lg p-2" : ""}`}
                >
                  {compact ? (
                    <>
                      <span className={`text-[11px] font-bold leading-none ${active ? "text-gold-accent" : "text-emerald-deep/55"}`}>{it.id}</span>
                      <span lang="ar" dir="rtl" className="w-full truncate font-arabic text-sm leading-[1.9]">
                        {it.ar}
                      </span>
                      <span className={`w-full truncate text-[11px] font-semibold leading-tight ${active ? "" : "text-ink/70"}`}>{it.en}</span>
                    </>
                  ) : (
                    <>
                      <span className={`text-xs font-bold ${active ? "text-gold-accent" : "text-emerald-deep/55"}`}>{it.id}</span>
                      <span className={`w-full truncate text-sm font-semibold ${active ? "" : "text-ink/80"}`}>{it.en}</span>
                      <span lang="ar" dir="rtl" className="font-arabic text-lg leading-[1.8]">
                        {it.ar}
                      </span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
