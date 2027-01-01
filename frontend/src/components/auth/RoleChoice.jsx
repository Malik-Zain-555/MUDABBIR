import { GraduationCap, UserRound } from "lucide-react";
import { authText } from "../../data/authData";

const ICONS = { LEARNER: UserRound, SCHOLAR: GraduationCap };

// Learner or Scholar, shown on the sign-up view. Radio buttons styled as cards.
export default function RoleChoice({ value, onChange }) {
  return (
    <fieldset className="mb-4">
      <legend className="mb-1.5 text-sm font-semibold text-emerald-deep">{authText.roleLegend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {authText.roles.map((r) => {
          const Icon = ICONS[r.value];
          return (
            <label
              key={r.value}
              className="flex cursor-pointer flex-col gap-1 rounded-2xl border border-emerald-deep/15 p-3 transition-colors hover:border-emerald-deep/30 has-checked:border-emerald-deep has-checked:bg-sage-tint has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-emerald-deep"
            >
              <input
                type="radio"
                name="role"
                value={r.value}
                checked={value === r.value}
                onChange={() => onChange(r.value)}
                className="sr-only"
              />
              <span className="flex items-center gap-2 text-sm font-bold text-emerald-deep">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {r.label}
              </span>
              <span className="text-xs text-ink/60">{r.hint}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
