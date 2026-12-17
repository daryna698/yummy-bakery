import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { isAbortError, submitReview } from '../../api/bakeryApi';
import { INITIAL_DESSERTS } from '../../data/desserts';
import { useOrderStore } from '../../store/useOrderStore';
import {
  reviewSchema,
  type ReviewFormValues,
} from '../../schemas/reviewSchema';
import { FormField } from '../ui/FormField';
import { StatusBanner } from '../ui/StatusBanner';

const PRODUCT_CHOICES = [
  ...INITIAL_DESSERTS.map((item) => item.title),
  'Індивідуальний тортик / чизкейк',
];

type ReviewStatus =
  { type: 'success'; message: string } | { type: 'error'; message: string };

export function ReviewForm() {
  const addReview = useOrderStore((state) => state.addReview);
  const [status, setStatus] = useState<ReviewStatus | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      authorName: '',
      productTitle: PRODUCT_CHOICES[0],
      rating: '5',
      text: '',
    },
  });

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  async function onSubmit(values: ReviewFormValues) {
    setStatus(null);
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const created = await submitReview(
        {
          authorName: values.authorName,
          productTitle: values.productTitle,
          rating: Number(values.rating),
          text: values.text,
        },
        controller.signal
      );

      addReview(created);
      reset();
      setStatus({
        type: 'success',
        message: 'Дякуємо! Ваш відгук успішно опубліковано на сайті.',
      });
    } catch (err: unknown) {
      if (isAbortError(err)) {
        return;
      }
      const message =
        err instanceof Error
          ? err.message
          : 'Не вдалося надіслати відгук. Спробуйте ще раз.';
      setStatus({ type: 'error', message });
    }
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

        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting ? 'Публікуємо...' : 'Опублікувати відгук'}
        </button>
      </form>
    </section>
  );
}
