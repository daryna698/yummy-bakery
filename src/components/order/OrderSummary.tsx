import { memo } from 'react';
import type { SelectedItem } from '../../types/order';

interface OrderSummaryProps {
  items: SelectedItem[];
  totalPrice: number;
  onRemoveItem: (key: string) => void;
}

export const OrderSummary = memo(function OrderSummary({
  items,
  totalPrice,
  onRemoveItem,
}: OrderSummaryProps) {
  return (
    <section className="card" aria-label="Обрані позиції">
      <h2 className="section-title">Обрані позиції</h2>
      <ul className="order-list">
        {items.map((item) => (
          <li key={item.key} className="order-item">
            <span>
              <strong>{item.title}</strong> ({item.optionLabel}) — {item.price}{' '}
              грн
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
      <p className="order-total">Разом: {totalPrice} грн</p>
    </section>
  );
});
