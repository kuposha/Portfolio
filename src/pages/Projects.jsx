import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ExperimentalProjects from '../components/ExperimentalProjects.jsx';

const categories = ['all', 'Frontend', 'React', 'JavaScript', 'UI/UX'];

function ProjectGroup({ title, projects, id }) {
  if (!projects.length) return null;

  return (
    <section className="catalog-group" id={id}>
      <h2>{title}</h2>
      <div className="catalog-grid">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}

export default function Projects({ t, projects }) {
  const [filter, setFilter] = useState('all');
  const filtered = projects.filter(project => filter === 'all' || project.stacks.includes(filter));
  const development = filtered.filter(project => !project.stacks.includes('UI/UX'));
  const design = filtered.filter(project => project.stacks.includes('UI/UX'));

  return (
    <section className="catalog-section section-shell section-pad">
      <div className="catalog-title-row">
        <h1>{t.catalogTitle}</h1>
        <Link className="catalog-return-link" to="/#projects">{t.return}<ArrowUpRight size={16} /></Link>
      </div>
      <div className="filter-list">
        {categories.map(category => (
          <button type="button" key={category} onClick={() => setFilter(category)}
            className={filter === category ? 'active' : ''} aria-pressed={filter === category}>
            {category === 'all' ? t.filterAll : category}
          </button>
        ))}
      </div>
      <ProjectGroup title={t.developmentTitle} projects={development} id="development" />
      <ProjectGroup title={t.designTitle} projects={design} id="design" />
      {filter === 'all' && <ExperimentalProjects t={t} />}
    </section>
  );
}
