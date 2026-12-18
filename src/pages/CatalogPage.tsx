import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { fetchDesserts } from '../api/bakeryApi';
import { queryKeys } from '../api/queryKeys';
import { DessertCard } from '../components/DessertCard';
import { CatalogFilters } from '../components/desserts/CatalogFilters';
import { LoadingState } from '../components/ui/LoadingState';
import { StatusBanner } from '../components/ui/StatusBanner';
import type { DessertCategory } from '../data/desserts';
import { useOrderStore } from '../store/useOrderStore';

export function CatalogPage() {
  const addItem = useOrderStore((state) => state.addItem);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | DessertCategory>('all');

  const { data, isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: queryKeys.desserts,
    queryFn: ({ signal }) => fetchDesserts(signal),
  });

  const desserts = data ?? [];
  const showLoading = isPending || (isFetching && isError);
  const showError = !showLoading && isError;
  const errorMessage =
    error instanceof Error
      ? error.message
      : 'Сталася помилка під час завантаження каталогу.';

  function handleResetFilters() {
    setSearch('');
    setCategory('all');
  }

  const filteredDesserts = desserts.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.flavors?.some((f) => f.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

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
            <DessertCard key={dessert.id} dessert={dessert}>
              <div>
                <DessertCard.Image />
                <DessertCard.Body />
                <DessertCard.Flavors />
              </div>

              <DessertCard.Actions>
                <DessertCard.Picker onAdd={addItem} />
                <Link to={`/desserts/${dessert.id}`} className="btn-secondary">
                  Детальніше про виріб
                </Link>
              </DessertCard.Actions>
            </DessertCard>
          ))}
        </section>
      )}
    </main>
  );
}
