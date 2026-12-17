import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_BOOKED_DATES } from '../data/booking';
import { INITIAL_REVIEWS } from '../data/reviews';
import type { Dessert, DessertOption } from '../data/desserts';
import type { BookingRecord, OrderState } from '../types/order';
import type { Review } from '../types/review';

interface OrderStore extends OrderState {
  addItem: (dessert: Dessert, option: DessertOption) => void;
  removeItem: (key: string) => void;
  confirmBooking: (booking: BookingRecord) => void;
  addReview: (review: Review) => void;
}

const STORAGE_KEY = 'yummy_bakery_store';

function normalizeBookings(rawBookings: unknown): BookingRecord[] {
  if (!Array.isArray(rawBookings)) {
    return [];
  }

  return rawBookings.map((raw: unknown) => {
    const booking = raw as Omit<
      BookingRecord,
      'deliveryMethod' | 'pickupSlot' | 'paymentType'
    > &
      Partial<
        Pick<BookingRecord, 'deliveryMethod' | 'pickupSlot' | 'paymentType'>
      >;

    return {
      ...booking,
      deliveryMethod: booking.deliveryMethod ?? 'pickup',
      pickupSlot: booking.pickupSlot ?? '10:00-12:00',
      paymentType: booking.paymentType ?? 'deposit',
    };
  });
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      items: [],
      bookings: [],
      bookedDates: { ...INITIAL_BOOKED_DATES },
      reviews: INITIAL_REVIEWS,

      addItem: (dessert, option) =>
        set((state) => ({
          items: [
            ...state.items,
            {
              key: `${dessert.id}-${option.id}-${Date.now()}`,
              dessertId: dessert.id,
              title: dessert.title,
              optionLabel: option.label,
              price: option.price,
            },
          ],
        })),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),

      confirmBooking: (booking) =>
        set((state) => {
          const date = booking.pickupDate;
          return {
            items: [],
            bookings: [booking, ...state.bookings],
            bookedDates: {
              ...state.bookedDates,
              [date]: (state.bookedDates[date] ?? 0) + 1,
            },
          };
        }),

      addReview: (review) =>
        set((state) => ({
          reviews: [review, ...state.reviews],
        })),
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({
        items: state.items,
        bookings: state.bookings,
        bookedDates: state.bookedDates,
        reviews: state.reviews,
      }),
      merge: (persistedState, currentState) => {
        const parsed = (persistedState ?? {}) as Partial<OrderState>;

        return {
          ...currentState,
          items: Array.isArray(parsed.items) ? parsed.items : [],
          bookings: normalizeBookings(parsed.bookings),
          bookedDates: {
            ...INITIAL_BOOKED_DATES,
            ...(parsed.bookedDates ?? {}),
          },
          reviews:
            Array.isArray(parsed.reviews) && parsed.reviews.length > 0
              ? parsed.reviews
              : INITIAL_REVIEWS,
        };
      },
    }
  )
);
