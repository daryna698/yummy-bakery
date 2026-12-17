import { StatusBanner } from '../components/ui/StatusBanner';
import { BAKERY_INSTAGRAM } from '../data/desserts';

export function ReviewsPage() {
  return (
    <main className="container page-section">
      <h2>Відгуки клієнтів Yummy Bakery</h2>

      <StatusBanner
        className="empty-card"
        message="Поки що на сайті немає опублікованих відгуків — живі фото та враження наших замовників зі Львова ми регулярно зберігаємо в актуальних сторіз в Instagram."
      >
        <a
          href={BAKERY_INSTAGRAM}
          target="_blank"
          rel="noreferrer"
          className="btn btn-link"
        >
          Переглянути відгуки в Instagram
        </a>
      </StatusBanner>
    </main>
  );
}
