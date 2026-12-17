import { createContext } from 'react';
import type { Dessert, DessertOption } from '../data/desserts';
import type { BookingRecord, OrderState } from '../types/order';

export interface OrderContextValue {
  items: OrderState['items'];
  bookings: OrderState['bookings'];
  bookedDates: OrderState['bookedDates'];
  addItem: (dessert: Dessert, option: DessertOption) => void;
  removeItem: (key: string) => void;
  confirmBooking: (booking: BookingRecord) => void;
}

export const OrderContext = createContext<OrderContextValue | null>(null);
