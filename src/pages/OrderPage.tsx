import { useCallback, useMemo, useState, type FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { submitBooking } from '../api/bakeryApi';
import { queryKeys } from '../api/queryKeys';
import { BookingForm } from '../components/order/BookingForm';
import { BookingNotification } from '../components/order/BookingNotification';
import { ConfirmedBookingsList } from '../components/order/ConfirmedBookingsList';
import { OrderConditions } from '../components/order/OrderConditions';
import { OrderSummary } from '../components/order/OrderSummary';
import { StatusBanner } from '../components/ui/StatusBanner';
import { MAX_ORDERS_PER_DAY, PICKUP_LOCATION } from '../data/booking';
import { useDateAvailability } from '../hooks/useDateAvailability';
import { useOrderStore } from '../store/useOrderStore';
import {
  bookingSchema,
  type BookingFormValues,
} from '../schemas/bookingSchema';
import type {
  BookingNotificationState,
  BookingRecord,
  BookingRequest,
} from '../types/order';

export function OrderPage() {
  const queryClient = useQueryClient();
  const items = useOrderStore((state) => state.items);
  const bookings = useOrderStore((state) => state.bookings);
  const bookedDates = useOrderStore((state) => state.bookedDates);
  const removeItem = useOrderStore((state) => state.removeItem);
  const confirmBooking = useOrderStore((state) => state.confirmBooking);

  const [notification, setNotification] =
    useState<BookingNotificationState | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: '',
      phone: '',
      deliveryMethod: 'pickup',
      district: '',
      pickupDate: '',
      pickupSlot: '10:00-12:00',
      paymentType: 'deposit',
      comment: '',
    },
  });

  const {
    mutate: submitBookingMutation,
    reset: resetBookingMutation,
    isPending: isSubmittingBooking,
  } = useMutation<BookingRecord, Error, BookingRequest>({
    mutationFn: (payload) => submitBooking(payload),
    onSuccess: (booking) => {
      confirmBooking(booking);
      reset();
      setNotification({ type: 'confirmed', booking });
      void queryClient.invalidateQueries({ queryKey: queryKeys.desserts });
    },
    onError: (err) => {
      setNotification({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Сталася помилка сервера під час оформлення замовлення.',
      });
    },
  });

  const watchedDate = useWatch({ control, name: 'pickupDate' }) ?? '';
  const watchedDelivery =
    useWatch({ control, name: 'deliveryMethod' }) ?? 'pickup';
  const availability = useDateAvailability(watchedDate);

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items]
  );

  const busyDates = useMemo(
    () =>
      Object.entries(bookedDates)
        .filter(([, count]) => count >= MAX_ORDERS_PER_DAY)
        .map(([date]) => date)
        .sort(),
    [bookedDates]
  );

  const handlePickSuggestedDate = useCallback(
    (dateIso: string) => {
      setValue('pickupDate', dateIso, {
        shouldValidate: true,
        shouldDirty: true,
      });
      setNotification(null);
      resetBookingMutation();
    },
    [setValue, resetBookingMutation]
  );

  function onSubmit(values: BookingFormValues) {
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

    submitBookingMutation({
      customerName: values.customerName,
      phone: values.phone,
      deliveryMethod: values.deliveryMethod,
      district:
        values.deliveryMethod === 'pickup' ? PICKUP_LOCATION : values.district,
      pickupDate: values.pickupDate,
      pickupSlot: values.pickupSlot,
      paymentType: values.paymentType,
      comment: values.comment,
      items,
      totalPrice,
    });
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(onSubmit)(event);
  }

  return (
    <main id="main-content" tabIndex={-1} className="container page-section">
      <h1 className="page-title">Оформлення замовлення</h1>

      <OrderConditions />

      <div className="order-section-wrapper">
        {notification && (
          <BookingNotification
            notification={notification}
            onPickDate={handlePickSuggestedDate}
          />
        )}

        {items.length === 0 ? (
          <StatusBanner
            className="details-card"
            message={
              notification?.type === 'confirmed'
                ? 'Кошик очищено. Ви можете обрати додаткові солодощі з каталогу.'
                : 'Ви ще не обрали жодного пляцка чи набору.'
            }
          >
            <Link to="/" className="btn-secondary">
              Перейти до каталогу
            </Link>
          </StatusBanner>
        ) : (
          <div className="order-layout">
            <OrderSummary
              items={items}
              totalPrice={totalPrice}
              onRemoveItem={removeItem}
            />
            <BookingForm
              register={register}
              errors={errors}
              isSubmitting={isSubmittingBooking}
              availability={availability}
              deliveryMethod={watchedDelivery}
              busyDates={busyDates}
              totalPrice={totalPrice}
              onSubmit={handleFormSubmit}
              onPickSuggestedDate={handlePickSuggestedDate}
            />
          </div>
        )}
      </div>

      {bookings.length > 0 && <ConfirmedBookingsList bookings={bookings} />}
    </main>
  );
}
