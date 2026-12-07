import { subjectsUi } from "../../data/subjectsData";

export default function SubjectBanner({ subject, category, scholar }) {
  return (
    <section className="subjects-banner text-white">
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:pb-14">
        <a
          href="/subjects"
          className="inline-block rounded text-sm font-semibold text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ← {subjectsUi.backToList}
        </a>
        <div className="mt-6 rounded-2xl border-2 border-white/25 px-6 py-8 text-center sm:py-10">
          <h1 lang="ar" dir="rtl" className="subjects-arabic text-5xl sm:text-7xl">
            {subject.subjectName}
          </h1>
          <p className="mt-3 text-lg font-semibold text-white/90 sm:text-xl">{subject.subjectNameEng}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            {category && <span className="rounded-full bg-white/15 px-3 py-1">{category.categoryName}</span>}
            {scholar && (
              <span className="rounded-full bg-white/15 px-3 py-1">
                {subjectsUi.defineBy} {scholar.userName}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
