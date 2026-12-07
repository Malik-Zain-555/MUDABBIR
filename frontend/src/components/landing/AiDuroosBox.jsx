import { ArrowRight, FileText, Sparkles } from "lucide-react";
import { aiDuroos, KHUTBAAT_PATH } from "../../data/landingData";
import ComingSoon from "./ComingSoon";
import RevealOnScroll from "../ui/RevealOnScroll";

export default function AiDuroosBox() {
  return (
    <RevealOnScroll as="section" className="mx-auto max-w-6xl px-3 pt-10 sm:px-4" aria-label="AI-generated Duroos and Khutbat">
      <div className="overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface shadow-sm">
        <header className="bg-islamic-pattern flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-white">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-accent px-2.5 py-0.5 text-xs font-extrabold text-emerald-deep">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI
            </span>
            AI-Generated Duroos / Khutbat
          </h3>
          <ComingSoon />
        </header>
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <ul className="divide-y divide-emerald-deep/10 border-b border-emerald-deep/10 md:border-b-0 md:border-r">
            {aiDuroos.map((d) => (
              <li key={d.title} className="flex items-center gap-3 px-5 py-4 font-semibold text-ink transition-colors hover:bg-sage-tint/60">
                <FileText className="h-4 w-4 shrink-0 text-gold-accent" aria-hidden="true" />
                {d.title}
              </li>
            ))}
          </ul>
          <div className="flex min-h-[180px] flex-col items-center justify-center gap-4 bg-alabaster p-6 text-center text-ink/70">
            Pick a dars or khutbah on the left to read it here.
            <a
              href={KHUTBAAT_PATH}
              className="group inline-flex items-center gap-1.5 rounded-full text-sm font-bold text-emerald-deep hover:text-emerald-rich focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
            >
              Browse all khutbaat
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
}
