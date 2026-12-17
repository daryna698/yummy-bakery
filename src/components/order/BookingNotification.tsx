import { Link } from 'react-router';
import { formatDisplayDate } from '../../data/booking';
import { BAKERY_PHONE } from '../../data/desserts';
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
    return (
      <StatusBanner
        variant="success"
        title={`Замовлення підтверджено! № ${notification.booking.id}`}
      >
        <p className="banner-text">
          Дату{' '}
          <strong>{formatDisplayDate(notification.booking.pickupDate)}</strong>{' '}
          заброньовано для <strong>{notification.booking.customerName}</strong>{' '}
          на суму <strong>{notification.booking.totalPrice} грн</strong>.
        </p>
        <p className="banner-text">
          Для узгодження деталей та часу видачі у Львові телефонуйте:{' '}
          <a
            href={`tel:${BAKERY_PHONE.replace(/[^+\d]/g, '')}`}
            className="link-inline"
          >
            {BAKERY_PHONE}
          </a>
        </p>
        <Link to="/" className="btn-secondary">
          Повернутися до каталогу
        </Link>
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
