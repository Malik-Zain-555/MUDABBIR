import { memo } from "react";
import { Copy } from "lucide-react";
import { juzOf, rukuOf } from "../../data/quranMeta";
import { ARABIC_SIZES, TR_SIZES, URDU_BOOST } from "./readerUtils";

// One ayah in Verse-by-Verse (study) mode.
function VerseCard({ s, n, text, translation, tr, arSize, trSize, highlighted, tinted, onCopy }) {
  const showEn = (tr === "en" || tr === "both") && translation?.en;
  const showUr = (tr === "ur" || tr === "both") && translation?.ur;
  return (
    <article
      id={`ayah-${s}-${n}`}
      className={`group scroll-mt-40 rounded-3xl border p-5 shadow-sm transition-all duration-500 hover:border-gold-accent/40 hover:shadow-lg sm:p-6 ${
        highlighted
          ? "border-gold-accent bg-sage-tint ring-2 ring-gold-accent/60"
          : `border-emerald-deep/10 ${tinted ? "bg-alabaster" : "bg-surface"}`
      }`}
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-emerald-deep px-3 py-0.5 text-xs font-bold text-gold-accent">
          {s}:{n}
        </span>
        <span className="text-xs font-medium text-ink/45">
          Parah {juzOf(s, n)} · Ruku {rukuOf(s, n)}
        </span>
        <button
          type="button"
          onClick={() => onCopy(s, n)}
          aria-label={`Copy ayah ${s}:${n}`}
          title="Copy ayah"
          className="ml-auto rounded-full p-2 text-ink/40 transition hover:bg-sage-tint hover:text-emerald-deep focus-visible:text-emerald-deep focus-visible:outline-2 focus-visible:outline-emerald-deep"
        >
          <Copy className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <p dir="rtl" lang="ar" className="font-arabic text-ink" style={{ fontSize: ARABIC_SIZES[arSize], lineHeight: 2 }}>
        {text}
      </p>
      {showEn && (
        <p
          dir="ltr"
          lang="en"
          className="mt-3 border-t border-emerald-deep/10 pt-3 leading-relaxed text-ink/80"
          style={{ fontSize: TR_SIZES[trSize] }}
        >
          {translation.en}
        </p>
      )}
      {showUr && (
        <p
          dir="rtl"
          lang="ur"
          className="mt-3 border-t border-emerald-deep/10 pt-3 font-urdu text-ink/80"
          style={{ fontSize: TR_SIZES[trSize] + URDU_BOOST, lineHeight: 2.4 }}
        >
          {translation.ur}
        </p>
      )}
    </article>
  );
}

export default memo(VerseCard);
