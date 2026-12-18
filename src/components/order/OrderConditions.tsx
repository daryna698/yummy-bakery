import { memo } from 'react';
import { PICKUP_LOCATION, PICKUP_SLOTS } from '../../data/booking';
import {
  BAKERY_PHONE,
  BAKERY_TELEGRAM,
  BAKERY_VIBER,
} from '../../data/desserts';

export const OrderConditions = memo(function OrderConditions() {
  return (
    <section
      className="conditions-grid"
      aria-label="Умови замовлення та видачі"
    >
      <article className="card">
        <h2 className="section-title">Як замовити?</h2>
        <ol className="conditions-list">
          <li>
            Пишемо в особисті повідомлення, Telegram або Viber:{' '}
            <strong>{BAKERY_PHONE}</strong>.
          </li>
          <li>Обираємо смак, вагу, декор, дату та місце видачі.</li>
          <li>Вносимо завдаток або повну оплату.</li>
          <li>Готово — дату заброньовано!</li>
        </ol>
        <p className="conditions-note">
          По телефону замовлення не приймаються — лише в повідомленнях.
        </p>
        <div className="messenger-links">
          <a
            href={BAKERY_TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Написати в Telegram
          </a>
          <a href={BAKERY_VIBER} className="btn-secondary">
            Написати у Viber
          </a>
        </div>
      </article>

      <article className="card">
        <h2 className="section-title">Видача та доставка</h2>
        <ul className="conditions-list">
          <li>
            <strong>Час видачі:</strong>{' '}
            {PICKUP_SLOTS.map((slot) => slot.label).join(' та ')}.
          </li>
          <li>
            <strong>Упакування:</strong> фірмове упакування у подарунковому
            стилі.
          </li>
          <li>
            <strong>Отримання:</strong> доставка таксі або самовивіз.
          </li>
          <li>
            <strong>Адреса самовивозу:</strong> {PICKUP_LOCATION}.
          </li>
        </ul>
      </article>
    </section>
  );
});
