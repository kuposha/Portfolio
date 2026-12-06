export default function About({ t }) {
  return (
    <section className="about-section section-shell section-pad section-transition-glow" id="about">
      <div className="about-petals" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <span className="about-petal" key={i} />)}
      </div>
      <div className="section-kicker">{t.aboutKicker}</div>
      <div className="about-layout">
        <div className="about-art about-photo-art">
          <div className="about-photo-intro about-editorial-intro">
            <svg className="about-greeting-svg" viewBox="0 0 500 76" role="img"
              aria-label={t.aboutGreeting} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="about-greeting-gradient">
                  <stop offset="4%" stopColor="#f0e2ff" />
                  <stop offset="48%" stopColor="#c9a6f1" />
                  <stop offset="96%" stopColor="#b8dff4" />
                </linearGradient>
              </defs>
              <text x="0" y="57" textLength="500" lengthAdjust="spacingAndGlyphs"
                fill="url(#about-greeting-gradient)">{t.aboutGreeting}</text>
            </svg>
          </div>
          <div className="about-photo-crop">
            <img className="about-portrait" src={import.meta.env.BASE_URL + 'marina-photo-new.jpg'} alt={t.portraitAlt} loading="lazy" />
          </div>
          <div className="about-editorial-note"><p>{t.aboutNote}</p></div>
        </div>
        <div className="about-copy">
          <p className="body-copy">{t.aboutText}</p>
          <div className="about-interests">
            <div className="about-interests-heading">{t.aboutInterestsTitle}</div>
            <div className="about-interests-grid">
              {t.aboutInterests.map((item, index) => (
                <div className="about-interest" key={item.title}>
                  <span className="about-interest-number">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
