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
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E] ${
              active
                ? "border-[#0F3D2E] bg-[#0F3D2E] text-white"
                : "border-[#0F3D2E]/30 bg-white text-[#0F3D2E] hover:bg-[#E3EFE8]"
            }`}
          >
            {c.categoryName}
          </button>
        );
      })}
    </div>
  );
}
