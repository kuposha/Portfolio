import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data.js';
import ProjectArtwork from '../components/ProjectArtwork.jsx';
export default function ProjectDetail({
  t
}) {
  const {
    id
  } = useParams();
  const index = projects.findIndex(p => p.id === id);
  const project = projects[index];
  if (!project) return <section className="not-found section-shell"><p className="overline">404 / NOT FOUND</p><h1>{t.notFound}</h1><Link className="button button-primary" to="/">{t.home}<ArrowUpRight size={16} /></Link></section>;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return <section className="detail-section section-shell section-pad">
    <div className="detail-top-actions"><Link className="back-link" to="/projects">{t.backProjects}</Link><Link className="detail-return-link" to={{
        pathname: "/",
        hash: "#projects"
      }} state={{
        scrollTo: "projects"
      }}><ArrowLeft size={15} />{t.return}</Link></div>
    <div className="detail-head"><div><h1>{project.title}</h1><p className="section-intro">{project.description}</p></div><span className="detail-status"><i></i>{project.status}</span></div>
    <div className="detail-art-wrap"><div className={`project-art detail-art art-${project.visual}`}><div className="art-center"><ProjectArtwork visual={project.visual} /></div></div></div>
    <div className="detail-columns"><div><p className="overline">{t.details}</p><h2>Как устроен проект</h2><p className="body-copy">{project.details}</p><ul className="feature-list">{project.features.map(item => <li key={item}>{item}</li>)}</ul></div><aside className="detail-aside"><div><span>{t.status}</span><strong>{project.status}</strong></div><div><span>{t.technologies}</span><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></aside></div>
    {project.id === "modern-villa" && <div className="modern-villa-links"><a className="button button-primary" href="https://kuposha.github.io/modern-villa/" target="_blank" rel="noopener noreferrer">Посмотреть сайт <ArrowUpRight size={16} /></a><a className="button button-secondary" href="https://github.com/kuposha/modern-villa" target="_blank" rel="noopener noreferrer">Исходный код <ArrowUpRight size={16} /></a></div>}
    {project.id === "anastasia-math" && <div className="modern-villa-links"><a className="button button-primary" href="https://kuposha.github.io/anastasia-math/" target="_blank" rel="noopener noreferrer">Посмотреть сайт <ArrowUpRight size={16} /></a><a className="button button-secondary" href="https://github.com/kuposha/anastasia-math" target="_blank" rel="noopener noreferrer">Исходный код <ArrowUpRight size={16} /></a></div>}
    <div className="detail-pagination"><Link to={`/projects/${previous.id}`}><ArrowLeft size={17} /><span><small>{t.previous}</small>{previous.title}</span></Link><Link to={`/projects/${next.id}`} className="next-project"><span><small>{t.next}</small>{next.title}</span><ArrowRight size={17} /></Link></div>
  </section>;
}
