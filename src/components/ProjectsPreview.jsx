import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard.jsx';

function cardsOnScreen() {
  if (window.innerWidth <= 760) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
}

export default function ProjectsPreview({ t, projects }) {
  const [slide, setSlide] = useState(0);
  const [visibleCards, setVisibleCards] = useState(cardsOnScreen);

  useEffect(() => {
    function resize() {
      const count = cardsOnScreen();
      setVisibleCards(count);
      setSlide(value => Math.min(value, Math.max(0, projects.length - count)));
    }
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const lastSlide = Math.max(0, projects.length - visibleCards);

  return (
    <section className="projects-section section-shell section-pad section-transition-glow" id="projects">
      <div className="section-kicker">{t.projectsKicker}</div>
      <div className="section-heading-row">
        <div>
          <h2>{t.projectsTitle}</h2>
        </div>
        <Link className="all-projects-button" to="/projects">{t.allProjects}<ArrowUpRight size={17} /></Link>
      </div>
      <div className="project-carousel-wrap">
        <div className="project-carousel">
          <div className="project-carousel-track"
            style={{ transform: 'translateX(calc(' + slide + ' * (var(--card-width) + var(--card-gap)) * -1))' }}>
            {projects.map((project, index) => (
              <div className="carousel-card" key={project.id}
                inert={index < slide || index >= slide + visibleCards ? '' : undefined}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="carousel-footer">
        <div className="carousel-controls">
          <button type="button" aria-label={t.previous} onClick={() => setSlide(slide - 1)} disabled={slide === 0}>
            <ArrowLeft size={18} />
          </button>
          <div className="carousel-progress" aria-hidden="true">
            <span style={{ width: Math.min(100, (slide + visibleCards) / projects.length * 100) + '%' }} />
          </div>
          <p className="carousel-counter" aria-live="polite" aria-atomic="true">
            {String(slide + 1).padStart(2, '0')}–{String(Math.min(slide + visibleCards, projects.length)).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </p>
          <button type="button" aria-label={t.next} onClick={() => setSlide(slide + 1)} disabled={slide >= lastSlide}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
