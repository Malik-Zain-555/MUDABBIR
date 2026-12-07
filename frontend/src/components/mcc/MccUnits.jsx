import { mccUi } from "../../data/mccData";

// "What you'll learn": units in mccSequnce order (v5 spelling) with unitDuration.
export default function MccUnits({ units }) {
  return (
    <ol className="space-y-3">
      {units.map((u) => (
        <li key={u.moduleId} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E] text-xs font-bold text-white">
            {u.mccSequnce}
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1B2A23]">{u.unitName}</p>
            <p className="text-xs text-[#1B2A23]/65">{mccUi.hours(u.unitDuration)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
