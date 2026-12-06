import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Layout({ lang, setLang, t, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ['/#about', t.navAbout],
    ['/#skills', t.navSkills],
    ['/projects', t.navProjects],
    ['/#contacts', t.navContacts]
  ];

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label={t.brandHome} onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">&#9790;</span>
          <span className="brand-word">kuposha</span>
        </Link>
        <nav className={'main-nav' + (menuOpen ? ' is-open' : '')} aria-label={t.navigationLabel}>
          {nav.map(([href, label]) => (
            href === '/projects'
              ? <NavLink key={href} to={href} onClick={closeMenu}>{label}</NavLink>
              : <Link key={href} to={href} onClick={closeMenu}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={t.languageLabel}>
            {['RU', 'EN', 'IT'].map(code => (
              <button type="button" key={code} className={lang === code ? 'selected' : ''}
                onClick={() => setLang(code)} aria-pressed={lang === code}>{code}</button>
            ))}
          </div>
          <Link className="header-cta" to="/#contacts" onClick={closeMenu}>
            {t.discuss}<ArrowUpRight size={14} />
          </Link>
          <button className="mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <Link className="brand footer-brand" to="/" aria-label={t.brandHome}>
          <span className="brand-mark" aria-hidden="true">&#9790;</span>
          <span className="brand-word">kuposha</span>
        </Link>
        <span>{t.footer}</span>
        <span className="footer-year">2026</span>
      </footer>
      <Link className="mobile-sticky" to="/#contacts" onClick={closeMenu}>
        {t.discuss}<ArrowUpRight size={16} />
      </Link>
    </>
  );
}
