import { memo } from 'react';
import {
  formatDisplayDate,
  getDeliveryLabel,
  getPaymentLabel,
  getPickupSlotLabel,
} from '../../data/booking';
import type { BookingRecord } from '../../types/order';

interface ConfirmedBookingsListProps {
  bookings: BookingRecord[];
}

export const ConfirmedBookingsList = memo(function ConfirmedBookingsList({
  bookings,
}: ConfirmedBookingsListProps) {
  return (
    <section
      className="card confirmed-section"
      aria-label="Підтверджені заявки"
    >
      <h2 className="section-title">Ваші підтверджені заявки</h2>
      <ul className="order-list">
        {bookings.map((booking) => (
          <li key={booking.id} className="order-item">
            <div>
              <strong>{booking.id}</strong> —{' '}
              {formatDisplayDate(booking.pickupDate)} (
              {getPickupSlotLabel(booking.pickupSlot)})
              <div className="field-hint">
                {booking.customerName} •{' '}
                {getDeliveryLabel(booking.deliveryMethod)} ({booking.district})
                • {getPaymentLabel(booking.paymentType)} •{' '}
                {booking.items.length} поз. на {booking.totalPrice} грн
              </div>
            </div>
            <span className="badge">Підтверджено</span>
          </li>
        ))}
      </ul>
    </section>
  );
});
