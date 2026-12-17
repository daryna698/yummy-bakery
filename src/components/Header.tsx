import { Link, NavLink } from 'react-router';
import { BAKERY_INSTAGRAM, BAKERY_PHONE } from '../data/desserts';

interface HeaderProps {
  selectedCount: number;
}

export function Header({ selectedCount }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link
          to="/"
          className="brand"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="31"
              fill="#D7EFFA"
              stroke="#111827"
              strokeWidth="2"
            />
            <ellipse
              cx="32"
              cy="46"
              rx="20"
              ry="6"
              stroke="#111827"
              strokeWidth="2.5"
            />
            <rect
              x="18"
              y="31"
              width="28"
              height="13"
              rx="3"
              fill="#FFF"
              stroke="#111827"
              strokeWidth="2.5"
            />
            <rect
              x="22"
              y="20"
              width="20"
              height="11"
              rx="3"
              fill="#FFF"
              stroke="#111827"
              strokeWidth="2.5"
            />
            <path
              d="M22 25c3 3 5-3 8 0s5-3 8 0 4-2 4-2"
              stroke="#111827"
              strokeWidth="2"
            />
            <path
              d="M18 37c4 3 6-3 10 0s6-3 10 0 8-2 8-2"
              stroke="#111827"
              strokeWidth="2"
            />
          </svg>
          <div>
            <h1 className="brand-title">Yummy Bakery</h1>
            <p className="brand-subtitle">Fresh & Sweet • Львів</p>
          </div>
        </Link>

        <nav className="nav" aria-label="Головна навігація">
          <NavLink to="/" end className="nav-link">
            Каталог
          </NavLink>
          <NavLink to="/order" className="nav-link">
            Замовлення ({selectedCount})
          </NavLink>
          <NavLink to="/reviews" className="nav-link">
            Відгуки
          </NavLink>
        </nav>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
          }}
        >
          <a
            href={`tel:${BAKERY_PHONE.replace(/[^+\d]/g, '')}`}
            style={{ color: 'inherit', fontWeight: 600 }}
          >
            {BAKERY_PHONE}
          </a>
          <a
            href={BAKERY_INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            className="badge"
            style={{
              textDecoration: 'none',
              color: 'inherit',
              border: '1px solid #111827',
            }}
          >
            Instagram
          </a>
        </div>
      </div>
    </header>
  );
}
