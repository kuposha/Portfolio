import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data.js';

export default function ProjectDetail({ t }) {
  const { id } = useParams();
  const index = projects.findIndex(p => p.id === id);
  const project = projects[index];
  if (!project) return <section className="not-found section-shell"><p className="overline">404 / NOT FOUND</p><h1>{t.notFound}</h1><Link className="button button-primary" to="/">{t.home}<ArrowUpRight size={16}/></Link></section>;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return <section className="detail-section section-shell section-pad">
    <div className="detail-top-actions"><Link className="back-link" to="/projects">{t.backProjects}</Link><Link className="detail-home-link" to="/">{t.home} ↗</Link></div>
    <div className="detail-head"><div><p className="overline">{project.number} / SELECTED WORK · {project.year}</p><h1>{project.title}<span className="detail-period">.</span></h1><p className="section-intro">{project.description}</p></div><span className="detail-status"><i></i>{project.status}</span></div>
    <div className="detail-art-wrap"><div className={`project-art detail-art art-${project.visual}`}><div className="art-topline"><span>{project.number} / 06</span><span>KUPOSHA® / SELECTED WORK</span></div><div className="art-center">{project.visual === 'villa' ? <div className="villa-shape"><span></span><i></i><b></b></div> : project.visual === 'notes' ? <div className="notes-shape"><span>your thoughts,</span><em>in orbit.</em><i>✳</i></div> : project.visual === 'mira' ? <div className="mira-shape"><div></div><div></div><div></div><b>M.</b></div> : project.visual === 'orbital' ? <div className="orbital-shape"><i></i><b></b><span></span></div> : project.visual === 'store' ? <div className="store-shape"><div></div><i>FORM<br/>FOLLOWS<br/>FEELING.</i></div> : <div className="afterglow-shape"><i></i><b></b><span>AFTER<br/>GLOW</span></div>}</div><div className="art-bottomline"><span>KUPOSHA®</span><span>MMXXVI</span></div></div></div>
    <div className="detail-columns"><div><p className="overline">{t.details}</p><h2>Идея и подход</h2><p className="body-copy">{project.details}</p><ul className="feature-list">{project.features.map(item => <li key={item}>{item}</li>)}</ul></div><aside className="detail-aside"><div><span>{t.status}</span><strong>{project.status}</strong></div><div><span>{t.year}</span><strong>{project.year}</strong></div><div><span>{t.technologies}</span><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></aside></div>
    <div className="detail-pagination"><Link to={`/projects/${previous.id}`}><ArrowLeft size={17}/><span><small>{t.previous}</small>{previous.title}</span></Link><Link to={`/projects/${next.id}`} className="next-project"><span><small>{t.next}</small>{next.title}</span><ArrowRight size={17}/></Link></div>
  </section>;
}
