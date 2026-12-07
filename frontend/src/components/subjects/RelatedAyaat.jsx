import { QURAN_PATH } from "../../data/landingData";
import { subjectsUi } from "../../data/subjectsData";
import SectionHeading from "./SectionHeading";

export default function RelatedAyaat({ ayaat }) {
  return (
    <section aria-labelledby="subject-ayaat" className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <SectionHeading id="subject-ayaat" title={subjectsUi.ayaatTitle} />

      {ayaat.length === 0 ? (
        <p className="text-[#1B2A23]/70">{subjectsUi.ayaatEmpty}</p>
      ) : (
        <>
          <p className="mb-3 text-sm text-[#1B2A23]/70">
            {subjectsUi.ayaatHint} {subjectsUi.ayaatCount(ayaat.length)}.
          </p>
          <ol
            tabIndex={0}
            aria-label={subjectsUi.ayaatTitle}
            className="subjects-ayaat-frame divide-y divide-[#0F3D2E]/10 rounded-xl border border-[#0F3D2E]/15 bg-[#F5F5F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0F3D2E]"
          >
            {ayaat.map((a) => (
              <li key={a.ayatId} className="px-4 py-5 sm:px-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#0F3D2E] px-3 py-0.5 text-xs font-bold text-white">
                    {a.surahNumber}:{a.ayatNumber}
                  </span>
                  <span className="text-xs font-semibold text-[#17513E]">{subjectsUi.relevance(a.relevanceScore)}</span>
                </div>
                <p lang="ar" dir="rtl" className="subjects-arabic text-right text-2xl text-[#1B2A23] sm:text-3xl">
                  {a.arabicText}
                </p>
                {a.translationEng && <p className="mt-3 text-sm leading-6 text-[#1B2A23]/85">{a.translationEng}</p>}
                {a.translation && (
                  <p lang="ur" dir="rtl" className="subjects-urdu mt-2 text-right text-base text-[#1B2A23]/85">
                    {a.translation}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <a
            href={QURAN_PATH}
            className="mt-4 inline-block rounded text-sm font-semibold text-[#17513E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0F3D2E]"
          >
            {subjectsUi.readInReader} →
          </a>
        </>
      )}
    </section>
  );
}
