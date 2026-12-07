import { khutbaatUi } from "../../data/khutbaatData";

const firstLine = (text) => text.split("\n").find((l) => l.trim()) ?? "";

export default function KhutbaList({ items }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold text-[#0F3D2E] sm:text-4xl">{khutbaatUi.pageTitle}</h1>
      <p className="mt-3 max-w-2xl text-base text-[#1B2A23]/80">{khutbaatUi.pageIntro}</p>

      {items.length === 0 ? (
        <p className="mt-10 text-[#1B2A23]/70">{khutbaatUi.emptyList}</p>
      ) : (
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {items.map((k) => (
            <li key={k.khutbaId}>
              <a
                href={`/khutbaat?khutbaId=${k.khutbaId}`}
                className="group flex h-full flex-col rounded-2xl border border-[#0F3D2E]/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0F3D2E]/30 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
              >
                {k.subject && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#E3EFE8] px-3 py-0.5 text-xs font-semibold text-[#0F3D2E]">
                      {k.subject.subjectNameEng}
                    </span>
                    <span lang="ar" dir="rtl" className="khutbaat-arabic text-xl text-[#0F3D2E]">
                      {k.subject.subjectName}
                    </span>
                  </div>
                )}
                <h2 className="mt-3 text-xl font-bold text-[#1B2A23]">{k.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#1B2A23]/75">{firstLine(k.khutbaDescription)}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-[#0F3D2E] group-hover:underline">
                  {khutbaatUi.openKhutba} →
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
