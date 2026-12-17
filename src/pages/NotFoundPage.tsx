import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <main className="container" style={{ marginTop: '32px' }}>
      <div className="card" style={{ maxWidth: '520px' }}>
        <h2>404 — Сторінку не знайдено</h2>
        <p>Такої сторінки в Yummy Bakery не існує або посилання застаріло.</p>
        <Link to="/" className="btn-secondary">
          На головну сторінку
        </Link>
      </div>
    </main>
  );
}
