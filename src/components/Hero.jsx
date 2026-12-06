import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero({ t }) {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-atmosphere" aria-hidden="true"></div>
      <div className="hero-copy">
        <h1>
          {t.heroA}<br />
          {t.heroB}<br />
          <span className="serif-italic">{t.heroC}</span>
        </h1>
        <p className="hero-text">{t.heroText}</p>
        <div className="hero-buttons">
          <Link className="button button-ghost" to="/#projects">
            {t.viewProjects}<ArrowUpRight size={17} />
          </Link>
          <Link className="button button-primary" to="/#contacts">
            {t.discuss}<ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="hero-visual hero-photo" aria-hidden="true">
        <img className="hero-photo-image" src="/hero-background.jpg" alt="" />
      </div>
    </section>
  );
}
