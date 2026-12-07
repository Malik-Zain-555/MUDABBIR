import { khutbaatUi } from "../../data/khutbaatData";

// khutbaDescription as the intro (paragraphs separated by blank lines) and
// learningObjectives split on newlines into a list.
export default function KhutbaIntro({ khutba }) {
  const paragraphs = khutba.khutbaDescription.split(/\n\s*\n/).filter((p) => p.trim());
  const objectives = (khutba.learningObjectives ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <section aria-labelledby="khutba-intro" className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <h2 id="khutba-intro" className="mb-3 text-2xl font-bold text-[#0F3D2E]">
        {khutbaatUi.introTitle}
      </h2>
      <div className="space-y-3 text-base leading-7 text-[#1B2A23]/90">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {objectives.length > 0 && (
        <div className="mt-6 rounded-xl bg-[#E3EFE8] p-5">
          <h3 className="text-base font-bold text-[#0F3D2E]">{khutbaatUi.objectivesTitle}</h3>
          <ul className="mt-3 space-y-2">
            {objectives.map((o) => (
              <li key={o} className="flex gap-2 text-sm text-[#1B2A23]">
                <span aria-hidden="true" className="mt-0.5 font-bold text-[#17513E]">
                  ✓
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
