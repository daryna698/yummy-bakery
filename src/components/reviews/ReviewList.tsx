import { useMemo } from 'react';
import type { Review } from '../../types/review';
import { StatusBanner } from '../ui/StatusBanner';
import { ReviewCard } from './ReviewCard';

interface ReviewListProps {
  reviews: Review[];
}

export function ReviewList({ reviews }: ReviewListProps) {
  const average = useMemo(() => {
    if (reviews.length === 0) {
      return '0.0';
    }
    return (
      reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
    ).toFixed(1);
  }, [reviews]);

  if (reviews.length === 0) {
    return <StatusBanner message="Поки що немає відгуків. Станьте першими!" />;
  }

  return (
    <section aria-label="Список відгуків клієнтів">
      <p className="reviews-summary">
        Усього відгуків: {reviews.length} • Середня оцінка: {average} / 5
      </p>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
}
