import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectArtwork from '../components/ProjectArtwork.jsx';

export default function ProjectDetail({ t, projects }) {
  const { id } = useParams();
  const index = projects.findIndex(project => project.id === id);
  const project = projects[index];

  if (!project) {
    return (
      <section className="not-found section-shell">
        <h1>{t.notFound}</h1>
        <Link className="button button-primary" to="/">{t.home}</Link>
      </section>
    );
  }

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <section className="detail-section section-shell section-pad">
      <div className="detail-top-actions">
        <Link className="back-link" to="/projects">{t.backProjects}</Link>
      </div>
      <div className="detail-head">
        <div>
          <h1>{project.title}</h1>
          <p className="section-intro">{project.description}</p>
          {project.links && (
            <div className="project-actions">
              {project.links.map((link, index) => link.href === '/' ? (
                <Link key={link.href} className="button button-primary" to="/">
                  {t[link.label]}<ArrowUpRight size={16} />
                </Link>
              ) : (
                <a key={link.href}
                  className={index === 0 ? 'button button-primary' : 'button button-ghost'}
                  href={link.href} target="_blank" rel="noopener noreferrer">
                  {t[link.label] || link.label}<ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="detail-art-wrap">
        <div className={`project-art detail-art art-${project.visual}`}>
          <div className="art-center">
            <ProjectArtwork project={project} />
          </div>
        </div>
      </div>
      <div className="detail-columns">
        <div>
          <h2>{t.details}</h2>
          <p className="body-copy">{project.details}</p>
          <ul className="feature-list">
            {project.features.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <aside className="detail-aside">
          <div>
            <h3>{t.status}</h3>
            <strong>{project.status}</strong>
          </div>
          <div>
            <h3>{t.technologies}</h3>
            <div className="tag-row">
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </aside>
      </div>
      <div className="detail-pagination">
        <Link to={`/projects/${previous.id}`} aria-label={t.previous + ': ' + previous.title}>
          <ArrowLeft size={17} /><span>{previous.title}</span>
        </Link>
        <Link to={`/projects/${next.id}`} className="next-project" aria-label={t.next + ': ' + next.title}>
          <span>{next.title}</span><ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
