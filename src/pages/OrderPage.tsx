import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { isAbortError, submitBooking } from '../api/bakeryApi';
import {
  formatDisplayDate,
  getTodayIso,
  MAX_ORDERS_PER_DAY,
} from '../data/booking';
import { BAKERY_PHONE } from '../data/desserts';
import { useDateAvailability } from '../hooks/useDateAvailability';
import { useOrder } from '../hooks/useOrder';
import {
  bookingSchema,
  type BookingFormValues,
} from '../schemas/bookingSchema';
import type { BookingRecord } from '../types/order';

type NotificationState =
  | { type: 'confirmed'; booking: BookingRecord }
  | {
      type: 'rejected';
      date: string;
      message: string;
      suggestedDates: string[];
    }
  | { type: 'error'; message: string };

export function OrderPage() {
  const { items, bookings, bookedDates, removeItem, confirmBooking } =
    useOrder();
  const [notification, setNotification] = useState<NotificationState | null>(
    null
  );
  const abortControllerRef = useRef<AbortController | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: '',
      phone: '',
      district: '',
      pickupDate: '',
      comment: '',
    },
  });

  const watchedDate = useWatch({ control, name: 'pickupDate' }) ?? '';
  const availability = useDateAvailability(watchedDate);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const busyDates = Object.entries(bookedDates)
    .filter(([, count]) => count >= MAX_ORDERS_PER_DAY)
    .map(([date]) => date)
    .sort();

  function handlePickSuggestedDate(dateIso: string) {
    setValue('pickupDate', dateIso, {
      shouldValidate: true,
      shouldDirty: true,
    });
    setNotification(null);
  }

  async function onSubmit(values: BookingFormValues) {
    setNotification(null);

    if (availability.status === 'full') {
      setNotification({
        type: 'rejected',
        date: values.pickupDate,
        message: availability.message,
        suggestedDates: availability.suggestedDates,
      });
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const booking = await submitBooking(
        {
          customerName: values.customerName,
          phone: values.phone,
          district: values.district,
          pickupDate: values.pickupDate,
          comment: values.comment,
          items,
          totalPrice,
        },
        controller.signal
      );

      confirmBooking(booking);
      reset();
      setNotification({ type: 'confirmed', booking });
    } catch (err: unknown) {
      if (isAbortError(err)) {
        return;
      }
      const message =
        err instanceof Error
          ? err.message
          : 'Сталася помилка сервера під час оформлення замовлення.';
      setNotification({ type: 'error', message });
    }
  }

  const dateDescriptionIds = [
    'pickupDate-status',
    errors.pickupDate ? 'pickupDate-error' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <main
      className="container"
      style={{ marginTop: '24px', marginBottom: '40px' }}
    >
      <h2>Оформлення різдвяного замовлення</h2>

      {notification?.type === 'confirmed' && (
        <div
          className="state-box state-box-success"
          role="status"
          aria-live="polite"
        >
          <h3 style={{ margin: 0 }}>
            Замовлення підтверджено! № {notification.booking.id}
          </h3>
          <p style={{ margin: 0 }}>
            Дату{' '}
            <strong>
              {formatDisplayDate(notification.booking.pickupDate)}
            </strong>{' '}
            заброньовано для{' '}
            <strong>{notification.booking.customerName}</strong> на суму{' '}
            <strong>{notification.booking.totalPrice} грн</strong>.
          </p>
          <p style={{ margin: 0 }}>
            Для узгодження деталей та часу видачі у Львові телефонуйте:{' '}
            <a
              href={`tel:${BAKERY_PHONE.replace(/[^+\d]/g, '')}`}
              style={{ color: 'inherit', fontWeight: 700 }}
            >
              {BAKERY_PHONE}
            </a>
          </p>
          <Link to="/" className="btn-secondary">
            Повернутися до каталогу
          </Link>
        </div>
      )}

      {notification?.type === 'rejected' && (
        <div className="state-box state-box-warning" role="alert">
          <h3 style={{ margin: 0 }}>На обрану дату замовлення недоступні</h3>
          <p style={{ margin: 0 }}>{notification.message}</p>
          {notification.suggestedDates.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {notification.suggestedDates.map((dateIso) => (
                <button
                  key={dateIso}
                  type="button"
                  className="btn-secondary"
                  onClick={() => handlePickSuggestedDate(dateIso)}
                >
                  Обрати {formatDisplayDate(dateIso)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {notification?.type === 'error' && (
        <div className="state-box state-box-error" role="alert">
          <p style={{ margin: 0, fontWeight: 600 }}>{notification.message}</p>
        </div>
      )}

      {items.length === 0 ? (
        <div className="card" style={{ maxWidth: '720px' }}>
          <p style={{ marginTop: 0 }}>
            {notification?.type === 'confirmed'
              ? 'Кошик очищено. Ви можете обрати додаткові солодощі з каталогу.'
              : 'Ви ще не обрали жодного пляцка чи набору.'}
          </p>
          <Link to="/" className="btn-secondary" style={{ maxWidth: '240px' }}>
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px', maxWidth: '720px' }}>
          <section className="card" aria-label="Обрані позиції">
            <h3 style={{ margin: 0 }}>Обрані позиції</h3>
            <ul className="order-list">
              {items.map((item) => (
                <li key={item.key} className="order-item">
                  <span>
                    <strong>{item.title}</strong> ({item.optionLabel}) —{' '}
                    {item.price} грн
                  </span>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => removeItem(item.key)}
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
                margin: '4px 0 0',
              }}
            >
              Разом: {totalPrice} грн
            </p>
          </section>

          <section className="card" aria-label="Дані для бронювання">
            <h3 style={{ margin: 0 }}>Бронювання дати у Львові</h3>
            {busyDates.length > 0 && (
              <p className="field-hint">
                Заповнені дати зараз:{' '}
                <strong>{busyDates.map(formatDisplayDate).join(', ')}</strong>.
                Для узгодження термінових замовлень телефонуйте:{' '}
                <strong>{BAKERY_PHONE}</strong>.
              </p>
            )}

            <form
              className="form-stack"
              onSubmit={(event) => {
                void handleSubmit(onSubmit)(event);
              }}
              noValidate
            >
              <div className="field">
                <label htmlFor="customerName" className="field-label">
                  Ваше ім’я
                </label>
                <input
                  id="customerName"
                  type="text"
                  autoComplete="name"
                  className={`field-input ${errors.customerName ? 'field-input-error' : ''}`}
                  aria-invalid={Boolean(errors.customerName)}
                  aria-describedby={
                    errors.customerName ? 'customerName-error' : undefined
                  }
                  placeholder="Наприклад, Олена"
                  {...register('customerName')}
                />
                {errors.customerName && (
                  <p
                    id="customerName-error"
                    className="field-error"
                    role="alert"
                  >
                    {errors.customerName.message}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="phone" className="field-label">
                  Номер телефону
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  className={`field-input ${errors.phone ? 'field-input-error' : ''}`}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  placeholder="+380 67 000-00-00"
                  {...register('phone')}
                />
                {errors.phone && (
                  <p id="phone-error" className="field-error" role="alert">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="district" className="field-label">
                  Район Львова або самовивіз
                </label>
                <input
                  id="district"
                  type="text"
                  className={`field-input ${errors.district ? 'field-input-error' : ''}`}
                  aria-invalid={Boolean(errors.district)}
                  aria-describedby={
                    errors.district ? 'district-error' : undefined
                  }
                  placeholder="Наприклад, Сихів або самовивіз із центру"
                  {...register('district')}
                />
                {errors.district && (
                  <p id="district-error" className="field-error" role="alert">
                    {errors.district.message}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="pickupDate" className="field-label">
                  Бажана дата отримання
                </label>
                <input
                  id="pickupDate"
                  type="date"
                  min={getTodayIso()}
                  className={`field-input ${errors.pickupDate ? 'field-input-error' : ''}`}
                  aria-invalid={Boolean(errors.pickupDate)}
                  aria-describedby={dateDescriptionIds || undefined}
                  {...register('pickupDate')}
                />
                <p
                  id="pickupDate-status"
                  className={`field-hint ${
                    availability.status === 'available'
                      ? 'field-hint-available'
                      : availability.status === 'full' ||
                          availability.status === 'past'
                        ? 'field-hint-full'
                        : ''
                  }`}
                >
                  {availability.message}
                </p>
                {availability.status === 'full' &&
                  availability.suggestedDates.length > 0 && (
                    <div
                      style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                    >
                      {availability.suggestedDates.map((dateIso) => (
                        <button
                          key={dateIso}
                          type="button"
                          className="btn-secondary"
                          onClick={() => handlePickSuggestedDate(dateIso)}
                        >
                          {formatDisplayDate(dateIso)}
                        </button>
                      ))}
                    </div>
                  )}
                {errors.pickupDate && (
                  <p id="pickupDate-error" className="field-error" role="alert">
                    {errors.pickupDate.message}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="comment" className="field-label">
                  Коментар або бажані смаки (необов’язково)
                </label>
                <textarea
                  id="comment"
                  rows={3}
                  className={`field-input ${errors.comment ? 'field-input-error' : ''}`}
                  aria-invalid={Boolean(errors.comment)}
                  aria-describedby={
                    errors.comment ? 'comment-error' : undefined
                  }
                  placeholder="Наприклад, для набору «Картопля» обрати фісташку й чорний ліс"
                  {...register('comment')}
                />
                {errors.comment && (
                  <p id="comment-error" className="field-error" role="alert">
                    {errors.comment.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn" disabled={isSubmitting}>
                {isSubmitting
                  ? 'Перевіряємо та надсилаємо...'
                  : `Перевірити дату й забронювати (${totalPrice} грн)`}
              </button>
            </form>
          </section>
        </div>
      )}

      {bookings.length > 0 && (
        <section
          className="card"
          style={{ maxWidth: '720px', marginTop: '24px' }}
          aria-label="Підтверджені заявки"
        >
          <h3 style={{ margin: 0 }}>Ваші підтверджені заявки</h3>
          <ul className="order-list">
            {bookings.map((booking) => (
              <li key={booking.id} className="order-item">
                <div>
                  <strong>{booking.id}</strong> —{' '}
                  {formatDisplayDate(booking.pickupDate)} ({booking.district})
                  <div className="field-hint">
                    {booking.customerName}, {booking.items.length} поз. на{' '}
                    {booking.totalPrice} грн
                  </div>
                </div>
                <span className="badge">Підтверджено</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
