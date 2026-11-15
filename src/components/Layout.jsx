import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Layout({ lang, setLang, t, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const root = document.querySelector('main');
    if (!root) return;
    root.classList.remove('page-transition-in');
    void root.offsetWidth;
    root.classList.add('page-transition-in');
    const revealItems = root.querySelectorAll('.section-kicker, .section-heading-row, .about-photo-art, .about-copy, .skill-card, .project-card, .contact-copy, .contact-form-wrap, .catalog-title-row, .catalog-grid > a, .detail-head, .detail-art-wrap, .detail-columns, .detail-pagination');
    if (!('IntersectionObserver' in window)) return;
    revealItems.forEach((item) => item.classList.add('reveal-ready'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [location.pathname, location.key]);

  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const anchor = target.querySelector('.section-kicker') || target;
    const headerHeight = window.innerWidth <= 700 ? 72 : window.innerWidth <= 1000 ? 80 : 88;
    const top = anchor.getBoundingClientRect().top + window.scrollY - headerHeight - 18;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
    requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = ''; });
  };

  const handleSectionNavigation = (event, id) => {
    event.preventDefault();
    closeMenu();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id }, hash: `#${id}` });
      return;
    }
    if (location.hash !== `#${id}`) {
      navigate({ pathname: '/', hash: `#${id}` });
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
      return;
    }
    scrollToSection(id);
  };

  useEffect(() => {
    const id = location.state?.scrollTo;
    if (location.pathname !== '/' || !id) return;
    const firstFrame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToSection(id);
        navigate({ pathname: '/', hash: `#${id}` }, { replace: true, state: null });
      });
    });
    return () => cancelAnimationFrame(firstFrame);
  }, [location.pathname, location.key]);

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
          <span className="brand-mark" aria-hidden="true">&#9790;</span>
          <span className="brand-word">kuposha</span>
        </Link>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {nav.map(([href, label]) =>
            href === '/projects' ? (
              <NavLink key={href} to={href} onClick={closeMenu}>{label}</NavLink>
            ) : (
              <Link key={href} to={href} onClick={(event) => handleSectionNavigation(event, href.slice(2))}>{label}</Link>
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

          <Link className="header-cta" to="/#contacts" onClick={(event) => handleSectionNavigation(event, "contacts")}>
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
          <span className="brand-mark" aria-hidden="true">&#9790;</span>
          <span className="brand-word">kuposha</span>
        </Link>
        <span>{t.footer}</span>
        <span className="footer-year">2026</span>
      </footer>

      <Link className="mobile-sticky" to="/#contacts" onClick={(event) => handleSectionNavigation(event, "contacts")}>
        {t.discuss}<ArrowUpRight size={16} />
      </Link>
    </>
  );
}
