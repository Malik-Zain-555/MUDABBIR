// Plain helpers for the Quran reader (no React here, so component files
// only export components).
import { juzOf, rukuCount } from "../../data/quranMeta";

export const ARABIC_SIZES = [24, 28, 32, 40, 48];
export const TR_SIZES = [14, 16, 18, 20, 22];
// Nastaliq needs a little more room than Latin text at the same step.
export const URDU_BOOST = 4;

export const PREFS_KEY = "mudabbir:v1:prefs";
const MODES = ["verse", "mushaf"];
const TR_MODES = ["none", "en", "ur", "both"];
const TABS = ["surah", "parah"];
const DEFAULT_PREFS = {
  mode: "verse",
  tr: "none",
  arSize: 2,
  trSize: 1,
  mushafInline: false,
  sidebar: true,
  sidebarTab: "surah",
};

const clampIndex = (v, list, fallback) => {
  const n = Number(v);
  return Number.isInteger(n) ? Math.min(Math.max(n, 0), list.length - 1) : fallback;
};

// Read saved prefs and migrate the old shape
// ({ mode: "verse"|"page", showEng, showUrdu, size }).
export function loadPrefs() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") || {};
  } catch {
    saved = {};
  }
  const p = { ...DEFAULT_PREFS };
  p.mode = saved.mode === "page" ? "mushaf" : MODES.includes(saved.mode) ? saved.mode : p.mode;
  if (TR_MODES.includes(saved.tr)) p.tr = saved.tr;
  else if (saved.showEng || saved.showUrdu) {
    p.tr = saved.showEng && saved.showUrdu ? "both" : saved.showEng ? "en" : "ur";
  }
  // Old `size` had 4 steps (26/32/40/48); map it onto the new 5-step scale.
  if ("arSize" in saved) p.arSize = clampIndex(saved.arSize, ARABIC_SIZES, p.arSize);
  else if ("size" in saved) p.arSize = clampIndex(Number(saved.size) + 1, ARABIC_SIZES, p.arSize);
  p.trSize = clampIndex(saved.trSize ?? p.trSize, TR_SIZES, p.trSize);
  p.mushafInline = Boolean(saved.mushafInline);
  p.sidebar = saved.sidebar !== false;
  if (TABS.includes(saved.sidebarTab)) p.sidebarTab = saved.sidebarTab;
  return p;
}

export function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* storage may be unavailable; the app still works */
  }
}

const toInt = (v) => {
  const n = Number(v);
  return Number.isInteger(n) ? n : NaN;
};

// ?surah=2&ayah=255 or ?parah=30 -> { view, target }
export function parseLocation(search) {
  const q = new URLSearchParams(search);
  const parah = toInt(q.get("parah"));
  if (parah >= 1 && parah <= 30) return { view: { kind: "parah", id: parah }, target: null };
  const surah = toInt(q.get("surah"));
  if (surah >= 1 && surah <= 114) {
    const ayah = toInt(q.get("ayah"));
    return { view: { kind: "surah", id: surah }, target: ayah >= 1 ? { s: surah, n: ayah } : null };
  }
  return { view: { kind: "surah", id: 1 }, target: null };
}

export function writeLocation(view) {
  const url = `${window.location.pathname}?${view.kind}=${view.id}`;
  window.history.replaceState(null, "", url);
}

export const toArabicDigits = (n) => n.toLocaleString("ar-EG", { useGrouping: false });

// Latin: drop accents. Arabic: drop harakat/tatweel and fold alef forms.
export const plain = (s) =>
  String(s)
    .normalize("NFD")
    .replace(/[̀-ًͯ-ٰٟۖ-ۭـ]/g, "")
    .replace(/[ٱآأإ]/g, "ا")
    .toLowerCase()
    .trim();

const PERIODS = { MAKKI: "Makki", MADANI: "Madani" };

// Surah tuple from /api/all: [number, arabicName, englishName,
// revelationPeriod?, totalAyaat?, totalRukuhaat?]. The last three are
// optional so an older backend that only sends 3 columns still works.
export function surahInfo(tuple, ayatBySurah) {
  const [id, ar, en, period, totalAyaat, totalRukus] = tuple;
  const listed = (ayatBySurah[id] || []).length;
  // Surah 1's first ayah (the bismillah) is served separately.
  const ayaat = totalAyaat ?? (id === 1 ? listed + 1 : listed);
  const rukus = totalRukus ?? rukuCount(id);
  const lastAyah = (ayatBySurah[id] || []).at(-1)?.[0] ?? 1;
  const juzFrom = juzOf(id, 1);
  const juzTo = juzOf(id, lastAyah);
  return { id, ar, en, period: PERIODS[period] ?? null, ayaat, rukus, juzFrom, juzTo };
}

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Quran data is static JSON in public/quran/ (made by
// backend/export_quran_static.py), served by the frontend host, so the reader
// never waits for the backend. Responses are also kept in Cache Storage, so
// repeat visits read from disk. Bump QURAN_CACHE if the files ever change.
const QURAN_CACHE = "mudabbir-quran-v1";

export async function fetchQuranJson(path) {
  const url = `/quran/${path}`;
  const cache = "caches" in window ? await caches.open(QURAN_CACHE).catch(() => null) : null;
  const hit = await cache?.match(url);
  if (hit) return hit.json();

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  cache?.put(url, res.clone()).catch(() => {});
  return res.json();
}
