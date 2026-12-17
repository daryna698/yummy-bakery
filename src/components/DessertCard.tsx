import { useState } from 'react';
import { Link } from 'react-router';
import type { Dessert, DessertOption } from '../data/desserts';

interface DessertCardProps {
  dessert: Dessert;
  onSelectOption: (dessert: Dessert, option: DessertOption) => void;
}

export function DessertCard({ dessert, onSelectOption }: DessertCardProps) {
  const [selectedOptionId, setSelectedOptionId] = useState(
    dessert.options[0].id
  );

  const currentOption =
    dessert.options.find((opt) => opt.id === selectedOptionId) ??
    dessert.options[0];

  return (
    <article className="card">
      <div>
        {dessert.photoInProgress ? (
          <div className="card-placeholder">
            <span>Фото в дорозі</span>
            <small>Індивідуальний набір зі смаками на ваш вибір</small>
          </div>
        ) : (
          <img
            src={dessert.imageUrl}
            alt={dessert.title}
            className="card-image"
            loading="lazy"
          />
        )}

        <h2 style={{ margin: '12px 0 6px', fontSize: '1.2rem' }}>
          {dessert.title}
        </h2>
        <p
          style={{
            margin: '0 0 10px',
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
          }}
        >
          {dessert.description}
        </p>

        {dessert.flavors && (
          <div className="flavors" aria-label="Доступні смаки">
            {dessert.flavors.map((flavor) => (
              <span key={flavor} className="badge">
                {flavor}
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          marginTop: '8px',
        }}
      >
        <label
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>Варіант:</span>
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

        <Link to={`/desserts/${dessert.id}`} className="btn-secondary">
          Детальніше про виріб
        </Link>
      </div>
    </article>
  );
}
