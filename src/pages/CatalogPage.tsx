import { useEffect, useState } from 'react';
import { fetchDesserts, isAbortError } from '../api/bakeryApi';
import { DessertCard } from '../components/DessertCard';
import type { Dessert, DessertCategory, DessertOption } from '../data/desserts';

interface CatalogPageProps {
  onSelectOption: (dessert: Dessert, option: DessertOption) => void;
}

export function CatalogPage({ onSelectOption }: CatalogPageProps) {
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

      {isLoading && (
        <div className="state-box" role="status" aria-live="polite">
          <div className="loading-row">
            <span className="spinner" aria-hidden="true" />
            <span>Завантажуємо різдвяний каталог...</span>
          </div>
        </div>
      )}

      {!isLoading && error && (
        <div className="state-box state-box-error" role="alert">
          <p style={{ margin: 0, fontWeight: 600 }}>{error}</p>
          <button type="button" className="btn" onClick={handleRetry}>
            Спробувати ще раз
          </button>
        </div>
      )}

      {!isLoading && !error && desserts.length === 0 && (
        <div className="state-box">
          <p style={{ margin: 0 }}>Каталог тимчасово порожній.</p>
          <button type="button" className="btn-secondary" onClick={handleRetry}>
            Оновити каталог
          </button>
        </div>
      )}

      {!isLoading &&
        !error &&
        desserts.length > 0 &&
        filteredDesserts.length === 0 && (
          <div className="state-box">
            <p style={{ margin: 0 }}>За вашим запитом солодощів не знайдено.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleResetFilters}
            >
              Скинути фільтри
            </button>
          </div>
        )}

      {!isLoading && !error && filteredDesserts.length > 0 && (
        <section className="grid" aria-label="Каталог виробів">
          {filteredDesserts.map((dessert) => (
            <DessertCard
              key={dessert.id}
              dessert={dessert}
              onSelectOption={onSelectOption}
            />
          ))}
        </section>
      )}
    </main>
  );
}
