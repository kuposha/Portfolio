import { ArrowUpRight } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork.jsx';
import { Link } from 'react-router-dom';
export default function ProjectCard({
  project
}) {
  return <Link to={`/projects/${project.id}`} className="project-card">
    <div className={`project-art art-${project.visual}`}>

      <div className="art-center">
        <ProjectArtwork visual={project.visual} />
      </div>

      <div className="project-art-reveal"><span>{project.category} / {project.type}</span><strong>{project.title}</strong><small>VIEW PROJECT <ArrowUpRight size={14} /></small></div>
      <span className="card-arrow"><ArrowUpRight size={20} /></span>
    </div>
    <div className="project-info">
      <div><p className="project-category">{project.category} <span>·</span> {project.type}</p><h3>{project.title}</h3></div>
      <span className="project-index">{project.number}</span>
    </div>
    <p className="project-description">{project.description}</p>
    <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
  </Link>;
}
