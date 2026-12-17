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
  district: string;
  pickupDate: string;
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
}

export type OrderAction =
  | { type: 'ADD_ITEM'; payload: SelectedItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CONFIRM_BOOKING'; payload: BookingRecord };

export type BookingNotificationState =
  | { type: 'confirmed'; booking: BookingRecord }
  | {
      type: 'rejected';
      date: string;
      message: string;
      suggestedDates: string[];
    }
  | { type: 'error'; message: string };
