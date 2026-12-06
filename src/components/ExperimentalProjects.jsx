import { ArrowUpRight, Github } from 'lucide-react';

export default function ExperimentalProjects({ t }) {
  const tags = ['React', 'Supabase', t.aiTag];

  return (
    <section className="experimental-projects" aria-labelledby="experimental-title">
      <h2 id="experimental-title">{t.experimentsTitle}</h2>
      <p className="experiments-intro">{t.experimentsIntro}</p>
      <article className="experiment-card">
        <div className="experiment-image">
          <img src="/images/speakbase-screenshot.png" alt={t.speakbaseAlt} loading="lazy" />
        </div>
        <div className="experiment-info">
          <div className="experiment-heading">
            <h3>SpeakBase</h3>
            <span className="experiment-status">{t.inDevelopment}</span>
          </div>
          <p>{t.speakbaseDescription}</p>
          <p className="experiment-role">{t.speakbaseRole}</p>
          <div className="tag-row">
            {tags.map(tag => <span key={tag}>{tag}</span>)}
          </div>
          <a className="experiment-link" href="https://github.com/kuposha/speakbase-toefl" target="_blank" rel="noopener noreferrer">
            <Github size={17} />{t.sourceCode}<ArrowUpRight size={15} />
          </a>
        </div>
      </article>
    </section>
  );
}
