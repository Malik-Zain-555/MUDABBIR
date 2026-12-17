import { subjectsUi } from "../../data/subjectsData";
import FilterPills from "../ui/FilterPills";

export default function CategoryFilter({ categories, selectedId, onSelect }) {
  const options = [
    { value: null, label: subjectsUi.allCategories },
    ...categories.map((c) => ({ value: c.categoryId, label: c.categoryName })),
  ];
  return (
    <FilterPills
      options={options}
      value={selectedId}
      onChange={onSelect}
      label={subjectsUi.categoryFilterLabel}
      layoutId="category-active"
    />
  );
}
