import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Braces, FileCode, Figma, GitBranch, Layers3, MonitorSmartphone, Database, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { projects } from '../data.js';

const skillGroups = [
  { icon: Code2, title: 'HTML + CSS', status: 'active' },
  { icon: Braces, title: 'JavaScript', status: 'basics' },
  { icon: FileCode, title: 'TypeScript', status: 'learning' },
  { icon: Layers3, title: 'React', status: 'active' },
  { icon: MonitorSmartphone, title: 'Adaptive layout', status: 'active' },
  { icon: GitBranch, title: 'Git & GitHub', status: 'active' },
  { icon: Figma, title: 'Pixso / Figma', status: 'active' },
  { icon: Database, title: 'SQL & Databases', status: 'learning' },
  { icon: Server, title: 'Node.js', status: 'active' }
];

export default function Home({ t }) {
  const [slide, setSlide] = useState(0);
  const [visibleCards, setVisibleCards] = useState(() => window.innerWidth <= 760 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
  useEffect(() => {
    const updateVisibleCards = () => setVisibleCards(window.innerWidth <= 760 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);
  const maxSlide = Math.max(0, projects.length - visibleCards);
  useEffect(() => setSlide(value => Math.min(value, maxSlide)), [maxSlide]);
  const statusLabels = { active: t.active, basics: t.basics, learning: t.learning };
  return <>
    <section className="hero section-shell" id="top">
      <div className="hero-atmosphere" aria-hidden="true"></div>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"></span>{t.eyebrow}</div>
        <h1>{t.heroA}<br/><span className="serif-italic">{t.heroB}</span><br/>{t.heroC}</h1>
        <p className="hero-text">{t.heroText}</p>
        <div className="hero-buttons">
          <a className="button button-ghost" href="#projects">{t.viewProjects}<ArrowUpRight size={17}/></a>
          <a
            className="button button-primary"
            href="#contacts"
            onClick={(event) => {
              event.preventDefault();
              const target = document.getElementById('contacts');
              if (!target) return;
              const anchor = target.querySelector('.section-kicker') || target;
              const headerHeight = window.innerWidth <= 700 ? 72 : window.innerWidth <= 1000 ? 80 : 88;
              const top = anchor.getBoundingClientRect().top + window.scrollY - headerHeight - 18;
              window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
              window.history.replaceState(null, '', '#contacts');
            }}
          >{t.discuss}<ArrowUpRight size={17}/></a>
        </div>

      </div>
      <div className="hero-visual hero-photo" aria-hidden="true">
        <img className="hero-photo-image" src="/hero-background.jpg" alt="" />
      </div>
      <a href="#about" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={14}/></span>{t.scroll}</a>
    </section>

    <section className="about-section section-shell section-pad section-transition-glow" id="about"><div className="about-petals" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <span className={i < 3 ? `about-petal ${['petal-one', 'petal-two', 'petal-three'][i]}` : "about-petal"} key={i} />)}</div>
      <div className="section-kicker">{t.aboutKicker}</div>
      <div className="about-layout">
        <div className="about-art about-photo-art">
          <div className="about-photo-crop"><img className="about-portrait" src="/marina-photo.jpg" alt="Marina in Saint Petersburg" /></div>
          <div className="about-photo-intro"><p className="about-greeting">{t.aboutGreeting}</p><p className="about-lead about-photo-lead">{t.aboutLead}</p></div>
        </div>
        <div className="about-copy"><h2>{t.aboutTitle}</h2><p className="body-copy">{t.aboutText}</p><div className="about-note"><p>{t.aboutNote}</p></div><div className="about-interests">
          <div className="about-interests-heading">{t.aboutInterestsTitle}</div>
          <div className="about-interests-grid">
            {t.aboutInterests.map((item, index) => <div className="about-interest" key={item.title}>
              <span className="about-interest-number">0{index + 1}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </div>)}
          </div>
        </div></div>
      </div>
    </section>

    <section className="skills-section section-shell section-pad section-transition-glow" id="skills">
      <div className="section-kicker">{t.skillsKicker}</div>
      <div className="section-heading-row"><div><h2>{t.skillsTitle}</h2><p className="section-intro">{t.skillsText}</p></div></div>
      <div className="skills-grid">{skillGroups.map((skill, i) => { const Icon = skill.icon; return <article className="skill-card" key={skill.title}><div className="skill-card-top"><Icon size={21} strokeWidth={1.4}/></div><h3>{skill.title}</h3><p>{t.skillDescriptions[i]}</p><span className={`skill-status status-${skill.status}`}><i></i>{statusLabels[skill.status]}</span></article>; })}</div>
    </section>

    <section className="projects-section section-shell section-pad section-transition-glow" id="projects">
      <div className="section-kicker">{t.projectsKicker}</div>
      <div className="section-heading-row"><div><h2>{t.projectsTitle}</h2><p className="section-intro">{t.projectsText}</p></div><Link className="all-projects-button" to="/projects">{t.allProjects}<ArrowUpRight size={17}/></Link></div>
      <div className="project-carousel-wrap">
        <div className="carousel-controls">
          <button aria-label="Previous projects" onClick={() => setSlide(v => Math.max(0, v - 1))} disabled={slide === 0}><ArrowLeft size={18}/></button>
          <button aria-label="Next projects" onClick={() => setSlide(v => Math.min(maxSlide, v + 1))} disabled={slide >= maxSlide}><ArrowRight size={18}/></button>
        </div>
        <div className="project-carousel"><div className="project-carousel-track" style={{ transform: 'translateX(calc(' + slide + ' * (var(--card-width) + var(--card-gap)) * -1))' }}>{projects.map(project => <div className="carousel-card" key={project.id}><ProjectCard project={project}/></div>)}</div></div>
      </div>
    </section>

    <section className="contact-section section-shell section-pad section-transition-glow" id="contacts">
      <div className="section-kicker">{t.formKicker}</div>
      <div className="contact-layout"><div className="contact-copy"><p className="overline">{t.contactOverline}</p><h2>{t.formTitle}<br />{t.formTitleSecond}</h2><p className="section-intro">{t.formText}</p><div className="contact-links"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=gyrina.mi%40gmail.com" target="_blank" rel="noreferrer">Email <ArrowUpRight size={15}/></a><a href="https://t.me/kupowwa" target="_blank" rel="noreferrer">Telegram <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/марина-гурина-7827b644b" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a><a href="https://github.com/kuposha" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a></div></div><div className="contact-form-wrap"><ContactForm t={t}/></div></div>
    </section>
  </>;
}
