import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import { fetchDessertById } from '../api/bakeryApi';
import { queryKeys } from '../api/queryKeys';
import { DessertCard } from '../components/DessertCard';
import { LoadingState } from '../components/ui/LoadingState';
import { StatusBanner } from '../components/ui/StatusBanner';
import { useOrderStore } from '../store/useOrderStore';

export function DessertDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const addItem = useOrderStore((state) => state.addItem);

  const {
    data: dessert,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: queryKeys.dessert(id ?? ''),
    queryFn: ({ signal }) => fetchDessertById(id ?? '', signal),
    enabled: Boolean(id),
  });

  if (!id) {
    return (
      <main id="main-content" tabIndex={-1} className="container page-section">
        <StatusBanner
          title="Виріб не знайдено"
          titleAs="h1"
          message="Схоже, такого десерту немає в різдвяному каталозі."
        >
          <Link to="/" className="btn-secondary">
            Повернутися до каталогу
          </Link>
        </StatusBanner>
      </main>
    );
  }

  const showLoading = isPending || (isFetching && isError);

  if (showLoading) {
    return (
      <main id="main-content" tabIndex={-1} className="container page-section">
        <LoadingState label="Завантажуємо інформацію про виріб..." />
      </main>
    );
  }

  if (isError) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Сталася помилка під час завантаження виробу.';

    return (
      <main id="main-content" tabIndex={-1} className="container page-section">
        <StatusBanner
          variant="error"
          title="Помилка завантаження"
          titleAs="h1"
          message={errorMessage}
        >
          <div className="banner-actions">
            <button
              type="button"
              className="btn"
              onClick={() => void refetch()}
            >
              Спробувати ще раз
            </button>
            <Link to="/" className="btn-secondary">
              Повернутися до каталогу
            </Link>
          </div>
        </StatusBanner>
      </main>
    );
  }

  if (!dessert) {
    return (
      <main id="main-content" tabIndex={-1} className="container page-section">
        <StatusBanner
          title="Виріб не знайдено"
          titleAs="h1"
          message="Схоже, такого десерту немає в різдвяному каталозі."
        >
          <Link to="/" className="btn-secondary">
            Повернутися до каталогу
          </Link>
        </StatusBanner>
      </main>
    );
  }

  return (
    <main id="main-content" tabIndex={-1} className="container page-section">
      <Link to="/" className="btn-secondary back-link">
        ← Назад до каталогу
      </Link>

      <DessertCard key={dessert.id} dessert={dessert} className="details-card">
        <DessertCard.Image size="details" />
        <DessertCard.Body titleAs="h1" />
        <DessertCard.Flavors heading="Доступні смаки / склад:" headingAs="h2" />
        <DessertCard.Picker onAdd={addItem} layout="row" />
      </DessertCard>
    </main>
  );
}
