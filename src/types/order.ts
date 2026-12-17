import type { Review } from './review';

export type DeliveryMethod = 'pickup' | 'taxi';
export type PickupSlot = '10:00-12:00' | '18:00-21:00';
export type PaymentType = 'deposit' | 'full';

export interface SelectedItem {
  key: string;
  dessertId: string;
  title: string;
  optionLabel: string;
  price: number;
}

export interface BookingRequest {
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  district: string;
  pickupDate: string;
  pickupSlot: PickupSlot;
  paymentType: PaymentType;
  comment: string;
  items: SelectedItem[];
  totalPrice: number;
}

export interface BookingRecord extends BookingRequest {
  id: string;
  status: 'confirmed';
  createdAt: string;
}

export type DateAvailabilityStatus = 'empty' | 'past' | 'available' | 'full';

export interface DateAvailability {
  status: DateAvailabilityStatus;
  bookedCount: number;
  remainingSpots: number;
  maxOrders: number;
  message: string;
  suggestedDates: string[];
}

export interface OrderState {
  items: SelectedItem[];
  bookings: BookingRecord[];
  bookedDates: Record<string, number>;
  reviews: Review[];
}

export type OrderAction =
  | { type: 'ADD_ITEM'; payload: SelectedItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CONFIRM_BOOKING'; payload: BookingRecord }
  | { type: 'ADD_REVIEW'; payload: Review };

export type BookingNotificationState =
  | { type: 'confirmed'; booking: BookingRecord }
  | {
      type: 'rejected';
      date: string;
      message: string;
      suggestedDates: string[];
    }
  | { type: 'error'; message: string };
