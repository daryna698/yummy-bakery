import { Link, NavLink } from 'react-router';
import {
  BAKERY_INSTAGRAM,
  BAKERY_PHONE,
  BAKERY_TELEGRAM,
} from '../data/desserts';
import { useOrder } from '../hooks/useOrder';
import { BakeryLogo } from './ui/BakeryLogo';

export function Header() {
  const { items } = useOrder();

  return (
    <header className="header">
      <a href="#main-content" className="skip-link">
        Перейти до основного вмісту
      </a>

      <div className="container header-inner">
        <Link to="/" className="brand brand-link">
          <BakeryLogo />
          <div>
            <span className="brand-title">Yummy Bakery</span>
            <p className="brand-subtitle">Fresh & Sweet • Львів</p>
          </div>
        </Link>

        <nav className="nav" aria-label="Головна навігація">
          <NavLink to="/" end className="nav-link">
            Каталог
          </NavLink>
          <NavLink to="/order" className="nav-link">
            Замовлення ({items.length})
          </NavLink>
          <NavLink to="/reviews" className="nav-link">
            Відгуки
          </NavLink>
        </nav>

        <div className="header-actions">
          <a
            href={BAKERY_TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="header-phone"
          >
            TG / Viber: {BAKERY_PHONE}
          </a>
          <a
            href={BAKERY_INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            className="badge header-insta"
          >
            Instagram
          </a>
        </div>
      </div>
    </header>
  );
}