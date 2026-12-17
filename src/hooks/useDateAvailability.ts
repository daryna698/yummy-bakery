import { useMemo } from 'react';
import {
  formatDisplayDate,
  getNextAvailableDates,
  getTodayIso,
  MAX_ORDERS_PER_DAY,
} from '../data/booking';
import type { DateAvailability } from '../types/order';
import { useOrderStore } from '../store/useOrderStore';

function formatSpots(count: number): string {
  if (count === 1) {
    return '1 місце';
  }
  if (count >= 2 && count <= 4) {
    return `${count} місця`;
  }
  return `${count} місць`;
}

export function useDateAvailability(selectedDate: string): DateAvailability {
  const bookedDates = useOrderStore((state) => state.bookedDates);
  return useMemo(() => {
    if (!selectedDate) {
      return {
        status: 'empty',
        bookedCount: 0,
        remainingSpots: MAX_ORDERS_PER_DAY,
        maxOrders: MAX_ORDERS_PER_DAY,
        message: 'Оберіть бажану дату отримання, щоб перевірити вільні місця.',
        suggestedDates: [],
      };
    }

    const todayIso = getTodayIso();
    if (selectedDate < todayIso) {
      return {
        status: 'past',
        bookedCount: 0,
        remainingSpots: 0,
        maxOrders: MAX_ORDERS_PER_DAY,
        message: 'Ця дата вже минула. Оберіть сьогоднішню або майбутню дату.',
        suggestedDates: getNextAvailableDates(todayIso, bookedDates),
      };
    }

    const bookedCount = bookedDates[selectedDate] ?? 0;
    const remainingSpots = Math.max(0, MAX_ORDERS_PER_DAY - bookedCount);

    if (remainingSpots === 0) {
      return {
        status: 'full',
        bookedCount,
        remainingSpots: 0,
        maxOrders: MAX_ORDERS_PER_DAY,
        message: `На ${formatDisplayDate(selectedDate)} ліміт замовлень заповнено (${bookedCount}/${MAX_ORDERS_PER_DAY}). Оберіть інший день.`,
        suggestedDates: getNextAvailableDates(selectedDate, bookedDates),
      };
    }

    return {
      status: 'available',
      bookedCount,
      remainingSpots,
      maxOrders: MAX_ORDERS_PER_DAY,
      message: `Дата ${formatDisplayDate(selectedDate)} вільна — залишилося ${formatSpots(remainingSpots)} з ${MAX_ORDERS_PER_DAY}.`,
      suggestedDates: [],
    };
  }, [selectedDate, bookedDates]);
}
