import { Code2, Braces, FileCode, Figma, GitBranch, Layers3, MonitorSmartphone, Database, Server } from 'lucide-react';

const skills = [
  { icon: Code2, id: "html-css", status: 'active' },
  { icon: Braces, id: "javascript", status: 'basics' },
  { icon: FileCode, id: "typescript", status: 'learning' },
  { icon: Layers3, id: "react", status: 'active' },
  { icon: MonitorSmartphone, id: "adaptive-layout", status: 'active' },
  { icon: GitBranch, id: "git-github", status: 'active' },
  { icon: Figma, id: "pixso-figma", status: 'active' },
  { icon: Database, id: "sql-databases", status: 'learning' },
  { icon: Server, id: "node-js", status: 'active' }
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
            <article className="skill-card" key={skill.id}>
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
