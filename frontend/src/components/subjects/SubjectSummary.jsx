import { useState } from "react";
import { subjectsUi } from "../../data/subjectsData";
import ReadMore from "./ReadMore";
import SectionHeading from "./SectionHeading";

const FONT_CLASS = { ar: "subjects-arabic text-xl", ur: "subjects-urdu text-lg", en: "text-base leading-7" };

export default function SubjectSummary({ summary }) {
  const languages = summary ? subjectsUi.summaryLanguages.filter((l) => summary[l.key]) : [];
  const [langKey, setLangKey] = useState(languages[0]?.key);
  const current = languages.find((l) => l.key === langKey) ?? languages[0];

  return (
    <section aria-labelledby="subject-summary" className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <SectionHeading id="subject-summary" title={subjectsUi.summaryTitle} badge={subjectsUi.summaryBadge} />

      {!current ? (
        <p className="text-[#1B2A23]/70">{subjectsUi.summaryEmpty}</p>
      ) : (
        <>
          <div role="group" aria-label="Summary language" className="mb-4 inline-flex rounded-full bg-[#E3EFE8] p-1">
            {languages.map((l) => (
              <button
                key={l.key}
                type="button"
                aria-pressed={l.key === current.key}
                title={l.name}
                onClick={() => setLangKey(l.key)}
                className={`rounded-full px-4 py-1 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0F3D2E] ${
                  l.key === current.key ? "bg-[#0F3D2E] text-white" : "text-[#0F3D2E] hover:bg-white/70"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          {/* key resets the Read more state when the language changes */}
          <ReadMore
            key={current.key}
            text={summary[current.key]}
            lang={current.lang}
            dir={current.dir}
            className={`text-[#1B2A23]/90 ${current.dir === "rtl" ? "text-right" : ""} ${FONT_CLASS[current.lang]}`}
          />
        </>
      )}
    </section>
  );
}
