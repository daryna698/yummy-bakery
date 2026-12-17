import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { fetchDesserts, isAbortError } from '../api/bakeryApi';
import { DessertCard } from '../components/DessertCard';
import { CatalogFilters } from '../components/desserts/CatalogFilters';
import { LoadingState } from '../components/ui/LoadingState';
import { StatusBanner } from '../components/ui/StatusBanner';
import type { Dessert, DessertCategory } from '../data/desserts';
import { useOrderStore } from '../store/useOrderStore';

export function CatalogPage() {
  const addItem = useOrderStore((state) => state.addItem);
  const [desserts, setDesserts] = useState<Dessert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | DessertCategory>('all');

  useEffect(() => {
    const controller = new AbortController();

    fetchDesserts(controller.signal)
      .then((data) => {
        setDesserts(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'Сталася помилка під час завантаження каталогу.';
        setError(message);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [retryKey]);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setRetryKey((prev) => prev + 1);
  }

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

      {isLoading && <LoadingState label="Завантажуємо різдвяний каталог..." />}

      {!isLoading && error && (
        <StatusBanner variant="error" message={error}>
          <button type="button" className="btn" onClick={handleRetry}>
            Спробувати ще раз
          </button>
        </StatusBanner>
      )}

      {!isLoading && !error && desserts.length === 0 && (
        <StatusBanner message="Каталог тимчасово порожній.">
          <button type="button" className="btn-secondary" onClick={handleRetry}>
            Оновити каталог
          </button>
        </StatusBanner>
      )}

      {!isLoading &&
        !error &&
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

      {!isLoading && !error && filteredDesserts.length > 0 && (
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
