import { mccUi } from "../../data/mccData";

const DOMAIN_STYLES = {
  COGNITIVE: "bg-emerald-deep text-white",
  AFFECTIVE: "bg-sage-tint text-emerald-deep",
  PSYCHOMOTOR: "bg-gold-accent/20 text-emerald-deep",
};

// CLOs grouped by unit; each shows its domain and level (leraningLevel, v5 spelling).
export default function MccCloList({ units }) {
  const rows = units.flatMap((u) => u.clos.map((c) => ({ ...c, unitName: u.unitName, mccSequnce: u.mccSequnce })));

  return (
    <ol className="space-y-4">
      {rows.map((c, i) => (
        <li key={c.cloId} className="rounded-2xl border border-emerald-deep/10 bg-alabaster p-3 transition-colors hover:border-gold-accent/50">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-emerald-deep">{`CLO ${i + 1}`}</span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${DOMAIN_STYLES[c.learningDomain]}`}>
              {mccUi.domainLabels[c.learningDomain]}
            </span>
            <span
              className="rounded-full border border-emerald-deep/20 bg-surface px-2 py-0.5 text-[11px] font-bold text-emerald-deep"
              title={mccUi.levelNames[c.leraningLevel]}
            >
              {c.leraningLevel} · {mccUi.levelNames[c.leraningLevel]}
            </span>
          </div>
          <p className="mt-2 text-sm text-ink">{c.cloStatement}</p>
          <p className="mt-1.5 text-xs text-ink/65">
            {mccUi.closUnit} {c.mccSequnce}: {c.unitName}
          </p>
          {(c.teacingStrategy || c.assessmentStrategy) && (
            <dl className="mt-1.5 grid gap-0.5 text-xs text-ink/65">
              {c.teacingStrategy && (
                <div>
                  <dt className="inline font-semibold">{mccUi.closTeaching}: </dt>
                  <dd className="inline">{c.teacingStrategy}</dd>
                </div>
              )}
              {c.assessmentStrategy && (
                <div>
                  <dt className="inline font-semibold">{mccUi.closAssessment}: </dt>
                  <dd className="inline">{c.assessmentStrategy}</dd>
                </div>
              )}
            </dl>
          )}
        </li>
      ))}
    </ol>
  );
}
