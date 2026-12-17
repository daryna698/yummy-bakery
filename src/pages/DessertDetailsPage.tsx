import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { fetchDessertById, isAbortError } from '../api/bakeryApi';
import { DessertMedia } from '../components/desserts/DessertMedia';
import { DessertOptionPicker } from '../components/desserts/DessertOptionPicker';
import { FlavorBadges } from '../components/desserts/FlavorBadges';
import { LoadingState } from '../components/ui/LoadingState';
import { StatusBanner } from '../components/ui/StatusBanner';
import type { Dessert } from '../data/desserts';
import { useOrderStore } from '../store/useOrderStore';
export function DessertDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return <DessertDetailsView key={id ?? 'missing'} id={id} />;
}

interface DessertDetailsViewProps {
  id: string | undefined;
}

function DessertDetailsView({ id }: DessertDetailsViewProps) {
  const addItem = useOrderStore((state) => state.addItem);
  const [dessert, setDessert] = useState<Dessert | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();

    fetchDessertById(id, controller.signal)
      .then((data) => {
        setDessert(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'Сталася помилка під час завантаження виробу.';
        setError(message);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [id, retryKey]);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setRetryKey((prev) => prev + 1);
  }

  if (isLoading) {
    return (
      <main id="main-content" tabIndex={-1} className="container page-section">
        <LoadingState label="Завантажуємо інформацію про виріб..." />
      </main>
    );
  }

  if (error) {
    return (
      <main id="main-content" tabIndex={-1} className="container page-section">
        <StatusBanner
          variant="error"
          title="Помилка завантаження"
          titleAs="h1"
          message={error}
        >
          <div className="banner-actions">
            <button type="button" className="btn" onClick={handleRetry}>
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

      <article className="card details-card">
        <DessertMedia
          title={dessert.title}
          imageUrl={dessert.imageUrl}
          photoInProgress={dessert.photoInProgress}
          size="details"
        />

        <h1 className="card-title page-title">{dessert.title}</h1>
        <p className="card-desc">{dessert.description}</p>

        <FlavorBadges
          flavors={dessert.flavors}
          heading="Доступні смаки / склад:"
          headingAs="h2"
        />

        <DessertOptionPicker dessert={dessert} onAdd={addItem} layout="row" />
      </article>
    </main>
  );
}
