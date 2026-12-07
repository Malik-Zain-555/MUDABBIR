import { BookOpen, CircleCheck } from "lucide-react";
import { khutbaatUi } from "../../data/khutbaatData";
import RevealOnScroll from "../ui/RevealOnScroll";
import { surfaceCard } from "../ui/classes";

// khutbaDescription as the intro (paragraphs separated by blank lines) and
// learningObjectives split on newlines into a list.
export default function KhutbaIntro({ khutba }) {
  const paragraphs = khutba.khutbaDescription.split(/\n\s*\n/).filter((p) => p.trim());
  const objectives = (khutba.learningObjectives ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <RevealOnScroll as="section" aria-labelledby="khutba-intro" className={surfaceCard}>
      <h2 id="khutba-intro" className="mb-4 flex items-center gap-3 text-2xl font-extrabold text-emerald-deep">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
        {khutbaatUi.introTitle}
      </h2>
      <div className="space-y-3 text-base leading-7 text-ink/90">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {objectives.length > 0 && (
        <div className="mt-6 rounded-2xl border border-emerald-deep/10 bg-sage-tint p-5">
          <h3 className="text-base font-bold text-emerald-deep">{khutbaatUi.objectivesTitle}</h3>
          <ul className="mt-3 space-y-2">
            {objectives.map((o) => (
              <li key={o} className="flex gap-2 text-sm text-ink">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-rich" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      )}
    </RevealOnScroll>
  );
}
