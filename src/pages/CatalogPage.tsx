import { useState } from 'react';
import { DessertCard } from '../components/DessertCard';
import {
  INITIAL_DESSERTS,
  type Dessert,
  type DessertCategory,
  type DessertOption,
} from '../data/desserts';

interface CatalogPageProps {
  onSelectOption: (dessert: Dessert, option: DessertOption) => void;
}

export function CatalogPage({ onSelectOption }: CatalogPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | DessertCategory>('all');

  const filteredDesserts = INITIAL_DESSERTS.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.flavors?.some((f) => f.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="container">
      <section style={{ marginTop: '24px' }}>
        <h2 style={{ marginBottom: '4px' }}>Різдвяна колекція солодощів</h2>
        <p style={{ marginTop: 0, color: 'var(--text-muted)' }}>
          Оберіть улюблені львівські пляцки чи набори до святкового столу
        </p>

        <form className="controls" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            className="input"
            placeholder="Пошук за назвою або смаком (фісташка, мак...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Пошук солодощів"
          />

          <select
            className="select"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as 'all' | DessertCategory)
            }
            aria-label="Фільтр за категорією"
          >
            <option value="all">Усі солодощі</option>
            <option value="plyacky">Пляцки</option>
            <option value="sets">Горішки, пампухи та тістечка</option>
          </select>
        </form>
      </section>

      <section className="grid" aria-label="Каталог виробів">
        {filteredDesserts.map((dessert) => (
          <DessertCard
            key={dessert.id}
            dessert={dessert}
            onSelectOption={onSelectOption}
          />
        ))}
      </section>
    </main>
  );
}
