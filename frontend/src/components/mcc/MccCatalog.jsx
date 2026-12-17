import { ArrowRight, CalendarDays, GraduationCap } from "lucide-react";
import { mccUi } from "../../data/mccData";
import { formatDate, formatFee } from "./format";
import OfferingStatusPill from "./OfferingStatusPill";
import PageHero from "../ui/PageHero";
import RevealOnScroll from "../ui/RevealOnScroll";
import { btnPrimary, cardLink, linkCard } from "../ui/classes";
import { cardHover } from "../ui/motion";

function Fact({ label, value }) {
  return (
    <div>
      <dt className="text-[13px] font-semibold text-ink/75">{label}</dt>
      <dd className="text-[15px] font-bold text-ink">{value}</dd>
    </div>
  );
}

export default function MccCatalog({ courses }) {
  return (
    <>
      <PageHero compact title={mccUi.pageTitle} intro={mccUi.pageIntro} />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {courses.length === 0 ? (
          <p className="text-ink/75">{mccUi.emptyList}</p>
        ) : (
          <>
            {/* A single course takes the full width. */}
            <ul className={`grid gap-5 ${courses.length > 1 ? "md:grid-cols-2" : ""}`}>
              {courses.map((c, i) => {
                const next = c.nextOffering;
                return (
                  <RevealOnScroll as="li" key={c.mccId} index={i}>
                    <div className={`${linkCard} ${cardHover}`}>
                      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-rich to-gold-accent transition-transform duration-500 group-hover:scale-x-100" />
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-deep text-gold-accent transition-transform duration-300 group-hover:rotate-6">
                          <GraduationCap className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <h2 className="text-xl font-bold text-emerald-deep">
                            <a href={`/mcc?mccId=${c.mccId}`} data-card-link="" className={cardLink}>
                              {c.title}
                            </a>
                          </h2>
                          {c.scholar && (
                            <p className="mt-1 text-[15px] text-ink/75">
                              {mccUi.taughtBy} <span className="font-semibold">{c.scholar.userName}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {c.description && <p className="mt-4 max-w-4xl text-[15px] leading-7 text-ink/75">{c.description}</p>}

                      <dl className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-alabaster p-4">
                        <Fact label={mccUi.profileDuration} value={mccUi.weeks(c.duration)} />
                        <Fact label={mccUi.profileCredits} value={c.creditHours} />
                        <Fact label={mccUi.profileUnits} value={c.totalUnits} />
                      </dl>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-5 pt-6">
                        {next ? (
                          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
                            <span className="font-bold text-emerald-rich">{formatFee(next.regFee)}</span>
                            <span className="inline-flex items-center gap-2 text-ink/75">
                              <CalendarDays className="h-4 w-4 text-emerald-rich" aria-hidden="true" />
                              {mccUi.offeringStart} {formatDate(next.offerDate)}
                            </span>
                            <OfferingStatusPill status={next.offeringStatus} />
                          </div>
                        ) : (
                          <span className="text-[15px] text-ink/75">{mccUi.noUpcoming}</span>
                        )}
                        {/* Looks like a button; the click lands on the card's link. */}
                        <span aria-hidden="true" className={btnPrimary}>
                          {mccUi.openCourse}
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </ul>
            <p className="mt-6 text-center text-[15px] text-ink/75">{mccUi.moreCourses}</p>
          </>
        )}
      </section>
    </>
  );
}
