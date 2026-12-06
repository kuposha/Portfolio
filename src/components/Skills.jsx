import { Code2, Braces, FileCode, Figma, GitBranch, Layers3, MonitorSmartphone, Database, Server } from 'lucide-react';

const skills = [
  { icon: Code2, title: 'HTML + CSS', status: 'active' },
  { icon: Braces, title: 'JavaScript', status: 'basics' },
  { icon: FileCode, title: 'TypeScript', status: 'learning' },
  { icon: Layers3, title: 'React', status: 'active' },
  { icon: MonitorSmartphone, title: 'Adaptive layout', status: 'active' },
  { icon: GitBranch, title: 'Git & GitHub', status: 'active' },
  { icon: Figma, title: 'Pixso / Figma', status: 'active' },
  { icon: Database, title: 'SQL & Databases', status: 'learning' },
  { icon: Server, title: 'Node.js', status: 'active' }
];

export default function Skills({ t }) {
  return (
    <section className="skills-section section-shell section-pad section-transition-glow" id="skills">
      <div className="section-kicker">{t.skillsKicker}</div>
      <div className="section-heading-row"><div><h2>{t.skillsTitle}</h2></div></div>
      <div className="skills-grid">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <article className="skill-card" key={skill.title}>
              <div className="skill-card-top"><Icon size={21} strokeWidth={1.4} /></div>
              <h3>{t.skillTitles[i]}</h3>
              <p>{t.skillDescriptions[i]}</p>
              <span className={'skill-status status-' + skill.status}><i></i>{t[skill.status]}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
