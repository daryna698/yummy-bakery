import { z } from 'zod';
import { getTodayIso } from '../data/booking';

export const bookingSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(2, 'Введіть ім’я (щонайменше 2 символи).')
      .max(60, 'Ім’я занадто довге.'),
    phone: z
      .string()
      .trim()
      .min(1, 'Вкажіть номер телефону для Telegram або Viber.')
      .refine(
        (value) => /^(\+?380|0)\d{9}$/.test(value.replace(/[\s()-]/g, '')),
        'Введіть коректний український номер (напр. +380 68 316-51-94).'
      ),
    deliveryMethod: z.enum(['pickup', 'taxi']),
    district: z.string().trim(),
    pickupDate: z
      .string()
      .min(1, 'Оберіть бажану дату отримання.')
      .refine(
        (value) => value >= getTodayIso(),
        'Дата отримання не може бути в минулому.'
      ),
    pickupSlot: z.enum(['10:00-12:00', '18:00-21:00']),
    paymentType: z.enum(['deposit', 'full']),
    comment: z
      .string()
      .trim()
      .max(300, 'Коментар не має перевищувати 300 символів.'),
  })
  .superRefine((values, ctx) => {
    if (values.deliveryMethod === 'taxi' && values.district.length < 2) {
      ctx.addIssue({
        code: 'custom',
        path: ['district'],
        message: 'Вкажіть адресу або район Львова для доставки таксі.',
      });
    }
  });

export type BookingFormValues = z.infer<typeof bookingSchema>;
