import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { JUZ, JUZ_NAMES } from "../../data/quranMeta";
import { plain, plural } from "./readerUtils";

const TABS = [
  { id: "surah", label: "Surah", count: 114 },
  { id: "parah", label: "Parah", count: 30 },
];

const ROW =
  "group relative isolate flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep";

function ActiveBg({ layoutId }) {
  return (
    <motion.span
      layoutId={layoutId}
      className="absolute inset-0 -z-10 rounded-xl bg-emerald-deep shadow-md shadow-emerald-deep/20"
      transition={{ type: "spring", stiffness: 400, damping: 34 }}
    />
  );
}

function NumberBox({ n, active }) {
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
        active ? "bg-white/15 text-gold-accent" : "bg-sage-tint text-emerald-deep group-hover:bg-surface"
      }`}
    >
      {n}
    </span>
  );
}

// Surah / Parah picker (tabs + instant search), shown in the QuickSwitcher.
// Enter picks the first match.
export default function ReaderSidebar({ instance, tab, onTab, surahList, view, onSelect, autoFocus, grid, className = "" }) {
  const [query, setQuery] = useState("");
  const listRef = useRef(null);
  const surahName = useMemo(() => Object.fromEntries(surahList.map((s) => [s.id, s.en])), [surahList]);

  const surahs = useMemo(() => {
    const q = plain(query);
    if (!q) return surahList;
    return surahList.filter(
      (s) => String(s.id) === q || plain(s.en).includes(q) || plain(s.ar).includes(q)
    );
  }, [surahList, query]);

  const parahs = useMemo(() => {
    const all = JUZ.map(([s, a], i) => ({ id: i + 1, s, a, ...JUZ_NAMES[i] }));
    const q = plain(query);
    if (!q) return all;
    return all.filter((p) => String(p.id) === q || plain(p.en).includes(q) || plain(p.ar).includes(q));
  }, [query]);

  // Keep the current item in view inside the list (not the page).
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector('[aria-current="true"]');
    if (!list || !el) return;
    const top = el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2;
    list.scrollTo({ top: Math.max(top, 0) });
  }, [tab, view]);

  const isSurahTab = tab === "surah";
  const empty = isSurahTab ? surahs.length === 0 : parahs.length === 0;

  const onSearchKey = (e) => {
    if (e.key !== "Enter") return;
    const first = isSurahTab ? surahs[0] : parahs[0];
    if (first) onSelect(tab, first.id);
  };

  return (
    <div className={`flex min-h-0 flex-col rounded-3xl border border-emerald-deep/10 bg-surface p-3 shadow-sm ${className}`}>
      <div role="tablist" aria-label="Browse by" className="grid grid-cols-2 gap-1 rounded-2xl bg-sage-tint p-1">
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTab(t.id)}
              className={`relative isolate rounded-xl px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep ${
                active ? "text-emerald-deep" : "text-ink/60 hover:text-emerald-deep"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`${instance}-tab`}
                  className="absolute inset-0 -z-10 rounded-xl bg-surface shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {t.label} <span className="font-semibold text-gold-accent">({t.count})</span>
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
          onKeyDown={onSearchKey}
          autoFocus={autoFocus}
          placeholder={isSurahTab ? "Search surah name or number" : "Search parah name or number"}
          aria-label={isSurahTab ? "Search surah" : "Search parah"}
          className="w-full rounded-xl border border-emerald-deep/15 bg-alabaster py-2 pl-9 pr-3 text-sm transition focus-visible:border-emerald-deep focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent/50"
        />
      </div>

      <nav
        ref={listRef}
        aria-label={isSurahTab ? "Surahs" : "Parahs"}
        className={`scroll-thin relative -mr-1 min-h-0 flex-1 overflow-y-auto pr-1 ${
          grid ? "grid content-start gap-1 sm:grid-cols-2 lg:grid-cols-3" : "space-y-0.5"
        }`}
      >
        {empty && <p className="col-span-full p-2 text-sm text-ink/60">No {tab} found.</p>}

        {isSurahTab
          ? surahs.map((s) => {
              const active = view.kind === "surah" && view.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelect("surah", s.id)}
                  aria-current={active ? "true" : undefined}
                  className={`${ROW} ${active ? "text-white" : "text-ink hover:bg-sage-tint"}`}
                >
                  {active && <ActiveBg layoutId={`${instance}-active`} />}
                  <NumberBox n={s.id} active={active} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{s.en}</span>
                    <span className={`block truncate text-xs ${active ? "text-white/70" : "text-ink/55"}`}>
                      {[s.period, plural(s.ayaat, "Ayah", "Ayaat"), plural(s.rukus, "Ruku", "Rukus")]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                  <span lang="ar" dir="rtl" className="shrink-0 font-arabic text-lg">
                    {s.ar}
                  </span>
                </button>
              );
            })
          : parahs.map((p) => {
              const active = view.kind === "parah" && view.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelect("parah", p.id)}
                  aria-current={active ? "true" : undefined}
                  className={`${ROW} ${active ? "text-white" : "text-ink hover:bg-sage-tint"}`}
                >
                  {active && <ActiveBg layoutId={`${instance}-active`} />}
                  <NumberBox n={p.id} active={active} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{p.en}</span>
                    <span className={`block truncate text-xs ${active ? "text-white/70" : "text-ink/55"}`}>
                      Starts {surahName[p.s] ?? `Surah ${p.s}`} {p.s}:{p.a}
                    </span>
                  </span>
                  <span lang="ar" dir="rtl" className="shrink-0 font-arabic text-lg">
                    {p.ar}
                  </span>
                </button>
              );
            })}
      </nav>
      <p className="mt-2 hidden gap-3 border-t border-emerald-deep/10 px-1 pt-2 text-xs text-ink/50 sm:flex">
        <span>
          <kbd className="rounded border border-emerald-deep/15 bg-alabaster px-1.5 font-sans">Enter</kbd> open first match
        </span>
        <span>
          <kbd className="rounded border border-emerald-deep/15 bg-alabaster px-1.5 font-sans">Esc</kbd> close
        </span>
      </p>
    </div>
  );
}
