export const MAX_ORDERS_PER_DAY = 3;

export const INITIAL_BOOKED_DATES: Record<string, number> = {
  '2026-12-24': 3,
  '2026-12-25': 2,
  '2026-12-30': 2,
  '2026-12-31': 3,
};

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
