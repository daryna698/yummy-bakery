import { z } from 'zod';
import { getTodayIso } from '../data/booking';

export const bookingSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Введіть ім’я (щонайменше 2 символи).')
    .max(60, 'Ім’я занадто довге.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Вкажіть номер телефону для зв’язку.')
    .refine(
      (value) => /^(\+?380|0)\d{9}$/.test(value.replace(/[\s()-]/g, '')),
      'Введіть коректний український номер (напр. +380 67 482-19-35).'
    ),
  district: z
    .string()
    .trim()
    .min(2, 'Вкажіть район Львова або спосіб отримання.'),
  pickupDate: z
    .string()
    .min(1, 'Оберіть бажану дату отримання.')
    .refine(
      (value) => value >= getTodayIso(),
      'Дата отримання не може бути в минулому.'
    ),
  comment: z
    .string()
    .trim()
    .max(300, 'Коментар не має перевищувати 300 символів.'),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
