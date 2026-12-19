import { memo } from 'react';
import type { Review } from '../../types/review';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = memo(function ReviewCard({
  review,
}: ReviewCardProps) {
  const filledStars = '★'.repeat(Math.max(0, Math.min(5, review.rating)));
  const emptyStars = '☆'.repeat(Math.max(0, 5 - review.rating));

  return (
    <article className="card review-card">
      <div className="review-header">
        <div>
          <h2 className="review-author">{review.authorName}</h2>
          <span
            className="review-stars"
            role="img"
            aria-label={`Оцінка: ${review.rating} з 5`}
          >
            <span aria-hidden="true">
              {filledStars}
              {emptyStars}
            </span>
          </span>
        </div>

        <div className="review-meta">
          <span className="badge">{review.productTitle}</span>
          <span className="badge review-source-badge">
            {review.source === 'instagram' ? 'Instagram' : 'Сайт'}
          </span>
        </div>
      </div>

      {review.imageUrl && (
        <img
          src={review.imageUrl}
          alt={`Фото до відгуку: ${review.productTitle}`}
          className="review-image"
          loading="lazy"
        />
      )}

      <p className="review-quote">«{review.text}»</p>

      {review.bakeryReply && (
        <div className="review-reply">
          <span className="review-reply-label">Відповідь Yummy Bakery</span>
          {review.bakeryReply}
        </div>
      )}

      {review.followUp && (
        <p className="review-followup">«{review.followUp}»</p>
      )}
    </article>
  );
});
