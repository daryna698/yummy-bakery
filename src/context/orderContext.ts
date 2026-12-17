import { createContext } from 'react';
import type { Dessert, DessertOption } from '../data/desserts';
import type { BookingRecord, OrderState } from '../types/order';
import type { Review } from '../types/review';

export interface OrderContextValue {
  items: OrderState['items'];
  bookings: OrderState['bookings'];
  bookedDates: OrderState['bookedDates'];
  reviews: OrderState['reviews'];
  addItem: (dessert: Dessert, option: DessertOption) => void;
  removeItem: (key: string) => void;
  confirmBooking: (booking: BookingRecord) => void;
  addReview: (review: Review) => void;
}

export const OrderContext = createContext<OrderContextValue | null>(null);
