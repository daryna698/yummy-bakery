import { useEffect, useReducer, type ReactNode } from 'react';
import { INITIAL_BOOKED_DATES } from '../data/booking';
import type { Dessert, DessertOption } from '../data/desserts';
import type { BookingRecord, OrderAction, OrderState } from '../types/order';
import { OrderContext } from './orderContext';

const STORAGE_KEY = 'yummy_bakery_order_state';

function loadInitialState(): OrderState {
  const fallback: OrderState = {
    items: [],
    bookings: [],
    bookedDates: { ...INITIAL_BOOKED_DATES },
  };

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return fallback;
    }

    const parsed = JSON.parse(saved) as Partial<OrderState>;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      bookedDates: {
        ...INITIAL_BOOKED_DATES,
        ...(parsed.bookedDates ?? {}),
      },
    };
  } catch {
    return fallback;
  }
}

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.key !== action.payload),
      };

    case 'CONFIRM_BOOKING': {
      const date = action.payload.pickupDate;
      return {
        items: [],
        bookings: [action.payload, ...state.bookings],
        bookedDates: {
          ...state.bookedDates,
          [date]: (state.bookedDates[date] ?? 0) + 1,
        },
      };
    }
  }
}

interface OrderProviderProps {
  children: ReactNode;
}

export function OrderProvider({ children }: OrderProviderProps) {
  const [state, dispatch] = useReducer(
    orderReducer,
    undefined,
    loadInitialState
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.title =
      state.items.length > 0
        ? `Yummy Bakery (${state.items.length}) — Різдвяний каталог`
        : 'Yummy Bakery — Різдвяний каталог солодощів';
  }, [state]);

  function addItem(dessert: Dessert, option: DessertOption) {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        key: `${dessert.id}-${option.id}-${Date.now()}`,
        dessertId: dessert.id,
        title: dessert.title,
        optionLabel: option.label,
        price: option.price,
      },
    });
  }

  function removeItem(key: string) {
    dispatch({ type: 'REMOVE_ITEM', payload: key });
  }

  function confirmBooking(booking: BookingRecord) {
    dispatch({ type: 'CONFIRM_BOOKING', payload: booking });
  }

  return (
    <OrderContext.Provider
      value={{
        items: state.items,
        bookings: state.bookings,
        bookedDates: state.bookedDates,
        addItem,
        removeItem,
        confirmBooking,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
