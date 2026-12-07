import { motion } from "framer-motion";
import { subjectsUi } from "../../data/subjectsData";

export default function CategoryFilter({ categories, selectedId, onSelect }) {
  const options = [{ categoryId: null, categoryName: subjectsUi.allCategories }, ...categories];

  return (
    <div role="group" aria-label={subjectsUi.categoryFilterLabel} className="flex flex-wrap gap-2">
      {options.map((c) => {
        const active = c.categoryId === selectedId;
        return (
          <button
            key={c.categoryId ?? "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(c.categoryId)}
            className={`relative isolate rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep ${
              active ? "border-emerald-deep text-white" : "border-emerald-deep/15 bg-surface text-emerald-deep hover:bg-sage-tint"
            }`}
          >
            {active && (
              <motion.span
                layoutId="category-active"
                className="absolute inset-0 -z-10 rounded-full bg-emerald-deep"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {c.categoryName}
          </button>
        );
      })}
    </div>
  );
}
