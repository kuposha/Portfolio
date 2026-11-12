import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  return <Link to={`/projects/${project.id}`} className="project-card">
    <div className={`project-art art-${project.visual}`}>
      <div className="art-topline"><span>{project.number} / 06</span><span>{project.status === 'Готово к показу' ? 'SELECTED WORK' : 'IN PROGRESS'}</span></div>
      <div className="art-center">
        {project.visual === 'villa' ? <div className="villa-shape"><span></span><i></i><b></b></div> :
          project.visual === 'notes' ? <div className="notes-shape"><span>your thoughts,</span><em>in orbit.</em><i>✳</i></div> :
          project.visual === 'mira' ? <div className="mira-shape"><div></div><div></div><div></div><b>M.</b></div> :
          project.visual === 'orbital' ? <div className="orbital-shape"><i></i><b></b><span></span></div> :
          project.visual === 'store' ? <div className="store-shape"><div></div><i>FORM<br/>FOLLOWS<br/>FEELING.</i></div> :
          <div className="afterglow-shape"><i></i><b></b><span>AFTER<br/>GLOW</span></div>}
      </div>
      <div className="art-bottomline"><span>KUPOSHA®</span><span>MMXXVI</span></div>
      <div className="project-art-reveal"><span>{project.category} / {project.type}</span><strong>{project.title}</strong><small>VIEW PROJECT <ArrowUpRight size={14}/></small></div>
      <span className="card-arrow"><ArrowUpRight size={20}/></span>
    </div>
    <div className="project-info">
      <div><p className="project-category">{project.category} <span>·</span> {project.type}</p><h3>{project.title}</h3></div>
      <span className="project-index">{project.number}</span>
    </div>
    <p className="project-description">{project.description}</p>
    <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
  </Link>;
}
