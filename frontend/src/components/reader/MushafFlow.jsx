import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, X } from "lucide-react";
import { juzOf, rukuOf } from "../../data/quranMeta";
import { ARABIC_SIZES, TR_SIZES, URDU_BOOST, toArabicDigits } from "./readerUtils";

function AyahMark({ n }) {
  return (
    <span className="mx-1 inline-block select-none text-gold-accent" style={{ fontSize: "0.7em" }} aria-hidden="true">
      ﴿{toArabicDigits(n)}﴾
    </span>
  );
}

function Translations({ t, tr, trSize, compact }) {
  if (!t) return <p className="text-sm text-ink/55">Loading translation…</p>;
  // Popover falls back to English when translations are switched off.
  const mode = tr === "none" ? "en" : tr;
  return (
    <>
      {(mode === "en" || mode === "both") && t.en && (
        <p dir="ltr" lang="en" className="leading-relaxed text-ink/80" style={{ fontSize: TR_SIZES[trSize] - (compact ? 1 : 0) }}>
          {t.en}
        </p>
      )}
      {(mode === "ur" || mode === "both") && t.ur && (
        <p
          dir="rtl"
          lang="ur"
          className="font-urdu text-ink/80"
          style={{ fontSize: TR_SIZES[trSize] + URDU_BOOST - (compact ? 1 : 0), lineHeight: 2.3 }}
        >
          {t.ur}
        </p>
      )}
    </>
  );
}

const POP_W = 340;

// Continuous Mushaf-style reading. Tap an ayah for its translation;
// `inline` lists translations under each surah's text instead.
export default function MushafFlow({ segments, renderHeader, trCache, tr, arSize, trSize, inline, highlight, onCopy }) {
  const rootRef = useRef(null);
  const popRef = useRef(null);
  const [pop, setPop] = useState(null); // { s, n, top, left, width }

  useEffect(() => {
    if (!pop) return undefined;
    const onKey = (e) => e.key === "Escape" && setPop(null);
    const onDown = (e) => {
      if (popRef.current?.contains(e.target) || e.target.closest?.("[data-ayah]")) return;
      setPop(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [pop]);

  const open = (e, s, n) => {
    const root = rootRef.current.getBoundingClientRect();
    const rects = e.currentTarget.getClientRects();
    const r = rects[rects.length - 1] || e.currentTarget.getBoundingClientRect();
    const width = Math.min(POP_W, root.width - 16);
    const left = Math.min(Math.max(r.left + r.width / 2 - root.left - width / 2, 8), root.width - width - 8);
    setPop((p) => (p && p.s === s && p.n === n ? null : { s, n, top: r.bottom - root.top + 8, left, width }));
  };

  const onKeyOpen = (e, s, n) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open(e, s, n);
    }
  };

  return (
    <div ref={rootRef} className="relative space-y-6">
      {segments.map((seg) => (
        <Fragment key={seg.surah}>
          {renderHeader(seg)}
          <div className="rounded-3xl border border-gold-accent/30 bg-surface px-5 py-8 shadow-sm ring-1 ring-inset ring-gold-accent/10 sm:px-10">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-ink"
              style={{ fontSize: ARABIC_SIZES[arSize], lineHeight: 2.5, textAlign: "justify" }}
            >
              {seg.ayahs.map(([n, text]) => {
                const active = (pop && pop.s === seg.surah && pop.n === n) || highlight === `${seg.surah}:${n}`;
                return (
                  <Fragment key={n}>
                    <span
                      id={`ayah-${seg.surah}-${n}`}
                      data-ayah
                      role="button"
                      tabIndex={0}
                      aria-label={`Ayah ${seg.surah}:${n}, show translation`}
                      onClick={(e) => open(e, seg.surah, n)}
                      onKeyDown={(e) => onKeyOpen(e, seg.surah, n)}
                      className={`scroll-mt-40 cursor-pointer rounded-lg transition-colors duration-300 hover:bg-sage-tint focus-visible:outline-2 focus-visible:outline-gold-accent ${
                        active ? "bg-gold-accent/20" : ""
                      }`}
                    >
                      {text}
                      <AyahMark n={n} />
                    </span>{" "}
                  </Fragment>
                );
              })}
            </p>
            {inline && tr !== "none" && (
              <ol className="mt-6 space-y-3 border-t border-gold-accent/30 pt-5">
                {seg.ayahs.map(([n]) => (
                  <li key={n} className="flex gap-3">
                    <span className="mt-0.5 h-fit shrink-0 rounded-full bg-sage-tint px-2 py-0.5 text-xs font-bold text-emerald-deep">
                      {seg.surah}:{n}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <Translations t={trCache[seg.surah]?.[n]} tr={tr} trSize={trSize} compact />
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </Fragment>
      ))}

      <AnimatePresence>
        {pop && (
          <motion.div
            ref={popRef}
            key={`${pop.s}:${pop.n}`}
            role="dialog"
            aria-label={`Translation of ayah ${pop.s}:${pop.n}`}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute z-30 space-y-2 rounded-2xl border border-gold-accent/40 bg-surface p-4 shadow-2xl shadow-emerald-deep/15"
            style={{ top: pop.top, left: pop.left, width: pop.width }}
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-deep px-3 py-0.5 text-xs font-bold text-gold-accent">
                {pop.s}:{pop.n}
              </span>
              <span className="text-xs text-ink/45">
                Parah {juzOf(pop.s, pop.n)} · Ruku {rukuOf(pop.s, pop.n)}
              </span>
              <button
                type="button"
                onClick={() => onCopy(pop.s, pop.n)}
                aria-label="Copy ayah"
                title="Copy ayah"
                className="ml-auto rounded-full p-1.5 text-ink/50 transition hover:bg-sage-tint hover:text-emerald-deep focus-visible:outline-2 focus-visible:outline-emerald-deep"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPop(null)}
                aria-label="Close"
                className="rounded-full p-1.5 text-ink/50 transition hover:bg-sage-tint hover:text-emerald-deep focus-visible:outline-2 focus-visible:outline-emerald-deep"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="scroll-thin max-h-64 space-y-2 overflow-y-auto">
              <Translations t={trCache[pop.s]?.[pop.n]} tr={tr} trSize={trSize} compact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
