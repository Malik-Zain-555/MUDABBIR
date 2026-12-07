import { khutbaatUi } from "../../data/khutbaatData";

const SUBHEADING_KEYS = ["subheading1", "subheading2", "subheading3", "subheading4", "subheading5"];

// The sketch's vertical connected outline: subheading1-5, skipping null ones.
export default function KhutbaOutline({ khutba, subject }) {
  const headings = SUBHEADING_KEYS.map((k) => khutba[k]).filter((h) => h && h.trim());
  const subjectName = subject ? subject.subjectNameEng.replace(/\s*\(.*\)$/, "") : "";

  return (
    <section aria-labelledby="khutba-outline" className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="khutba-outline" className="text-2xl font-bold text-[#0F3D2E]">
          {khutbaatUi.outlineTitle(subjectName)}
        </h2>
        <span className="text-sm font-semibold text-[#17513E]">{khutbaatUi.outlineSectionCount(headings.length)}</span>
      </div>

      <ol className="khutbaat-timeline relative">
        {headings.map((h, i) => {
          const last = i === headings.length - 1;
          return (
            <li key={i} className="relative flex gap-4 pb-7 last:pb-0">
              {/* connecting line to the next node */}
              {!last && <span aria-hidden="true" className="absolute left-[17px] top-9 bottom-0 w-0.5 bg-[#0F3D2E]/30" />}
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E] text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="pt-1.5 text-base font-semibold leading-7 text-[#1B2A23]">{h}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
