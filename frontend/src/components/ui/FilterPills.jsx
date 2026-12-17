import { motion } from "framer-motion";

// Row of filter pills with a sliding active background.
//   options   [{ value, label }]
//   layoutId  unique per filter (framer-motion shared layout)
export default function FilterPills({ options, value, onChange, label, layoutId }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value ?? "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`relative isolate rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep ${
              active ? "border-emerald-deep text-white" : "border-emerald-deep/15 bg-surface text-emerald-deep hover:bg-sage-tint"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-10 rounded-full bg-emerald-deep"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
