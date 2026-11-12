import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Layout({ lang, setLang, t, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const targetId = decodeURIComponent(location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);

  const nav = [
    ['/#about', t.navAbout],
    ['/#skills', t.navSkills],
    ['/projects', t.navProjects],
    ['/#contacts', t.navContacts]
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="kuposha home" onClick={closeMenu}>
          <span className="brand-mark">☾</span>
          <span className="brand-word">kuposha</span>
        </Link>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {nav.map(([href, label]) =>
            href === '/projects' ? (
              <NavLink key={href} to={href} onClick={closeMenu}>{label}</NavLink>
            ) : (
              <Link key={href} to={href} onClick={closeMenu}>{label}</Link>
            )
          )}
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            {['RU', 'EN', 'IT'].map(code => (
              <button key={code} className={lang === code ? 'selected' : ''} onClick={() => setLang(code)}>
                {code}
              </button>
            ))}
          </div>

          <Link className="header-cta" to="/#contacts">
            {t.discuss}<ArrowUpRight size={14} />
          </Link>

          <button
            className="mobile-menu"
            type="button"
            onClick={() => setMenuOpen(value => !value)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <Link className="brand footer-brand" to="/" aria-label="kuposha home">
          <span className="brand-mark">☾</span>
          <span className="brand-word">kuposha</span>
        </Link>
        <span>{t.footer}</span>
        <span className="footer-year">© 2026</span>
      </footer>

      <Link className="mobile-sticky" to="/#contacts">
        {t.discuss}<ArrowUpRight size={16} />
      </Link>
    </>
  );
}
