import { mccUi } from "../../data/mccData";

// "What you'll learn": units in mccSequnce order (v5 spelling) with unitDuration.
export default function MccUnits({ units }) {
  return (
    <ol className="relative space-y-4">
      {units.map((u, i) => (
        <li key={u.moduleId} className="relative flex gap-3">
          {i < units.length - 1 && (
            <span aria-hidden="true" className="absolute left-[13px] top-8 -bottom-4 w-px bg-emerald-deep/15" />
          )}
          <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-xs font-bold text-gold-accent">
            {u.mccSequnce}
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">{u.unitName}</p>
            <p className="text-xs text-ink/65">{mccUi.hours(u.unitDuration)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
