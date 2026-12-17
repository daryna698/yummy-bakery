import { ReviewForm } from '../components/reviews/ReviewForm';
import { ReviewList } from '../components/reviews/ReviewList';
import { useOrder } from '../hooks/useOrder';

export function ReviewsPage() {
  const { reviews } = useOrder();

  return (
    <main className="container page-section">
      <h2 className="page-title">Відгуки клієнтів Yummy Bakery</h2>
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
