import type { FormEventHandler } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import {
  DELIVERY_OPTIONS,
  formatDisplayDate,
  getTodayIso,
  PAYMENT_OPTIONS,
  PICKUP_LOCATION,
  PICKUP_SLOTS,
} from '../../data/booking';
import { BAKERY_PHONE } from '../../data/desserts';
import type { BookingFormValues } from '../../schemas/bookingSchema';
import type { DateAvailability, DeliveryMethod } from '../../types/order';
import { FormField } from '../ui/FormField';

interface BookingFormProps {
  register: UseFormRegister<BookingFormValues>;
  errors: FieldErrors<BookingFormValues>;
  isSubmitting: boolean;
  availability: DateAvailability;
  deliveryMethod: DeliveryMethod;
  busyDates: string[];
  totalPrice: number;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onPickSuggestedDate: (dateIso: string) => void;
}

export function BookingForm({
  register,
  errors,
  isSubmitting,
  availability,
  deliveryMethod,
  busyDates,
  totalPrice,
  onSubmit,
  onPickSuggestedDate,
}: BookingFormProps) {
  const dateHintVariant =
    availability.status === 'available'
      ? 'available'
      : availability.status === 'full' || availability.status === 'past'
        ? 'full'
        : 'default';

  const dateDescribedBy = [
    'pickupDate-hint',
    errors.pickupDate ? 'pickupDate-error' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className="card" aria-label="Дані для бронювання">
      <h3 className="section-title">Бронювання дати</h3>

      {busyDates.length > 0 && (
        <p className="field-hint">
          Заповнені дати зараз:{' '}
          <strong>{busyDates.map(formatDisplayDate).join(', ')}</strong>. Якщо
          маєте питання — пишіть у Telegram / Viber на{' '}
          <strong>{BAKERY_PHONE}</strong>.
        </p>
      )}

      <form className="form-stack" onSubmit={onSubmit} noValidate>
        <FormField
          id="customerName"
          label="Ваше ім’я"
          error={errors.customerName?.message}
        >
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
        </FormField>

        <FormField
          id="phone"
          label="Номер телефону (для Telegram / Viber)"
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={`field-input ${errors.phone ? 'field-input-error' : ''}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            placeholder="+380 68 000-00-00"
            {...register('phone')}
          />
        </FormField>

        <fieldset className="radio-group">
          <legend className="radio-legend">Спосіб отримання</legend>
          <div className="radio-options">
            {DELIVERY_OPTIONS.map((option) => (
              <label key={option.value} className="radio-option">
                <input
                  type="radio"
                  value={option.value}
                  {...register('deliveryMethod')}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {deliveryMethod === 'pickup' && (
            <p className="field-hint">
              Самовивіз здійснюється за адресою: {PICKUP_LOCATION}.
            </p>
          )}
        </fieldset>

        {deliveryMethod === 'taxi' && (
          <FormField
            id="district"
            label="Адреса або район Львова для таксі"
            error={errors.district?.message}
          >
            <input
              id="district"
              type="text"
              className={`field-input ${errors.district ? 'field-input-error' : ''}`}
              aria-invalid={Boolean(errors.district)}
              aria-describedby={errors.district ? 'district-error' : undefined}
              placeholder="Наприклад, вул. Шевченка або Сихів"
              {...register('district')}
            />
          </FormField>
        )}

        <FormField
          id="pickupDate"
          label="Бажана дата отримання"
          hint={availability.message}
          hintVariant={dateHintVariant}
          error={errors.pickupDate?.message}
        >
          <input
            id="pickupDate"
            type="date"
            min={getTodayIso()}
            className={`field-input ${errors.pickupDate ? 'field-input-error' : ''}`}
            aria-invalid={Boolean(errors.pickupDate)}
            aria-describedby={dateDescribedBy}
            {...register('pickupDate')}
          />
        </FormField>

        {availability.status === 'full' &&
          availability.suggestedDates.length > 0 && (
            <div className="banner-actions">
              {availability.suggestedDates.map((dateIso) => (
                <button
                  key={dateIso}
                  type="button"
                  className="btn-secondary"
                  onClick={() => onPickSuggestedDate(dateIso)}
                >
                  {formatDisplayDate(dateIso)}
                </button>
              ))}
            </div>
          )}

        <fieldset className="radio-group">
          <legend className="radio-legend">Зручний час видачі</legend>
          <div className="radio-options">
            {PICKUP_SLOTS.map((slot) => (
              <label key={slot.value} className="radio-option">
                <input
                  type="radio"
                  value={slot.value}
                  {...register('pickupSlot')}
                />
                <span>{slot.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="radio-group">
          <legend className="radio-legend">Оплата</legend>
          <div className="radio-options">
            {PAYMENT_OPTIONS.map((option) => (
              <label key={option.value} className="radio-option">
                <input
                  type="radio"
                  value={option.value}
                  {...register('paymentType')}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <FormField
          id="comment"
          label="Декор, бажані смаки або коментар (необов’язково)"
          error={errors.comment?.message}
        >
          <textarea
            id="comment"
            rows={3}
            className={`field-input ${errors.comment ? 'field-input-error' : ''}`}
            aria-invalid={Boolean(errors.comment)}
            aria-describedby={errors.comment ? 'comment-error' : undefined}
            placeholder="Наприклад, смаки для набору «Картопля» або побажання до декору"
            {...register('comment')}
          />
        </FormField>

        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting
            ? 'Перевіряємо та надсилаємо...'
            : `Перевірити дату й забронювати (${totalPrice} грн)`}
        </button>
      </form>
    </section>
  );
}
