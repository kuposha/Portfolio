import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data.js';

const categories = ['Все', 'Frontend', 'React', 'JavaScript', 'UI/UX'];
export default function Projects({ t }) {
  const [filter, setFilter] = useState('Все');
  const [sort, setSort] = useState('newest');
  const translated = { 'Все': t.filterAll, Frontend: 'Frontend', React: 'React', JavaScript: 'JavaScript', 'UI/UX': 'UI/UX' };
  const filtered = projects.filter(p => filter === 'Все' || p.category === filter).sort((a,b) => sort === 'newest' ? b.number.localeCompare(a.number) : a.number.localeCompare(b.number));
  return <section className="catalog-section section-shell section-pad">
    <div className="catalog-topline"><div className="section-kicker">PORTFOLIO / ARCHIVE</div><Link className="catalog-home-link" to="/"><span>←</span>{t.home}</Link></div><div className="catalog-title-row"><div><p className="overline">ALL SELECTED WORK · 2026</p><h1>Мои <span className="serif-italic">проекты.</span></h1><p className="section-intro">Работы, эксперименты и идеи, которые постепенно обретают форму.</p></div><span className="catalog-count">0{projects.length}<br/><small>PROJECTS</small></span></div>
    <div className="catalog-toolbar"><div className="filter-list">{categories.map(c => <button key={c} onClick={() => setFilter(c)} className={filter === c ? 'active' : ''}>{translated[c]}</button>)}</div><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort projects"><option value="newest">{t.sortNewest}</option><option value="oldest">{t.sortOldest}</option></select></div>
    <div className="catalog-grid">{filtered.map(p => <ProjectCard key={p.id} project={p}/>)}</div>
    {!filtered.length && <p className="empty-state">{t.noProjects}</p>}
    <div className="catalog-back"><Link to="/">{t.home}<ArrowUpRight size={16}/></Link></div>
  </section>;
}
