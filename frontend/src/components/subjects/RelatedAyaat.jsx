import { ArrowRight, BookOpen } from "lucide-react";
import { QURAN_PATH } from "../../data/landingData";
import { subjectsUi } from "../../data/subjectsData";
import SectionHeading from "./SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { surfaceCard } from "../ui/classes";

// Deep link into the Quran reader at one ayah.
const readerLink = (a) => `${QURAN_PATH}?surah=${a.surahNumber}&ayah=${a.ayatNumber}`;

export default function RelatedAyaat({ ayaat }) {
  return (
    <RevealOnScroll as="section" aria-labelledby="subject-ayaat" className={surfaceCard}>
      <SectionHeading id="subject-ayaat" icon={BookOpen} title={subjectsUi.ayaatTitle} />

      {ayaat.length === 0 ? (
        <p className="text-ink/70">{subjectsUi.ayaatEmpty}</p>
      ) : (
        <>
          <p className="mb-3 text-sm text-ink/70">
            {subjectsUi.ayaatHint} {subjectsUi.ayaatCount(ayaat.length)}.
          </p>
          <ol
            tabIndex={0}
            aria-label={subjectsUi.ayaatTitle}
            className="scroll-thin max-h-[26rem] divide-y divide-emerald-deep/10 overflow-y-auto rounded-2xl border border-emerald-deep/10 bg-alabaster focus-visible:outline-2 focus-visible:outline-emerald-deep sm:max-h-[32rem]"
          >
            {ayaat.map((a) => (
              <li key={a.ayatId} className="px-4 py-5 transition-colors hover:bg-surface sm:px-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <a
                    href={readerLink(a)}
                    title={subjectsUi.readInReader}
                    className="rounded-full bg-emerald-deep px-3 py-0.5 text-xs font-bold text-gold-accent transition hover:bg-emerald-rich focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
                  >
                    {a.surahNumber}:{a.ayatNumber}
                  </a>
                  <span className="text-xs font-semibold text-emerald-rich">{subjectsUi.relevance(a.relevanceScore)}</span>
                </div>
                <p lang="ar" dir="rtl" className="text-right font-arabic text-2xl text-ink sm:text-3xl">
                  {a.arabicText}
                </p>
                {a.translationEng && <p className="mt-3 text-sm leading-6 text-ink/80">{a.translationEng}</p>}
                {a.translation && (
                  <p lang="ur" dir="rtl" className="mt-2 text-right font-urdu text-base text-ink/80">
                    {a.translation}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <a
            href={readerLink(ayaat[0])}
            className="group mt-4 inline-flex items-center gap-1 rounded-full text-sm font-bold text-emerald-rich hover:text-emerald-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
          >
            {subjectsUi.readInReader}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </>
      )}
    </RevealOnScroll>
  );
}
