import { PICKUP_LOCATION, PICKUP_SLOTS } from '../data/booking';
import {
  BAKERY_INSTAGRAM,
  BAKERY_PHONE,
  BAKERY_TELEGRAM,
  BAKERY_VIBER,
} from '../data/desserts';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          <strong>Yummy Bakery</strong> • Самовивіз: {PICKUP_LOCATION} • Видача:{' '}
          {PICKUP_SLOTS.map((slot) => slot.label).join(', ')}
        </p>

        <div className="footer-links">
          <a
            href={BAKERY_TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            Telegram ({BAKERY_PHONE})
          </a>
          <a href={BAKERY_VIBER} className="footer-link">
            Viber
          </a>
          <a
            href={BAKERY_INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
