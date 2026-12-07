import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AlignJustify, BookOpen, Languages, List, RefreshCw, Search } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import IslamicStar from "../components/ui/IslamicStar";
import { LoadingState } from "../components/ui/StatusMessage";
import { fadeUp, heroContainer } from "../components/ui/motion";

const API = import.meta.env.VITE_API_URL;

const ARABIC_SIZES = [26, 32, 40, 48];
const PREFS_KEY = "mudabbir:v1:prefs";
const DEFAULT_PREFS = { mode: "verse", showEng: false, showUrdu: false, size: 1 };

function loadPrefs() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    const prefs = { ...DEFAULT_PREFS, ...saved };
    if (prefs.mode !== "verse" && prefs.mode !== "page") prefs.mode = "verse";
    prefs.size = Math.min(Math.max(Number(prefs.size) || 0, 0), ARABIC_SIZES.length - 1);
    return prefs;
  } catch {
    return DEFAULT_PREFS;
  }
}

const toArabicDigits = (n) => n.toLocaleString("ar-EG", { useGrouping: false });
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Toggle pill. Pills sharing a layoutGroup slide one highlight between them.
function Pill({ active, onClick, disabled, title, layoutGroup, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      title={title}
      className={`relative isolate inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? `border-emerald-deep text-white ${layoutGroup ? "" : "bg-emerald-deep"}`
          : "border-emerald-deep/15 bg-surface text-emerald-deep hover:bg-sage-tint"
      }`}
    >
      {active && layoutGroup && (
        <motion.span
          layoutId={layoutGroup}
          className="absolute inset-0 -z-10 rounded-full bg-emerald-deep"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      {children}
    </button>
  );
}

function AyahMark({ n }) {
  return (
    <span className="mx-1 inline-block select-none text-gold-accent" style={{ fontSize: "0.7em" }}>
      ﴿{toArabicDigits(n)}﴾
    </span>
  );
}

function QuranReader() {

  const [surahs, setSurahs] = useState([]);
  const [allAyats, setAllAyats] = useState({});
  const [bismillah, setBismillah] = useState("");
  const [selectedSurahId, setSelectedSurahId] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState("");
  const [prefs, setPrefs] = useState(loadPrefs);
  const [trCache, setTrCache] = useState({});
  const [trError, setTrError] = useState(false);

  const { mode, showEng, showUrdu, size } = prefs;
  const setPref = (key, value) => setPrefs((p) => ({ ...p, [key]: value }));
  const needTranslations = mode === "verse" && (showEng || showUrdu);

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
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      /* storage may be unavailable; the app still works */
    }
  }, [prefs]);

  // 3. Load translations only when they are switched on, once per surah
  useEffect(() => {
    if (!needTranslations || trCache[selectedSurahId]) return;
    const id = selectedSurahId;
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
      });
  }, [needTranslations, selectedSurahId, trCache]);

  // 4. Start each surah at the top
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [selectedSurahId]);

  const currentSurah = surahs.find(([id]) => id === selectedSurahId);
  const ayat = allAyats[selectedSurahId] || [];
  const translations = trCache[selectedSurahId];
  const showBismillah = selectedSurahId !== 9 && Boolean(bismillah);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return surahs;
    const p = plain(q);
    return surahs.filter(
      ([id, ar, en]) => String(id) === p || plain(en).includes(p) || ar.includes(q)
    );
  }, [surahs, query]);

  const bismillahLine = showBismillah && (
    <p
      dir="rtl"
      lang="ar"
      className="mb-6 text-center font-arabic text-emerald-rich"
      style={{ fontSize: ARABIC_SIZES[size], lineHeight: 2 }}
    >
      {bismillah}
    </p>
  );

  return (
    <PageShell>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[300px_1fr]">
        {/* Surah picker: dropdown on phones, searchable list from md up */}
        <div className="md:hidden">
          <label className="mb-1 block text-sm font-semibold text-emerald-deep" htmlFor="surah-select">
            Surah
          </label>
          <select
            id="surah-select"
            value={selectedSurahId}
            onChange={(e) => setSelectedSurahId(Number(e.target.value))}
            className="w-full rounded-xl border border-emerald-deep/15 bg-surface px-3 py-2.5 shadow-sm focus-visible:outline-2 focus-visible:outline-emerald-deep"
          >
            {surahs.map(([id, , en]) => (
              <option key={id} value={id}>
                {id}. {en}
              </option>
            ))}
          </select>
        </div>

        <aside className="hidden md:block">
          <div className="scroll-thin sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border border-emerald-deep/10 bg-surface p-3 shadow-sm">
            <div className="relative mb-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search surah name or number"
                aria-label="Search surah"
                className="w-full rounded-xl border border-emerald-deep/15 bg-alabaster py-2 pl-9 pr-3 text-sm transition focus-visible:border-emerald-deep focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent/50"
              />
            </div>
            {loading && <p className="p-2 text-sm text-ink/60">Loading surahs…</p>}
            {!loading && filtered.length === 0 && <p className="p-2 text-sm text-ink/60">No surah found.</p>}
            <nav aria-label="Surahs" className="space-y-0.5">
              {filtered.map(([id, ar, en]) => {
                const active = id === selectedSurahId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedSurahId(id)}
                    aria-current={active ? "true" : undefined}
                    className={`group relative isolate flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep ${
                      active ? "font-semibold text-white" : "text-ink hover:bg-sage-tint"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="surah-active"
                        className="absolute inset-0 -z-10 rounded-xl bg-emerald-deep shadow-md shadow-emerald-deep/20"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          active ? "bg-white/15 text-gold-accent" : "bg-sage-tint text-emerald-deep group-hover:bg-surface"
                        }`}
                      >
                        {id}
                      </span>
                      {en}
                    </span>
                    <span lang="ar" className="font-arabic text-lg">
                      {ar}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Reading area */}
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
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-deep px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-deep/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-rich focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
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
              {/* Surah header (re-animates on surah change) */}
              {currentSurah && (
                <motion.section
                  key={selectedSurahId}
                  variants={heroContainer}
                  initial="hidden"
                  animate="show"
                  className="bg-islamic-pattern relative overflow-hidden rounded-3xl px-6 py-10 text-center text-white shadow-xl shadow-emerald-deep/20"
                >
                  <IslamicStar
                    className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-gold-accent/15"
                    strokeWidth={0.4}
                  />
                  <IslamicStar
                    className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 text-gold-accent/10"
                    strokeWidth={0.4}
                  />
                  <motion.p
                    variants={fadeUp}
                    className="relative inline-flex items-center gap-2 rounded-full border border-gold-accent/40 bg-gold-accent/10 px-3 py-0.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-accent"
                  >
                    Surah {currentSurah[0]}
                  </motion.p>
                  <motion.h2 variants={fadeUp} lang="ar" className="relative mt-2 font-arabic" style={{ fontSize: 48, lineHeight: 1.6 }}>
                    {currentSurah[1]}
                  </motion.h2>
                  <motion.p variants={fadeUp} className="relative text-lg font-semibold text-white/85">
                    {currentSurah[2]}
                  </motion.p>
                </motion.section>
              )}

              {/* Reading controls */}
              <section
                aria-label="Reading options"
                className="sticky top-16 z-20 mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-emerald-deep/10 bg-white/85 p-3 shadow-sm backdrop-blur-md sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <Pill layoutGroup="reader-mode" active={mode === "verse"} onClick={() => setPref("mode", "verse")}>
                    <List className="h-4 w-4" aria-hidden="true" />
                    Verse by verse
                  </Pill>
                  <Pill layoutGroup="reader-mode" active={mode === "page"} onClick={() => setPref("mode", "page")}>
                    <AlignJustify className="h-4 w-4" aria-hidden="true" />
                    Page style
                  </Pill>
                </div>
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4 text-ink/50" aria-hidden="true" />
                  <Pill
                    active={showEng}
                    disabled={mode === "page"}
                    title={mode === "page" ? "Translations show in verse-by-verse mode" : undefined}
                    onClick={() => setPref("showEng", !showEng)}
                  >
                    English
                  </Pill>
                  <Pill
                    active={showUrdu}
                    disabled={mode === "page"}
                    title={mode === "page" ? "Translations show in verse-by-verse mode" : undefined}
                    onClick={() => setPref("showUrdu", !showUrdu)}
                  >
                    Urdu
                  </Pill>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-sm text-ink/60">Text size</span>
                  <Pill disabled={size === 0} onClick={() => setPref("size", size - 1)} title="Smaller text">
                    A−
                  </Pill>
                  <Pill
                    disabled={size === ARABIC_SIZES.length - 1}
                    onClick={() => setPref("size", size + 1)}
                    title="Larger text"
                  >
                    A+
                  </Pill>
                </div>
              </section>

              {needTranslations && (
                <p className="mt-2 text-xs text-ink/60">
                  {trError
                    ? "Translations could not be loaded. Try again in a moment."
                    : !translations
                      ? "Loading translations…"
                      : "English: Saheeh International · Urdu: Fateh Muhammad Jalandhry (Tanzil.net)"}
                </p>
              )}

              <div className="mt-6">
                {mode === "verse" ? (
                  <>
                    {bismillahLine}
                    <div className="space-y-4">
                      {ayat.map(([number, text]) => (
                        <article
                          key={number}
                          className="group rounded-3xl border border-emerald-deep/10 bg-surface p-5 shadow-sm transition-all duration-300 hover:border-gold-accent/40 hover:shadow-lg sm:p-6"
                        >
                          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-0.5 text-xs font-bold text-emerald-deep transition-colors group-hover:bg-emerald-deep group-hover:text-gold-accent">
                            {selectedSurahId}:{number}
                          </span>
                          <p
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-ink"
                            style={{ fontSize: ARABIC_SIZES[size], lineHeight: 2.2 }}
                          >
                            {text}
                          </p>
                          {showEng && translations?.[number] && (
                            <p
                              dir="ltr"
                              lang="en"
                              className="mt-3 border-t border-emerald-deep/10 pt-3 text-base leading-relaxed text-ink/80"
                            >
                              {translations[number].en}
                            </p>
                          )}
                          {showUrdu && translations?.[number] && (
                            <p
                              dir="rtl"
                              lang="ur"
                              className="mt-3 border-t border-emerald-deep/10 pt-3 font-urdu text-ink/80"
                              style={{ fontSize: 20, lineHeight: 2.4 }}
                            >
                              {translations[number].ur}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="rounded-3xl border border-gold-accent/30 bg-surface px-5 py-8 shadow-sm ring-1 ring-inset ring-gold-accent/10 sm:px-10">
                    {bismillahLine}
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-ink"
                      style={{ fontSize: ARABIC_SIZES[size], lineHeight: 2.5, textAlign: "justify" }}
                    >
                      {ayat.map(([number, text]) => (
                        <span key={number}>
                          {text}
                          <AyahMark n={number} />{" "}
                        </span>
                      ))}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </PageShell>
  );
}

export default QuranReader;
