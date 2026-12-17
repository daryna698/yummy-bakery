import { Link } from 'react-router';
import { BAKERY_PHONE } from '../data/desserts';
import type { SelectedItem } from '../types/order';

interface OrderPageProps {
  items: SelectedItem[];
  onRemoveItem: (key: string) => void;
}

export function OrderPage({ items, onRemoveItem }: OrderPageProps) {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main
      className="container"
      style={{ marginTop: '24px', marginBottom: '40px' }}
    >
      <h2>Оформлення різдвяного замовлення</h2>

      {items.length === 0 ? (
        <div className="card">
          <p>Ви ще не обрали жодного пляцка чи набору.</p>
          <Link to="/" className="btn-secondary">
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div className="card" style={{ maxWidth: '720px' }}>
          <h3>Обрані позиції:</h3>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gap: '10px',
            }}
          >
            {items.map((item) => (
              <li
                key={item.key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-page)',
                }}
              >
                <span>
                  <strong>{item.title}</strong> ({item.optionLabel}) —{' '}
                  {item.price} грн
                </span>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onRemoveItem(item.key)}
                >
                  Видалити
                </button>
              </li>
            ))}
          </ul>

          <p
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              margin: '12px 0 4px',
            }}
          >
            Разом: {totalPrice} грн
          </p>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Для швидкого узгодження деталей у Львові телефонуйте:{' '}
            <strong>{BAKERY_PHONE}</strong>
          </p>
        </div>
      )}
    </main>
  );
}
