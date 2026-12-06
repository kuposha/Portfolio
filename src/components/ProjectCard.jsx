import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectArtwork from './ProjectArtwork.jsx';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="project-card">
      <div className={`project-art art-${project.visual}`}>
        <div className="art-center">
          <ProjectArtwork project={project} />
        </div>
      </div>
      <div className="project-info">
        <h3>{project.title}</h3>
        <ArrowUpRight className="project-link-arrow" size={20} aria-hidden="true" />
      </div>
      <p className="project-description">{project.description}</p>
      <div className="tag-row">
        {project.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
    </Link>
  );
}
