import { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDesserts } from '../api/bakeryApi';
import { queryKeys } from '../api/queryKeys';
import { CatalogDessertCard } from '../components/desserts/CatalogDessertCard';
import { CatalogFilters } from '../components/desserts/CatalogFilters';
import { LoadingState } from '../components/ui/LoadingState';
import { StatusBanner } from '../components/ui/StatusBanner';
import type { Dessert, DessertCategory } from '../data/desserts';
import { useOrderStore } from '../store/useOrderStore';

const EMPTY_DESSERTS: Dessert[] = [];

export function CatalogPage() {
  const addItem = useOrderStore((state) => state.addItem);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | DessertCategory>('all');

  const { data, isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: queryKeys.desserts,
    queryFn: ({ signal }) => fetchDesserts(signal),
  });

  const desserts = data ?? EMPTY_DESSERTS;
  const showLoading = isPending || (isFetching && isError);
  const showError = !showLoading && isError;
  const errorMessage =
    error instanceof Error
      ? error.message
      : 'Сталася помилка під час завантаження каталогу.';

  const handleResetFilters = useCallback(() => {
    setSearch('');
    setCategory('all');
  }, []);

  const filteredDesserts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return desserts.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.flavors?.some((f) => f.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [desserts, category, search]);

  return (
    <main id="main-content" tabIndex={-1} className="container">
      <section className="page-intro">
        <h1 className="page-title">Різдвяна колекція солодощів</h1>
        <p className="page-subtitle">
          Оберіть улюблені львівські пляцки чи набори до святкового столу
        </p>

        <CatalogFilters
          search={search}
          category={category}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
        />
      </section>

      {showLoading && (
        <LoadingState label="Завантажуємо різдвяний каталог..." />
      )}

      {showError && (
        <StatusBanner variant="error" message={errorMessage}>
          <button type="button" className="btn" onClick={() => void refetch()}>
            Спробувати ще раз
          </button>
        </StatusBanner>
      )}

      {!showLoading && !showError && desserts.length === 0 && (
        <StatusBanner message="Каталог тимчасово порожній.">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => void refetch()}
          >
            Оновити каталог
          </button>
        </StatusBanner>
      )}

      {!showLoading &&
        !showError &&
        desserts.length > 0 &&
        filteredDesserts.length === 0 && (
          <StatusBanner message="За вашим запитом солодощів не знайдено.">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleResetFilters}
            >
              Скинути фільтри
            </button>
          </StatusBanner>
        )}

      {!showLoading && !showError && filteredDesserts.length > 0 && (
        <section className="grid" aria-label="Каталог виробів">
          {filteredDesserts.map((dessert) => (
            <CatalogDessertCard
              key={dessert.id}
              dessert={dessert}
              onAdd={addItem}
            />
          ))}
        </section>
      )}
    </main>
  );
}
