import { mccUi } from "../../data/mccData";

const DOMAIN_STYLES = {
  COGNITIVE: "bg-[#0F3D2E] text-white",
  AFFECTIVE: "bg-[#E3EFE8] text-[#0F3D2E]",
  PSYCHOMOTOR: "bg-amber-100 text-amber-900",
};

// CLOs grouped by unit; each shows its domain and level (leraningLevel, v5 spelling).
export default function MccCloList({ units }) {
  const rows = units.flatMap((u) => u.clos.map((c) => ({ ...c, unitName: u.unitName, mccSequnce: u.mccSequnce })));

  return (
    <ol className="space-y-4">
      {rows.map((c, i) => (
        <li key={c.cloId} className="rounded-xl border border-[#0F3D2E]/10 bg-[#F5F5F5] p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-[#0F3D2E]">{`CLO ${i + 1}`}</span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${DOMAIN_STYLES[c.learningDomain]}`}>
              {mccUi.domainLabels[c.learningDomain]}
            </span>
            <span
              className="rounded-full border border-[#0F3D2E]/25 bg-white px-2 py-0.5 text-[11px] font-bold text-[#0F3D2E]"
              title={mccUi.levelNames[c.leraningLevel]}
            >
              {c.leraningLevel} · {mccUi.levelNames[c.leraningLevel]}
            </span>
          </div>
          <p className="mt-2 text-sm text-[#1B2A23]">{c.cloStatement}</p>
          <p className="mt-1.5 text-xs text-[#1B2A23]/65">
            {mccUi.closUnit} {c.mccSequnce}: {c.unitName}
          </p>
          {(c.teacingStrategy || c.assessmentStrategy) && (
            <dl className="mt-1.5 grid gap-0.5 text-xs text-[#1B2A23]/65">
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
