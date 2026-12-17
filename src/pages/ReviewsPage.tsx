import { BAKERY_INSTAGRAM } from '../data/desserts';

export function ReviewsPage() {
  return (
    <main
      className="container"
      style={{ marginTop: '24px', marginBottom: '40px' }}
    >
      <h2>Відгуки клієнтів Yummy Bakery</h2>

      <div className="card" style={{ maxWidth: '680px' }}>
        <p style={{ marginTop: 0 }}>
          Поки що на сайті немає опублікованих відгуків — живі фото та враження
          наших замовників зі Львова ми регулярно зберігаємо в актуальних сторіз
          в Instagram.
        </p>
        <a
          href={BAKERY_INSTAGRAM}
          target="_blank"
          rel="noreferrer"
          className="btn"
          style={{
            textDecoration: 'none',
            textAlign: 'center',
            maxWidth: '280px',
          }}
        >
          Переглянути відгуки в Instagram
        </a>
      </div>
    </main>
  );
}
