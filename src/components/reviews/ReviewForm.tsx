import { useState, type FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { submitReview } from '../../api/bakeryApi';
import { queryKeys } from '../../api/queryKeys';
import { INITIAL_DESSERTS } from '../../data/desserts';
import {
  reviewSchema,
  type ReviewFormValues,
} from '../../schemas/reviewSchema';
import { useOrderStore } from '../../store/useOrderStore';
import type { Review, ReviewRequest } from '../../types/review';
import { FormField } from '../ui/FormField';
import { StatusBanner } from '../ui/StatusBanner';

const PRODUCT_CHOICES = [
  ...INITIAL_DESSERTS.map((item) => item.title),
  'Індивідуальний тортик / чизкейк',
];

type ReviewStatus =
  { type: 'success'; message: string } | { type: 'error'; message: string };

export function ReviewForm() {
  const queryClient = useQueryClient();
  const addReview = useOrderStore((state) => state.addReview);
  const [status, setStatus] = useState<ReviewStatus | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      authorName: '',
      productTitle: PRODUCT_CHOICES[0],
      rating: '5',
      text: '',
    },
  });

  const reviewMutation = useMutation<Review, Error, ReviewRequest>({
    mutationFn: (payload) => submitReview(payload),
    onSuccess: (created) => {
      addReview(created);
      reset();
      setStatus({
        type: 'success',
        message: 'Дякуємо! Ваш відгук успішно опубліковано на сайті.',
      });
      void queryClient.invalidateQueries({ queryKey: queryKeys.desserts });
    },
    onError: (err) => {
      setStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Не вдалося надіслати відгук. Спробуйте ще раз.',
      });
    },
  });

  function onSubmit(values: ReviewFormValues) {
    setStatus(null);
    reviewMutation.mutate({
      authorName: values.authorName,
      productTitle: values.productTitle,
      rating: Number(values.rating),
      text: values.text,
    });
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(onSubmit)(event);
  }

  return (
    <section className="card" aria-label="Залишити відгук">
      <h2 className="section-title">Залишити відгук</h2>
      <p className="card-desc">
        Поділіться враженнями від солодощів Yummy Bakery — ваш відгук одразу
        з’явиться у списку поруч.
      </p>

      {status && (
        <StatusBanner
          variant={status.type === 'success' ? 'success' : 'error'}
          message={status.message}
        />
      )}

      <form className="form-stack" onSubmit={handleFormSubmit} noValidate>
        <FormField
          id="review-author"
          label="Ваше ім’я"
          error={errors.authorName?.message}
        >
          <input
            id="review-author"
            type="text"
            className={`field-input ${errors.authorName ? 'field-input-error' : ''}`}
            aria-invalid={Boolean(errors.authorName)}
            aria-describedby={
              errors.authorName ? 'review-author-error' : undefined
            }
            placeholder="Наприклад, Ірина"
            {...register('authorName')}
          />
        </FormField>

        <FormField
          id="review-product"
          label="Що ви замовляли?"
          error={errors.productTitle?.message}
        >
          <select
            id="review-product"
            className={`field-input ${errors.productTitle ? 'field-input-error' : ''}`}
            aria-invalid={Boolean(errors.productTitle)}
            aria-describedby={
              errors.productTitle ? 'review-product-error' : undefined
            }
            {...register('productTitle')}
          >
            {PRODUCT_CHOICES.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="review-rating"
          label="Оцінка"
          error={errors.rating?.message}
        >
          <select
            id="review-rating"
            aria-describedby={errors.rating ? 'review-rating-error' : undefined}
            className="field-input"
            aria-invalid={Boolean(errors.rating)}
            {...register('rating')}
          >
            <option value="5">5 — Чудово</option>
            <option value="4">4 — Добре</option>
            <option value="3">3 — Нормально</option>
            <option value="2">2 — Є зауваження</option>
            <option value="1">1 — Не сподобалось</option>
          </select>
        </FormField>

        <FormField
          id="review-text"
          label="Ваш відгук"
          error={errors.text?.message}
        >
          <textarea
            id="review-text"
            rows={4}
            className={`field-input ${errors.text ? 'field-input-error' : ''}`}
            aria-invalid={Boolean(errors.text)}
            aria-describedby={errors.text ? 'review-text-error' : undefined}
            placeholder="Розкажіть, що вам сподобалось найбільше..."
            {...register('text')}
          />
        </FormField>

        <button
          type="submit"
          className="btn"
          disabled={reviewMutation.isPending}
        >
          {reviewMutation.isPending ? 'Публікуємо...' : 'Опублікувати відгук'}
        </button>
      </form>
    </section>
  );
}
