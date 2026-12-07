import { mccUi } from "../../data/mccData";
import { formatDate, formatFee } from "./format";
import OfferingStatusPill from "./OfferingStatusPill";

function Fact({ label, value }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-[#1B2A23]/60">{label}</dt>
      <dd className="text-sm font-bold text-[#1B2A23]">{value}</dd>
    </div>
  );
}

export default function MccCatalog({ courses }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold text-[#0F3D2E] sm:text-4xl">{mccUi.pageTitle}</h1>
      <p className="mt-3 max-w-2xl text-base text-[#1B2A23]/80">{mccUi.pageIntro}</p>

      {courses.length === 0 ? (
        <p className="mt-10 text-[#1B2A23]/70">{mccUi.emptyList}</p>
      ) : (
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {courses.map((c) => {
            const next = c.nextOffering;
            return (
              <li key={c.mccId}>
                <a
                  href={`/mcc?mccId=${c.mccId}`}
                  className="group flex h-full flex-col rounded-2xl border border-[#0F3D2E]/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0F3D2E]/30 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
                >
                  <h2 className="text-xl font-bold text-[#0F3D2E]">{c.title}</h2>
                  {c.scholar && (
                    <p className="mt-1 text-sm text-[#1B2A23]/75">
                      {mccUi.taughtBy} <span className="font-semibold">{c.scholar.userName}</span>
                    </p>
                  )}

                  <dl className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-[#F5F5F5] p-3">
                    <Fact label={mccUi.profileDuration} value={mccUi.weeks(c.duration)} />
                    <Fact label={mccUi.profileCredits} value={c.creditHours} />
                    <Fact label={mccUi.profileUnits} value={c.totalUnits} />
                  </dl>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    {next ? (
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="font-bold text-[#17513E]">{formatFee(next.regFee)}</span>
                        <span className="text-[#1B2A23]/70">
                          · {mccUi.nextOffering} {formatDate(next.offerDate)}
                        </span>
                        <OfferingStatusPill status={next.offeringStatus} />
                      </div>
                    ) : (
                      <span className="text-sm text-[#1B2A23]/60">{mccUi.noUpcoming}</span>
                    )}
                    <span className="text-sm font-semibold text-[#0F3D2E] group-hover:underline">{mccUi.openCourse} →</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
