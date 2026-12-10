import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import ProjectsPreview from '../components/ProjectsPreview.jsx';
import Contacts from '../components/Contacts.jsx';

export default function Home({ t, projects }) {
  return (
    <>
      <Hero t={t} />
      <About t={t} />
      <Skills t={t} />
      <ProjectsPreview t={t} projects={projects.filter(project => !project.stacks.includes('UI/UX'))} />
      <Contacts t={t} />
    </>
  );
}
