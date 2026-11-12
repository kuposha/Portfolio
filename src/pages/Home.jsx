import React, { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Figma, GitBranch, Layers3, MonitorSmartphone, Sparkles, Database, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { projects } from '../data.js';

const skillGroups = [
  { icon: Code2, title: 'HTML + CSS', status: 'active', desc: 'Семантическая разметка, стилизация и композиция интерфейсов' },
  { icon: Sparkles, title: 'JavaScript', status: 'basics', desc: 'Основы языка, логика и интерактивность веб-страниц' },
  { icon: Code2, title: 'TypeScript', status: 'learning', desc: 'Типизация JavaScript и работа с типами данных' },
  { icon: Layers3, title: 'React', status: 'active', desc: 'Компоненты, состояние и структура приложений' },
  { icon: MonitorSmartphone, title: 'Adaptive layout', status: 'active', desc: 'Адаптация интерфейсов под разные размеры экранов' },
  { icon: GitBranch, title: 'Git & GitHub', status: 'active', desc: 'Контроль версий и работа с Git-репозиториями' },
  { icon: Figma, title: 'Pixso / Figma', status: 'active', desc: 'Прототипирование и визуальная система интерфейсов' },
  { icon: Database, title: 'SQL & Databases', status: 'learning', desc: 'Запросы, структура данных и работа с SQLite' },
  { icon: Server, title: 'Node.js', status: 'active', desc: 'Основы серверной среды JavaScript' }
];

export default function Home({ t }) {
  const [slide, setSlide] = useState(0);
  const statusLabels = { active: t.active, basics: t.basics, learning: t.learning };
  return <>
    <section className="hero section-shell" id="top">
      <div className="hero-grid"></div><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"></span>{t.eyebrow}</div>
        <h1>{t.heroA}<br/><span className="serif-italic">{t.heroB}</span><br/>{t.heroC}</h1>
        <p className="hero-text">{t.heroText}</p>
        <div className="hero-buttons">
          <a className="button button-ghost" href="#projects">{t.viewProjects}<ArrowUpRight size={17}/></a>
          <a className="button button-primary" href="#contacts">{t.discuss}<ArrowUpRight size={17}/></a>
        </div>
        <div className="hero-meta"><span>HTML · CSS · JAVASCRIPT · REACT</span><span>BASED IN EUROPE</span></div>
      </div>
      <div className="hero-visual" aria-label="Animated abstract lilac planet">
        <div className="hero-sigil">
          <div className="sigil-ring ring-a"></div>
          <div className="sigil-ring ring-b"></div>
          <div className="sigil-core"></div>
          <span className="planet-star star-one" aria-hidden="true"></span>
          <span className="planet-star star-two" aria-hidden="true"></span>
          <span className="planet-star star-three" aria-hidden="true"></span>
          <span className="planet-star star-four" aria-hidden="true"></span>
          <span className="planet-star star-five" aria-hidden="true"></span>
        </div>
      </div>
      <a href="#about" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={14}/></span>{t.scroll}</a>
    </section>

    <section className="about-section section-shell section-pad" id="about">
      <div className="section-kicker">{t.aboutKicker}</div>
      <div className="about-layout">
        <div className="about-art about-photo-art">
          <img className="about-portrait" src="/marina-photo.jpg" alt="Marina in Saint Petersburg" />
          <div className="about-photo-intro"><p className="about-greeting">{t.aboutGreeting}</p><p className="about-lead about-photo-lead">{t.aboutLead}</p></div>
        </div>
        <div className="about-copy"><p className="overline">A LITTLE INTRODUCTION</p><h2>{t.aboutTitle}</h2><p className="body-copy">{t.aboutText}</p><div className="about-note"><p>{t.aboutNote}</p></div><div className="about-interests">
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

    <section className="skills-section section-shell section-pad" id="skills">
      <div className="section-kicker">{t.skillsKicker}</div>
      <div className="section-heading-row"><div><h2>{t.skillsTitle}</h2><p className="section-intro">{t.skillsText}</p></div><span className="section-index">[ {String(skillGroups.length).padStart(2, '0')} SKILLS ]</span></div>
      <div className="skills-grid">{skillGroups.map((skill, i) => { const Icon = skill.icon; return <article className="skill-card" key={skill.title}><div className="skill-card-top"><span className="skill-number">0{i+1}</span><Icon size={21} strokeWidth={1.4}/></div><h3>{skill.title}</h3><p>{skill.desc}</p><span className={`skill-status status-${skill.status}`}><i></i>{statusLabels[skill.status]}</span></article>; })}</div>
    </section>

    <section className="projects-section section-shell section-pad" id="projects">
      <div className="section-kicker">{t.projectsKicker}</div>
      <div className="section-heading-row"><div><h2>{t.projectsTitle}</h2><p className="section-intro">{t.projectsText}</p></div><div className="carousel-controls"><button aria-label="Previous projects" onClick={() => setSlide(v => Math.max(0, v - 1))} disabled={slide === 0}><ArrowLeft size={18}/></button><button aria-label="Next projects" onClick={() => setSlide(v => Math.min(3, v + 1))} disabled={slide >= 3}><ArrowRight size={18}/></button></div></div>
      <div className="project-carousel"><div className="project-carousel-track" style={{ transform: `translateX(calc(${slide} * (var(--card-width) + var(--card-gap)) * -1))` }}>{projects.map(project => <div className="carousel-card" key={project.id}><ProjectCard project={project}/></div>)}</div></div>
      <div className="projects-bottom"><span>SELECTED PROJECTS <b>0{slide+1} / 06</b></span><Link className="text-link" to="/projects">{t.allProjects}<ArrowUpRight size={17}/></Link></div>
    </section>

    <section className="contact-section section-shell section-pad" id="contacts">
      <div className="section-kicker">{t.formKicker}</div>
      <div className="contact-layout"><div className="contact-copy"><p className="overline">LET'S MAKE SOMETHING THOUGHTFUL</p><h2>{t.formTitle}</h2><p className="section-intro">{t.formText}</p><div className="contact-links"><a href="https://github.com/kuposha" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a></div><div className="contact-decoration">K<span>®</span></div></div><div className="contact-form-wrap"><ContactForm t={t}/></div></div>
    </section>
  </>;
}
