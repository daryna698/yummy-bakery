import type { DessertCategory } from '../../data/desserts';

interface CatalogFiltersProps {
  search: string;
  category: 'all' | DessertCategory;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: 'all' | DessertCategory) => void;
}

export function CatalogFilters({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: CatalogFiltersProps) {
  return (
    <form className="controls" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        className="input"
        placeholder="Пошук за назвою або смаком (фісташка, мак...)"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Пошук солодощів"
      />

      <select
        className="select"
        value={category}
        onChange={(e) =>
          onCategoryChange(e.target.value as 'all' | DessertCategory)
        }
        aria-label="Фільтр за категорією"
      >
        <option value="all">Усі солодощі</option>
        <option value="plyacky">Пляцки</option>
        <option value="sets">Горішки, пампухи та тістечка</option>
      </select>
    </form>
  );
}
