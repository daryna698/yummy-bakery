import { Link } from 'react-router';
import {
  formatDisplayDate,
  getDeliveryLabel,
  getPaymentLabel,
  getPickupSlotLabel,
} from '../../data/booking';
import {
  BAKERY_PHONE,
  BAKERY_TELEGRAM,
  BAKERY_VIBER,
} from '../../data/desserts';
import type { BookingNotificationState } from '../../types/order';
import { StatusBanner } from '../ui/StatusBanner';

interface BookingNotificationProps {
  notification: BookingNotificationState;
  onPickDate: (dateIso: string) => void;
}

export function BookingNotification({
  notification,
  onPickDate,
}: BookingNotificationProps) {
  if (notification.type === 'confirmed') {
    const { booking } = notification;
    return (
      <StatusBanner
        variant="success"
        title={`Заявку підтверджено! № ${booking.id}`}
      >
        <p className="banner-text">
          Дату <strong>{formatDisplayDate(booking.pickupDate)}</strong> (
          {getPickupSlotLabel(booking.pickupSlot)}) заброньовано для{' '}
          <strong>{booking.customerName}</strong> на суму{' '}
          <strong>{booking.totalPrice} грн</strong>.
        </p>
        <p className="banner-text">
          {getDeliveryLabel(booking.deliveryMethod)} ({booking.district}) •
          Оплата: <strong>{getPaymentLabel(booking.paymentType)}</strong>.
        </p>
        <p className="banner-text">
          Для узгодження декору та внесення завдатку напишіть у{' '}
          <strong>Telegram або Viber</strong> на <strong>{BAKERY_PHONE}</strong>{' '}
          (по телефону замовлення не приймаються).
        </p>
        <div className="banner-actions">
          <a
            href={BAKERY_TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Telegram
          </a>
          <a href={BAKERY_VIBER} className="btn-secondary">
            Viber
          </a>
          <Link to="/" className="btn-secondary">
            До каталогу
          </Link>
        </div>
      </StatusBanner>
    );
  }

  if (notification.type === 'rejected') {
    return (
      <StatusBanner
        variant="warning"
        title="На обрану дату замовлення недоступні"
        message={notification.message}
      >
        {notification.suggestedDates.length > 0 && (
          <div className="banner-actions">
            {notification.suggestedDates.map((dateIso) => (
              <button
                key={dateIso}
                type="button"
                className="btn-secondary"
                onClick={() => onPickDate(dateIso)}
              >
                Обрати {formatDisplayDate(dateIso)}
              </button>
            ))}
          </div>
        )}
      </StatusBanner>
    );
  }

  return <StatusBanner variant="error" message={notification.message} />;
}
