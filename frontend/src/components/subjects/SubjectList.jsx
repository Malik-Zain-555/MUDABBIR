import { useState } from "react";
import { subjectsUi } from "../../data/subjectsData";
import CategoryFilter from "./CategoryFilter";

export default function SubjectList({ subjects, categories }) {
  const [categoryId, setCategoryId] = useState(null);

  const categoryName = (id) => categories.find((c) => c.categoryId === id)?.categoryName ?? "";
  const shown = categoryId == null ? subjects : subjects.filter((s) => s.categoryId === categoryId);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold text-[#0F3D2E] sm:text-4xl">{subjectsUi.pageTitle}</h1>
      <p className="mt-3 max-w-2xl text-base text-[#1B2A23]/80">{subjectsUi.pageIntro}</p>

      <div className="mt-8">
        <CategoryFilter categories={categories} selectedId={categoryId} onSelect={setCategoryId} />
      </div>

      {shown.length === 0 ? (
        <p className="mt-10 text-[#1B2A23]/70">{subjectsUi.emptyList}</p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <li key={s.subjectId}>
              <a
                href={`/subjects?subjectId=${s.subjectId}`}
                className="group flex h-full flex-col rounded-2xl border border-[#0F3D2E]/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0F3D2E]/30 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
              >
                <span className="self-start rounded-full bg-[#E3EFE8] px-3 py-0.5 text-xs font-semibold text-[#0F3D2E]">
                  {categoryName(s.categoryId)}
                </span>
                <p lang="ar" dir="rtl" className="subjects-arabic mt-4 text-right text-4xl text-[#0F3D2E]">
                  {s.subjectName}
                </p>
                <h2 className="mt-2 text-lg font-bold text-[#1B2A23]">{s.subjectNameEng}</h2>
                <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                  <span className="font-semibold text-[#17513E]">{subjectsUi.ayaatCount(s.ayaatCount)}</span>
                  <span className="font-semibold text-[#0F3D2E] group-hover:underline">
                    {subjectsUi.openSubject} →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
