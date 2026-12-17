import { z } from 'zod';

export const reviewSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(2, 'Введіть ваше ім’я (щонайменше 2 символи).')
    .max(50, 'Ім’я занадто довге.'),
  productTitle: z.string().trim().min(1, 'Оберіть виріб.'),
  rating: z.enum(['1', '2', '3', '4', '5']),
  text: z
    .string()
    .trim()
    .min(10, 'Напишіть короткий відгук (щонайменше 10 символів).')
    .max(500, 'Відгук не має перевищувати 500 символів.'),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
