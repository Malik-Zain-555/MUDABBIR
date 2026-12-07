import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, RefreshCw } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import { LoadingState } from "../components/ui/StatusMessage";
import { btnPrimary } from "../components/ui/classes";
import BrowsePanel from "../components/reader/BrowsePanel";
import ReaderDrawer from "../components/reader/ReaderDrawer";
import QuickSwitcher from "../components/reader/QuickSwitcher";
import ReaderToolbar from "../components/reader/ReaderToolbar";
import ReaderPager from "../components/reader/ReaderPager";
import VerseCard from "../components/reader/VerseCard";
import MushafFlow from "../components/reader/MushafFlow";
import Toast from "../components/reader/Toast";
import { Bismillah, ContinuedLabel, ParahBanner, SurahBanner, SurahDivider } from "../components/reader/ReaderBanners";
import { loadPrefs, parseLocation, savePrefs, surahInfo, writeLocation } from "../components/reader/readerUtils";
import { JUZ_NAMES, juzRange, juzSurahSegments } from "../data/quranMeta";

const API = import.meta.env.VITE_API_URL;
const INITIAL = parseLocation(window.location.search);

function QuranReader() {
  const [surahs, setSurahs] = useState([]);
  const [allAyats, setAllAyats] = useState({});
  const [bismillah, setBismillah] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  // The browse tab follows the opened view (e.g. ?parah=4 opens on Parah)
  const [prefs, setPrefs] = useState(() => ({ ...loadPrefs(), sidebarTab: INITIAL.view.kind }));
  const [view, setView] = useState(INITIAL.view);
  const [target, setTarget] = useState(INITIAL.target); // { s, n } to scroll to and highlight
  const [trCache, setTrCache] = useState({});
  const [trError, setTrError] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const contentRef = useRef(null);
  const inFlight = useRef(new Set());

  const { mode, tr, arSize, trSize, mushafInline, sidebar, sidebarTab } = prefs;
  const setPref = useCallback((key, value) => setPrefs((p) => ({ ...p, [key]: value })), []);

  // 1. Load surah list, all Arabic ayat and the Bismillah once
  useEffect(() => {
    fetch(`${API}/api/all`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setSurahs(data.surahs);
        setAllAyats(data.ayats);
        setBismillah(data.bismillah);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch Quran data:", err);
        setError(true);
        setLoading(false);
      });
  }, [reloadKey]);

  // 2. Remember the reader's choices
  useEffect(() => savePrefs(prefs), [prefs]);

  const surahList = useMemo(() => surahs.map((t) => surahInfo(t, allAyats)), [surahs, allAyats]);
  const infoOf = useCallback((id) => surahList[id - 1], [surahList]);

  // What the current view shows, split per surah
  const segments = useMemo(() => {
    if (loading || error) return [];
    if (view.kind === "parah") return juzSurahSegments(view.id, allAyats);
    return [{ surah: view.id, ayahs: allAyats[view.id] || [] }];
  }, [view, allAyats, loading, error]);

  const neededSurahs = useMemo(() => segments.map((s) => s.surah), [segments]);
  const needTr = mode === "mushaf" || tr !== "none";
  const missingTr = needTr ? neededSurahs.filter((s) => !trCache[s]) : [];

  // 3. Load translations only when needed, once per surah (Parah mode may need several)
  useEffect(() => {
    if (!needTr) return;
    for (const id of neededSurahs) {
      if (trCache[id] || inFlight.current.has(id)) continue;
      inFlight.current.add(id);
      fetch(`${API}/api/sur/${id}/translations`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          setTrCache((c) => ({ ...c, [id]: data.translations || {} }));
          setTrError(false);
        })
        .catch((err) => {
          console.error("Failed to fetch translations:", err);
          setTrError(true);
        })
        .finally(() => inFlight.current.delete(id));
    }
  }, [needTr, neededSurahs, trCache]);

  // 4. Scroll to and briefly highlight a deep-linked or jumped-to ayah
  useEffect(() => {
    if (loading || !target) return undefined;
    const el = document.getElementById(`ayah-${target.s}-${target.n}`);
    el?.scrollIntoView({ block: "center", behavior: target.smooth ? "smooth" : "auto" });
    const t = setTimeout(() => setTarget(null), 3000);
    return () => clearTimeout(t);
  }, [loading, target, mode]);

  const selectView = useCallback((kind, id) => {
    const next = { kind, id };
    setView(next);
    setTarget(null);
    setSwitcherOpen(false);
    setDrawerOpen(false);
    setPrefs((p) => (p.sidebarTab === kind ? p : { ...p, sidebarTab: kind }));
    writeLocation(next);
    window.scrollTo({ top: 0 });
  }, []);

  const closeSwitcher = useCallback(() => setSwitcherOpen(false), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // Ctrl/Cmd+K anywhere, or "/" outside text fields, opens the Surah/Parah switcher
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSwitcherOpen((o) => !o);
        return;
      }
      const t = e.target;
      const typing = t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setSwitcherOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const clearToast = useCallback(() => setToast(null), []);

  const copyAyah = useCallback(
    (s, n) => {
      const text = (allAyats[s] || []).find(([num]) => num === n)?.[1] ?? "";
      const t = trCache[s]?.[n];
      const parts = [text];
      if (t && (tr === "en" || tr === "both")) parts.push(t.en);
      if (t && (tr === "ur" || tr === "both")) parts.push(t.ur);
      const name = infoOf(s)?.en;
      parts.push(`(Quran ${s}:${n}${name ? `, ${name}` : ""})`);
      navigator.clipboard
        .writeText(parts.filter(Boolean).join("\n\n"))
        .then(() => setToast({ id: Date.now(), text: `Ayah ${s}:${n} copied` }))
        .catch(() => setToast({ id: Date.now(), text: "Could not copy. Select the text instead." }));
    },
    [allAyats, trCache, tr, infoOf]
  );

  const jumpOptions = useMemo(
    () =>
      segments.flatMap((seg) =>
        seg.ayahs.map(([n]) => ({ value: `${seg.surah}:${n}`, label: `${seg.surah}:${n}` }))
      ),
    [segments]
  );
  const onJump = useCallback((value) => {
    const [s, n] = value.split(":").map(Number);
    setTarget({ s, n, smooth: true });
  }, []);

  // Previous / next for the pager
  const pager = useMemo(() => {
    if (!surahList.length) return {};
    if (view.kind === "parah") {
      const item = (id) => id >= 1 && id <= 30 && { kind: "parah", id, label: `Parah ${id} · ${JUZ_NAMES[id - 1].en}` };
      return { prev: item(view.id - 1), next: item(view.id + 1) };
    }
    const item = (id) => id >= 1 && id <= 114 && { kind: "surah", id, label: `${id}. ${surahList[id - 1].en}` };
    return { prev: item(view.id - 1), next: item(view.id + 1) };
  }, [view, surahList]);

  const highlight = target ? `${target.s}:${target.n}` : null;
  const startsSurah = (seg) => seg.ayahs[0]?.[0] === allAyats[seg.surah]?.[0]?.[0];

  // Banner / divider / Bismillah above each surah segment
  const renderHeader = (seg) => {
    const info = infoOf(seg.surah);
    if (!info) return null;
    const isStart = startsSurah(seg);
    return (
      <>
        {view.kind === "parah" && isStart && <SurahDivider info={info} />}
        {view.kind === "parah" && !isStart && <ContinuedLabel info={info} />}
        {isStart && seg.surah !== 9 && bismillah && <Bismillah text={bismillah} size={arSize} />}
      </>
    );
  };

  let banner = null;
  let title = "";
  if (!loading && !error) {
    if (view.kind === "surah" && infoOf(view.id)) {
      const info = infoOf(view.id);
      banner = <SurahBanner info={info} />;
      title = `${info.id} · ${info.en}`;
    } else if (view.kind === "parah") {
      const { start, end } = juzRange(view.id, allAyats);
      const name = JUZ_NAMES[view.id - 1];
      banner = (
        <ParahBanner
          id={view.id}
          name={name}
          from={`${start[0]}:${start[1]}`}
          to={`${end[0]}:${end[1]}`}
          surahCount={segments.length}
        />
      );
      title = `Parah ${view.id} · ${name.en}`;
    }
  }

  const trStatus = needTr && tr !== "none" && (
    <p className="mt-2 text-xs text-ink/60">
      {trError && missingTr.length
        ? "Some translations could not be loaded. Try again in a moment."
        : missingTr.length
          ? "Loading translations…"
          : "English: Saheeh International · Urdu: Fateh Muhammad Jalandhry (Tanzil.net)"}
    </p>
  );

  const browsePanel = (instance, extra) => (
    <BrowsePanel
      instance={instance}
      tab={sidebarTab}
      onTab={(t) => setPref("sidebarTab", t)}
      surahList={surahList}
      view={view}
      onSelect={selectView}
      {...extra}
    />
  );

  return (
    <PageShell>
      <div
        className={`mx-auto grid grid-cols-1 gap-6 px-4 py-6 sm:px-6 ${
          sidebar ? "max-w-[1440px] lg:grid-cols-[420px_minmax(0,1fr)]" : "max-w-5xl"
        }`}
      >
        {/* Desktop: sticky panel, never taller than the viewport */}
        {sidebar && (
          <aside className="sticky top-20 hidden max-h-[calc(100vh-6rem)] self-start lg:flex lg:flex-col">
            {loading || error ? (
              <div className="rounded-3xl border border-emerald-deep/10 bg-surface p-4 text-sm text-ink/60 shadow-sm">
                {error ? "Surahs unavailable." : "Loading surahs…"}
              </div>
            ) : (
              browsePanel("desk", {
                compact: true,
                gridCols: "grid-cols-3 sm:grid-cols-5",
                gridHeight: "h-[460px]",
                className: "max-h-[calc(100vh-6rem)]",
              })
            )}
          </aside>
        )}

        {/* Phones and tablets */}
        <ReaderDrawer open={drawerOpen} onClose={closeDrawer}>
          {browsePanel("drawer", { compact: true, gridCols: "grid-cols-3 sm:grid-cols-5", className: "flex-1" })}
        </ReaderDrawer>

        {/* Ctrl+K / "/" / toolbar title pill */}
        <QuickSwitcher open={switcherOpen} onClose={closeSwitcher}>
          {browsePanel("switcher", {
            autoFocus: true,
            gridCols: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
            className: "max-h-[80vh] shadow-2xl",
          })}
        </QuickSwitcher>

        <div className="min-w-0">
          {error ? (
            <div className="flex flex-col items-center rounded-3xl border border-emerald-deep/10 bg-surface p-8 text-center shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-emerald-deep">
                <BookOpen className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-4 font-bold text-emerald-deep">The Quran could not be loaded.</p>
              <p className="mt-1 text-sm text-ink/65">The server may be waking up. Wait a minute and try again.</p>
              <button
                type="button"
                className={`${btnPrimary} mt-5`}
                onClick={() => {
                  setError(false);
                  setLoading(true);
                  setReloadKey((k) => k + 1);
                }}
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Try again
              </button>
            </div>
          ) : loading ? (
            <LoadingState label="Loading the Quran…" />
          ) : (
            <>
              {banner}
              <ReaderToolbar
                contentRef={contentRef}
                title={title}
                prefs={prefs}
                setPref={setPref}
                jumpOptions={jumpOptions}
                onJump={onJump}
                onOpenSwitcher={() => setSwitcherOpen(true)}
                onOpenDrawer={() => setDrawerOpen(true)}
                prev={pager.prev}
                next={pager.next}
                onGo={(p) => selectView(p.kind, p.id)}
              />
              {trStatus}

              <div ref={contentRef} className="mt-6">
                {mode === "verse" ? (
                  <div className="space-y-4">
                    {segments.map((seg) => (
                      <Fragment key={seg.surah}>
                        {renderHeader(seg)}
                        {seg.ayahs.map(([n, text], j) => (
                          <VerseCard
                            key={n}
                            s={seg.surah}
                            n={n}
                            text={text}
                            translation={trCache[seg.surah]?.[n]}
                            tr={tr}
                            arSize={arSize}
                            trSize={trSize}
                            highlighted={highlight === `${seg.surah}:${n}`}
                            tinted={j % 2 === 1}
                            onCopy={copyAyah}
                          />
                        ))}
                      </Fragment>
                    ))}
                  </div>
                ) : (
                  <MushafFlow
                    segments={segments}
                    renderHeader={renderHeader}
                    trCache={trCache}
                    tr={tr}
                    arSize={arSize}
                    trSize={trSize}
                    inline={mushafInline}
                    highlight={highlight}
                    onCopy={copyAyah}
                  />
                )}

                <ReaderPager prev={pager.prev} next={pager.next} onGo={(p) => selectView(p.kind, p.id)} />
              </div>
            </>
          )}
        </div>
      </div>
      <Toast toast={toast} onDone={clearToast} />
    </PageShell>
  );
}

export default QuranReader;
