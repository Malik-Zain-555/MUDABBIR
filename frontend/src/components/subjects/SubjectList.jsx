import { useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";
import CategoryFilter from "./CategoryFilter";
import PageHero from "../ui/PageHero";
import RevealOnScroll from "../ui/RevealOnScroll";
import { cardLink, chip, linkCard } from "../ui/classes";
import { cardHover } from "../ui/motion";

export default function SubjectList({ subjects, categories }) {
  const [categoryId, setCategoryId] = useState(null);

  // With a single category the filter and the tags say nothing, so hide both.
  const showCategories = categories.length >= 2;
  const categoryName = (id) => categories.find((c) => c.categoryId === id)?.categoryName;
  const shown = categoryId == null ? subjects : subjects.filter((s) => s.categoryId === categoryId);

  return (
    <>
      <PageHero compact title={subjectsUi.pageTitle} intro={subjectsUi.pageIntro} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {showCategories && (
          <div className="mb-8">
            <CategoryFilter categories={categories} selectedId={categoryId} onSelect={setCategoryId} />
          </div>
        )}

        {shown.length === 0 ? (
          <p className="text-ink/75">{subjectsUi.emptyList}</p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((s, i) => (
              <RevealOnScroll as="li" key={s.subjectId} index={i}>
                <div className={`${linkCard} ${cardHover}`}>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-rich to-gold-accent transition-transform duration-500 group-hover:scale-x-100" />
                  {showCategories && categoryName(s.categoryId) && (
                    <span className={`${chip} mb-3 self-start`}>{categoryName(s.categoryId)}</span>
                  )}
                  <h2 className="text-lg font-bold text-ink">
                    <a href={`/subjects?subjectId=${s.subjectId}`} data-card-link="" className={cardLink}>
                      {/* The tall line box keeps marks and descenders off the English line. */}
                      <span lang="ar" dir="rtl" className="mb-3 block text-left font-arabic text-4xl !leading-[1.8] font-normal text-emerald-deep">
                        {s.subjectName}
                      </span>
                      <span className="block">{s.subjectNameEng}</span>
                    </a>
                  </h2>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-5 text-[15px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-rich">
                      <BookOpen className="h-4 w-4 text-gold-accent" aria-hidden="true" />
                      {subjectsUi.ayaatCount(s.ayaatCount)}
                    </span>
                    <span aria-hidden="true" className="inline-flex items-center gap-1 font-bold text-emerald-deep">
                      {subjectsUi.openSubject}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
