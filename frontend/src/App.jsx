import { useEffect, useMemo, useState } from "react";
import LandingPage from "./pages/LandingPage";


const API = import.meta.env.VITE_API_URL;

const FONT_BODY = "'Open Sans', sans-serif";
const FONT_HEAD = "'Lora', serif";
const FONT_ARABIC = "'Amiri Quran', 'Amiri', serif";
const FONT_URDU = "'Noto Nastaliq Urdu', serif";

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

function Pill({ active, onClick, disabled, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      title={title}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6420] disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? "border-[#0f3d2e] bg-[#0f3d2e] text-white"
          : "border-[#c9d3cc] bg-white text-[#0f3d2e] hover:bg-[#e8f3ec]"
      }`}
    >
      {children}
    </button>
  );
}

function AyahMark({ n }) {
  return (
    <span
      className="mx-1 inline-block select-none text-[#8a6420]"
      style={{ fontSize: "0.7em" }}
    >
      ﴿{toArabicDigits(n)}﴾
    </span>
  );
}

function App() {

  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/") {
    return <LandingPage />;
  }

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
      className="mb-6 text-center text-[#8a6420]"
      style={{ fontFamily: FONT_ARABIC, fontSize: ARABIC_SIZES[size], lineHeight: 2 }}
    >
      {bismillah}
    </p>
  );

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#16201b]" style={{ fontFamily: FONT_BODY }}>
      {/* Top bar */}
      <header className="sticky top-0 z-20 bg-[#0f3d2e] text-white shadow">
        <div className="mx-auto flex justify-between max-w-7xl items-center gap-4 px-4 py-3">
          <div className="navLeft flex gap-5">
          <h1 className="text-2xl font-bold" style={{ fontFamily: FONT_HEAD }}>
            Mudabbir
          </h1>
          <span className="hidden text-sm text-[#cfe3d7] sm:inline">
            Subject Specific Study of Quran al-Hakeem
          </span>
          </div>
          <div className="navRight flex gap-5">
          <span className="ml-auto cursor-pointer hover:bg-[#0f3d2e] hover:text-[#e3b866] hover:border-[#e3b866] hover:border-2 text-l rounded-full bg-[#e3b866] px-3 py-0.5 font-bold text-[#0f3d2e]">
            Login
          </span>
          <span className="ml-auto cursor-pointer hover:bg-[#0f3d2e] hover:text-[#e3b866] hover:border-[#e3b866] hover:border-2 text-l rounded-full bg-[#e3b866] px-3 py-0.5 font-bold text-[#0f3d2e]">
            Signup
          </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[280px_1fr]">
        {/* Surah picker: dropdown on phones, searchable list from md up */}
        <div className="md:hidden">
          <label className="mb-1 block text-sm font-semibold text-[#0f3d2e]" htmlFor="surah-select">
            Surah
          </label>
          <select
            id="surah-select"
            value={selectedSurahId}
            onChange={(e) => setSelectedSurahId(Number(e.target.value))}
            className="w-full rounded-lg border border-[#c9d3cc] bg-white px-3 py-2"
          >
            {surahs.map(([id, , en]) => (
              <option key={id} value={id}>
                {id}. {en}
              </option>
            ))}
          </select>
        </div>

        <aside className="hidden md:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-[#e3e1da] bg-white p-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search surah name or number"
              aria-label="Search surah"
              className="mb-2 w-full rounded-lg border border-[#c9d3cc] px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6420]"
            />
            {loading && <p className="p-2 text-sm text-[#5a665f]">Loading surahs…</p>}
            {!loading && filtered.length === 0 && (
              <p className="p-2 text-sm text-[#5a665f]">No surah found.</p>
            )}
            <nav aria-label="Surahs" className="space-y-0.5">
              {filtered.map(([id, ar, en]) => {
                const active = id === selectedSurahId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedSurahId(id)}
                    aria-current={active ? "true" : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6420] ${
                      active
                        ? "bg-[#0f3d2e] font-semibold text-white"
                        : "text-[#16201b] hover:bg-[#e8f3ec]"
                    }`}
                  >
                    <span>
                      {id}. {en}
                    </span>
                    <span lang="ar" style={{ fontFamily: FONT_ARABIC, fontSize: 18 }}>
                      {ar}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Reading area */}
        <main className="min-w-0">
          {error ? (
            <div className="rounded-xl border border-[#e3e1da] bg-white p-6 text-center">
              <p className="font-semibold text-[#0f3d2e]">The Quran could not be loaded.</p>
              <p className="mt-1 text-sm text-[#5a665f]">
                The server may be waking up. Wait a minute and try again.
              </p>
              <button
                type="button"
                className="mt-4 rounded-full bg-[#0f3d2e] px-5 py-2 text-sm font-semibold text-white"
                onClick={() => {
                  setError(false);
                  setLoading(true);
                  setReloadKey((k) => k + 1);
                }}
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <p className="p-6 text-[#5a665f]">Loading the Quran…</p>
          ) : (
            <>
              {/* Surah header */}
              {currentSurah && (
                <section className="rounded-2xl bg-[#0f3d2e] px-6 py-8 text-center text-white">
                  <p className="text-sm text-[#cfe3d7]">Surah {currentSurah[0]}</p>
                  <h2
                    lang="ar"
                    className="mt-1"
                    style={{ fontFamily: FONT_ARABIC, fontSize: 44, lineHeight: 1.5 }}
                  >
                    {currentSurah[1]}
                  </h2>
                  <p className="text-lg" style={{ fontFamily: FONT_HEAD }}>
                    {currentSurah[2]}
                  </p>
                </section>
              )}

              {/* Reading controls */}
              <section
                aria-label="Reading options"
                className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-[#e3e1da] bg-white p-4"
              >
                <div className="flex items-center gap-2">
                  <Pill active={mode === "verse"} onClick={() => setPref("mode", "verse")}>
                    Verse by verse
                  </Pill>
                  <Pill active={mode === "page"} onClick={() => setPref("mode", "page")}>
                    Page style
                  </Pill>
                </div>
                <div className="flex items-center gap-2">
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
                  <span className="text-sm text-[#5a665f]">Text size</span>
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
                <p className="mt-2 text-xs text-[#5a665f]">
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
                          className="rounded-xl border border-[#e3e1da] bg-white p-5 shadow-sm"
                        >
                          <span className="mb-3 inline-block rounded-full bg-[#e8f3ec] px-3 py-0.5 text-xs font-semibold text-[#0f3d2e]">
                            {selectedSurahId}:{number}
                          </span>
                          <p
                            dir="rtl"
                            lang="ar"
                            style={{
                              fontFamily: FONT_ARABIC,
                              fontSize: ARABIC_SIZES[size],
                              lineHeight: 2.2,
                            }}
                          >
                            {text}
                          </p>
                          {showEng && translations?.[number] && (
                            <p
                              dir="ltr"
                              lang="en"
                              className="mt-3 border-t border-[#eeece6] pt-3 text-base leading-relaxed text-[#2f3b34]"
                            >
                              {translations[number].en}
                            </p>
                          )}
                          {showUrdu && translations?.[number] && (
                            <p
                              dir="rtl"
                              lang="ur"
                              className="mt-3 border-t border-[#eeece6] pt-3 text-[#2f3b34]"
                              style={{ fontFamily: FONT_URDU, fontSize: 20, lineHeight: 2.4 }}
                            >
                              {translations[number].ur}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="rounded-2xl border border-[#e3d9c0] bg-[#fffdf7] px-5 py-8 shadow-sm sm:px-10">
                    {bismillahLine}
                    <p
                      dir="rtl"
                      lang="ar"
                      style={{
                        fontFamily: FONT_ARABIC,
                        fontSize: ARABIC_SIZES[size],
                        lineHeight: 2.5,
                        textAlign: "justify",
                      }}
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
        </main>
      </div>
    </div>
  );
}

export default App;
