import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { mccUi } from "../../data/mccData";
import { formatDate, formatFee } from "./format";
import OfferingStatusPill from "./OfferingStatusPill";
import ComingSoon from "../landing/ComingSoon";
import PageHero from "../ui/PageHero";
import RevealOnScroll from "../ui/RevealOnScroll";
import { cardHover } from "../ui/motion";

function Fact({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink/55">{label}</dt>
      <dd className="text-sm font-bold text-ink">{value}</dd>
    </div>
  );
}

export default function MccCatalog({ courses }) {
  return (
    <>
      <PageHero eyebrow="Micro-Credential Courses" title={mccUi.pageTitle} intro={mccUi.pageIntro} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {courses.length === 0 ? (
          <p className="text-ink/70">{mccUi.emptyList}</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {courses.map((c, i) => {
              const next = c.nextOffering;
              return (
                <RevealOnScroll as="li" key={c.mccId} index={i}>
                  <a
                    href={`/mcc?mccId=${c.mccId}`}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-deep/10 bg-surface p-6 shadow-sm hover:border-gold-accent/50 ${cardHover} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep`}
                  >
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-rich to-gold-accent transition-transform duration-500 group-hover:scale-x-100" />
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-deep text-gold-accent transition-transform duration-300 group-hover:rotate-6">
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="text-xl font-bold text-emerald-deep">{c.title}</h2>
                        {c.scholar && (
                          <p className="mt-1 text-sm text-ink/70">
                            {mccUi.taughtBy} <span className="font-semibold">{c.scholar.userName}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-alabaster p-3">
                      <Fact label={mccUi.profileDuration} value={mccUi.weeks(c.duration)} />
                      <Fact label={mccUi.profileCredits} value={c.creditHours} />
                      <Fact label={mccUi.profileUnits} value={c.totalUnits} />
                    </dl>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                      {next ? (
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-bold text-emerald-rich">{formatFee(next.regFee)}</span>
                          <span className="text-ink/65">
                            · {mccUi.nextOffering} {formatDate(next.offerDate)}
                          </span>
                          <OfferingStatusPill status={next.offeringStatus} />
                        </div>
                      ) : (
                        <span className="text-sm text-ink/60">{mccUi.noUpcoming}</span>
                      )}
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-deep">
                        {mccUi.openCourse}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </RevealOnScroll>
              );
            })}
            {/* Placeholder for the courses still to come. */}
            <RevealOnScroll as="li" index={courses.length}>
              <div className="flex h-full flex-col items-start justify-center rounded-3xl border-2 border-dashed border-gold-accent/50 bg-sage-tint/40 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-accent/15 text-gold-accent">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </span>
                <ComingSoon className="mt-4" />
                <h2 className="mt-3 text-xl font-bold text-emerald-deep">{mccUi.comingSoonTitle}</h2>
                <p className="mt-1 text-sm text-ink/70">{mccUi.comingSoonBody}</p>
              </div>
            </RevealOnScroll>
          </ul>
        )}
      </section>
    </>
  );
}
