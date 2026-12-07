import { mccUi } from "../../data/mccData";

export default function MccBanner({ mcc, scholar }) {
  return (
    <section className="mcc-banner text-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:pb-14">
        <a
          href="/mcc"
          className="inline-block rounded text-sm font-semibold text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ← {mccUi.backToList}
        </a>
        <div className="mt-6 rounded-2xl border-2 border-white/25 px-6 py-8 sm:px-10 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">{mccUi.bannerLabel}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">{mcc.title}</h1>
          {mcc.description && <p className="mt-4 max-w-3xl text-base text-white/85 sm:text-lg">{mcc.description}</p>}
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-white/15 px-3 py-1">{mccUi.weeks(mcc.duration)}</span>
            <span className="rounded-full bg-white/15 px-3 py-1">{mccUi.creditHours(mcc.creditHours)}</span>
            <span className="rounded-full bg-white/15 px-3 py-1">{mccUi.units(mcc.totalUnits)}</span>
            {scholar && (
              <span className="rounded-full bg-white/15 px-3 py-1">
                {mccUi.taughtBy} {scholar.userName}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
