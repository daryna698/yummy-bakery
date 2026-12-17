import type { Review } from '../../types/review';
import { StatusBanner } from '../ui/StatusBanner';
import { ReviewCard } from './ReviewCard';

interface ReviewListProps {
  reviews: Review[];
}

export function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return <StatusBanner message="Поки що немає відгуків. Станьте першими!" />;
  }

  const average = (
    reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
  ).toFixed(1);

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
