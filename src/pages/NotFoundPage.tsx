import { Link } from 'react-router';
import { StatusBanner } from '../components/ui/StatusBanner';

export function NotFoundPage() {
  return (
    <main id="main-content" tabIndex={-1} className="container page-section">
      <StatusBanner
        className="not-found-card"
        title="404 — Сторінку не знайдено"
        titleAs="h1"
        message="Такої сторінки в Yummy Bakery не існує або посилання застаріло."
      >
        <Link to="/" className="btn-secondary">
          На головну сторінку
        </Link>
      </StatusBanner>
    </main>
  );
}
