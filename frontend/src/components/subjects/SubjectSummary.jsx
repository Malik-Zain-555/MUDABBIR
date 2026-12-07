import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";
import ReadMore from "./ReadMore";
import SectionHeading from "./SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { surfaceCard } from "../ui/classes";

const FONT_CLASS = { ar: "font-arabic text-xl", ur: "font-urdu text-lg", en: "text-base leading-7" };

export default function SubjectSummary({ summary }) {
  const languages = summary ? subjectsUi.summaryLanguages.filter((l) => summary[l.key]) : [];
  const [langKey, setLangKey] = useState(languages[0]?.key);
  const current = languages.find((l) => l.key === langKey) ?? languages[0];

  return (
    <RevealOnScroll as="section" aria-labelledby="subject-summary" className={surfaceCard}>
      <SectionHeading id="subject-summary" icon={Sparkles} title={subjectsUi.summaryTitle} badge={subjectsUi.summaryBadge} />

      {!current ? (
        <p className="text-ink/70">{subjectsUi.summaryEmpty}</p>
      ) : (
        <>
          <div role="group" aria-label="Summary language" className="mb-5 inline-flex rounded-full bg-sage-tint p-1">
            {languages.map((l) => {
              const active = l.key === current.key;
              return (
                <button
                  key={l.key}
                  type="button"
                  aria-pressed={active}
                  title={l.name}
                  onClick={() => setLangKey(l.key)}
                  className={`relative isolate rounded-full px-4 py-1 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-emerald-deep ${
                    active ? "text-white" : "text-emerald-deep hover:text-emerald-rich"
                  }`}
                >
                  {active && (
                    <motion.span layoutId="summary-lang" className="absolute inset-0 -z-10 rounded-full bg-emerald-deep" />
                  )}
                  {l.label}
                </button>
              );
            })}
          </div>
          {/* key resets the Read more state when the language changes */}
          <motion.div key={current.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <ReadMore
              text={summary[current.key]}
              lang={current.lang}
              dir={current.dir}
              className={`text-ink/90 ${current.dir === "rtl" ? "text-right" : ""} ${FONT_CLASS[current.lang]}`}
            />
          </motion.div>
        </>
      )}
    </RevealOnScroll>
  );
}
