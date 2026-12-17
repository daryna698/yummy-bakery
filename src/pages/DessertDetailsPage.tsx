import { useState } from 'react';
import { Link, useParams } from 'react-router';
import {
  INITIAL_DESSERTS,
  type Dessert,
  type DessertOption,
} from '../data/desserts';

interface DessertDetailsPageProps {
  onSelectOption: (dessert: Dessert, option: DessertOption) => void;
}

export function DessertDetailsPage({
  onSelectOption,
}: DessertDetailsPageProps) {
  const { id } = useParams<{ id: string }>();
  const dessert = INITIAL_DESSERTS.find((item) => item.id === id);
  const [selectedOptionId, setSelectedOptionId] = useState(
    dessert?.options[0]?.id ?? ''
  );

  if (!dessert) {
    return (
      <main className="container" style={{ marginTop: '32px' }}>
        <div className="card">
          <h2>Виріб не знайдено</h2>
          <p>Схоже, такого десерту немає в різдвяному каталозі.</p>
          <Link to="/" className="btn-secondary">
            Повернутися до каталогу
          </Link>
        </div>
      </main>
    );
  }

  const currentOption =
    dessert.options.find((opt) => opt.id === selectedOptionId) ??
    dessert.options[0];

  return (
    <main
      className="container"
      style={{ marginTop: '24px', marginBottom: '40px' }}
    >
      <Link to="/" className="btn-secondary" style={{ marginBottom: '16px' }}>
        ← Назад до каталогу
      </Link>

      <article className="card" style={{ maxWidth: '720px' }}>
        {dessert.photoInProgress ? (
          <div className="card-placeholder" style={{ height: '260px' }}>
            <span>Фото в дорозі</span>
            <small>Кожен набір — індивідуальний зі смаками, якими хочете</small>
          </div>
        ) : (
          <img
            src={dessert.imageUrl}
            alt={dessert.title}
            className="card-image"
            style={{ height: '300px' }}
          />
        )}

        <h2 style={{ margin: '12px 0 6px' }}>{dessert.title}</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          {dessert.description}
        </p>

        {dessert.flavors && (
          <div>
            <h3>Доступні смаки / склад:</h3>
            <div className="flavors">
              {dessert.flavors.map((flavor) => (
                <span key={flavor} className="badge">
                  {flavor}
                </span>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            marginTop: '12px',
          }}
        >
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>Оберіть вагу або набір:</span>
            <select
              className="select"
              value={currentOption.id}
              onChange={(e) => setSelectedOptionId(e.target.value)}
            >
              {dessert.options.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label} — {opt.price} грн
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="btn"
            onClick={() => onSelectOption(dessert, currentOption)}
          >
            Додати до замовлення ({currentOption.price} грн)
          </button>
        </div>
      </article>
    </main>
  );
}
