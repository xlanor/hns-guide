import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';
import BackToTop from './BackToTop';

const navItems = [
  { to: '/species', label: 'Pokedex' },
  { to: '/moves', label: 'Moves' },
  { to: '/items', label: 'Items' },
  { to: '/wild-encounters', label: 'Wild' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/static-pokemon', label: 'Static' },
  { to: '/evolutions', label: 'Evolutions' },
  { to: '/learnsets', label: 'Learnsets' },
  { to: '/walkthrough', label: 'Walkthrough' },
  { to: '/faq', label: 'FAQ' },
  { to: '/more', label: 'More' },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <header className="app-header">
        <div className="header-inner">
          <div className="header-title">
            <Link to="/">Heart &amp; Soul Guide</Link>
          </div>
          <nav className="nav-links">
            {navItems.map(n => (
              <Link
                key={n.to}
                to={n.to}
                className={pathname.startsWith(n.to) ? 'active' : ''}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button className="hamburger" onClick={() => setMenuOpen(true)}>☰</button>
        </div>
      </header>
      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMenuOpen(false)}>✕</button>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        {navItems.map(n => (
          <Link
            key={n.to}
            to={n.to}
            className={pathname.startsWith(n.to) ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        Pokemon Heart &amp; Soul Guide — Fan-made documentation
      </footer>
      <BackToTop />
    </>
  );
}
