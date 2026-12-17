import { ReviewForm } from '../components/reviews/ReviewForm';
import { ReviewList } from '../components/reviews/ReviewList';
import { useOrder } from '../hooks/useOrder';

export function ReviewsPage() {
  const { reviews } = useOrder();

  return (
    <main id="main-content" tabIndex={-1} className="container page-section">
      <h1 className="page-title">Відгуки клієнтів Yummy Bakery</h1>
      <p className="page-subtitle">
        Реальні повідомлення наших замовників і можливість залишити свій відгук
      </p>

      <div className="reviews-layout">
        <ReviewList reviews={reviews} />
        <ReviewForm />
      </div>
    </main>
  );
}