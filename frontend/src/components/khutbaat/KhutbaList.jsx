import { ArrowRight, Sparkles } from "lucide-react";
import { khutbaatUi } from "../../data/khutbaatData";
import PageHero from "../ui/PageHero";
import RevealOnScroll from "../ui/RevealOnScroll";
import { cardHover } from "../ui/motion";

const firstLine = (text) => text.split("\n").find((l) => l.trim()) ?? "";

export default function KhutbaList({ items }) {
  return (
    <>
      <PageHero eyebrow="AI-Generated Duroos" title={khutbaatUi.pageTitle} intro={khutbaatUi.pageIntro} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {items.length === 0 ? (
          <p className="text-ink/70">{khutbaatUi.emptyList}</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {items.map((k, i) => (
              <RevealOnScroll as="li" key={k.khutbaId} index={i}>
                <a
                  href={`/khutbaat?khutbaId=${k.khutbaId}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface p-6 shadow-sm hover:border-gold-accent/50 ${cardHover} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep`}
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-rich to-gold-accent transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 rounded-full border border-gold-accent/50 bg-gold-accent/15 px-2.5 py-0.5 text-xs font-bold text-emerald-deep">
                      <Sparkles className="h-3.5 w-3.5 text-gold-accent" aria-hidden="true" />
                      AI
                    </span>
                    {k.subject && (
                      <span lang="ar" dir="rtl" className="font-arabic text-xl text-emerald-deep">
                        {k.subject.subjectName}
                      </span>
                    )}
                  </div>
                  {k.subject && (
                    <span className="mt-3 self-start rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-emerald-deep">
                      {k.subject.subjectNameEng}
                    </span>
                  )}
                  <h2 className="mt-3 text-xl font-bold text-ink">{k.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink/70">{firstLine(k.khutbaDescription)}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold text-emerald-deep">
                    {khutbaatUi.openKhutba}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </a>
              </RevealOnScroll>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
