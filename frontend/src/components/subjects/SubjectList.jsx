import { useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { subjectsUi } from "../../data/subjectsData";
import CategoryFilter from "./CategoryFilter";
import PageHero from "../ui/PageHero";
import RevealOnScroll from "../ui/RevealOnScroll";
import { cardHover } from "../ui/motion";

export default function SubjectList({ subjects, categories }) {
  const [categoryId, setCategoryId] = useState(null);

  const categoryName = (id) => categories.find((c) => c.categoryId === id)?.categoryName ?? "";
  const shown = categoryId == null ? subjects : subjects.filter((s) => s.categoryId === categoryId);

  return (
    <>
      <PageHero eyebrow="Quranic Subjects" title={subjectsUi.pageTitle} intro={subjectsUi.pageIntro} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <CategoryFilter categories={categories} selectedId={categoryId} onSelect={setCategoryId} />

        {shown.length === 0 ? (
          <p className="mt-10 text-ink/70">{subjectsUi.emptyList}</p>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((s, i) => (
              <RevealOnScroll as="li" key={s.subjectId} index={i}>
                <a
                  href={`/subjects?subjectId=${s.subjectId}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface p-6 shadow-sm hover:border-gold-accent/50 ${cardHover} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep`}
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-rich to-gold-accent transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="self-start rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-emerald-deep">
                    {categoryName(s.categoryId)}
                  </span>
                  <p lang="ar" dir="rtl" className="mt-4 text-right font-arabic text-4xl text-emerald-deep">
                    {s.subjectName}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-ink">{s.subjectNameEng}</h2>
                  <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-rich">
                      <BookOpen className="h-4 w-4 text-gold-accent" aria-hidden="true" />
                      {subjectsUi.ayaatCount(s.ayaatCount)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-deep">
                      {subjectsUi.openSubject}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
