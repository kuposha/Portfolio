const artwork = {
  villa: <img className="villa-screenshot" src="/images/modern-villa-screenshot.png" alt="Modern Luxury Villa — скриншот сайта" loading="lazy" />,
  math: <img className="villa-screenshot" src="/images/math-tutor-screenshot.png" alt="Сайт репетитора по математике — скриншот" loading="lazy" />,
  notes: <div className="notes-shape"><span>your thoughts,</span><em>in orbit.</em><i>✳</i></div>,
  mira: <div className="mira-shape"><div></div><div></div><div></div><b>M.</b></div>,
  orbital: <div className="orbital-shape"><i></i><b></b><span></span></div>,
  store: <div className="store-shape"><div></div><i>FORM<br />FOLLOWS<br />FEELING.</i></div>,
  afterglow: <div className="afterglow-shape"><i></i><b></b><span>AFTER<br />GLOW</span></div>,
};

export default function ProjectArtwork({ visual }) {
  return artwork[visual] || artwork.afterglow;
}
