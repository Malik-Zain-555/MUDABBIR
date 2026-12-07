import { khutbaatUi } from "../../data/khutbaatData";

export default function KhutbaBanner({ khutba, subject }) {
  return (
    <section className="khutbaat-banner text-white">
      <div className="mx-auto max-w-4xl px-4 pb-10 pt-6 sm:pb-12">
        <a
          href="/khutbaat"
          className="khutbaat-no-print inline-block rounded text-sm font-semibold text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ← {khutbaatUi.backToList}
        </a>
        <div className="mt-6 rounded-2xl border-2 border-white/25 px-6 py-8 text-center sm:py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">{khutbaatUi.bannerLabel}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{khutba.title}</h1>
          {subject && (
            <a
              href={`/subjects?subjectId=${subject.subjectId}`}
              aria-label={`${khutbaatUi.subjectChipLabel}: ${subject.subjectNameEng}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span lang="ar" dir="rtl" className="khutbaat-arabic text-base">
                {subject.subjectName}
              </span>
              <span>{subject.subjectNameEng}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
