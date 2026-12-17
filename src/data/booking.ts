import type { DeliveryMethod, PaymentType, PickupSlot } from '../types/order';

export const MAX_ORDERS_PER_DAY = 3;
export const PICKUP_LOCATION = 'с. Рясне-Руське';

export const INITIAL_BOOKED_DATES: Record<string, number> = {
  '2026-12-24': 3,
  '2026-12-25': 2,
  '2026-12-30': 2,
  '2026-12-31': 3,
};

export const PICKUP_SLOTS: { value: PickupSlot; label: string }[] = [
  { value: '10:00-12:00', label: '10:00–12:00' },
  { value: '18:00-21:00', label: '18:00–21:00' },
];

export const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string }[] = [
  { value: 'pickup', label: `Самовивіз (${PICKUP_LOCATION})` },
  { value: 'taxi', label: 'Доставка таксі' },
];

export const PAYMENT_OPTIONS: { value: PaymentType; label: string }[] = [
  { value: 'deposit', label: 'Завдаток' },
  { value: 'full', label: 'Повна оплата' },
];

export function getPickupSlotLabel(slot: PickupSlot): string {
  return (
    PICKUP_SLOTS.find((item) => item.value === slot)?.label ?? '10:00–12:00'
  );
}

export function getDeliveryLabel(method: DeliveryMethod): string {
  return (
    DELIVERY_OPTIONS.find((item) => item.value === method)?.label ??
    `Самовивіз (${PICKUP_LOCATION})`
  );
}

export function getPaymentLabel(payment: PaymentType): string {
  return (
    PAYMENT_OPTIONS.find((item) => item.value === payment)?.label ?? 'Завдаток'
  );
}

function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayIso(): string {
  return toIsoDate(new Date());
}

export function formatDisplayDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}

export function getNextAvailableDates(
  fromIso: string,
  bookedDates: Record<string, number>,
  count = 3
): string[] {
  const todayIso = getTodayIso();
  const baseIso =
    !/^\d{4}-\d{2}-\d{2}$/.test(fromIso) || fromIso < todayIso
      ? todayIso
      : fromIso;
  const cursor = parseIsoDate(baseIso);
  const result: string[] = [];

  let attempts = 0;
  while (result.length < count && attempts < 30) {
    const iso = toIsoDate(cursor);
    const bookedCount = bookedDates[iso] ?? 0;

    if (iso !== fromIso && bookedCount < MAX_ORDERS_PER_DAY) {
      result.push(iso);
    }

    cursor.setDate(cursor.getDate() + 1);
    attempts += 1;
  }

  return result;
}
