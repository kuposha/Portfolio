import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import NotFound from './pages/NotFound.jsx';
import { translations } from './data/translations.js';
import { getProjects } from './data/projects.js';

export default function App() {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('kupowwa-lang');
      return translations[saved] ? saved : 'RU';
    } catch {
      return 'RU';
    }
  });
  const setLang = code => {
    if (!translations[code]) return;
    setLangState(code);
    try {
      localStorage.setItem('kupowwa-lang', code);
    } catch {}
  };
  const t = translations[lang];
  const projects = getProjects(lang);
  const location = useLocation();
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
  }, [lang, t]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(location.hash.slice(1));
      const target = section?.querySelector('.section-kicker') || section;
      const header = document.querySelector('.site-header');
      const offset = (header?.offsetHeight || 0) + 18;
      const top = target ? target.getBoundingClientRect().top + window.scrollY - offset : 0;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key]);
  return (
    <Layout lang={lang} setLang={setLang} t={t}>
      <Routes>
        <Route path="/" element={<Home t={t} projects={projects} />} />
        <Route path="/projects" element={<Projects t={t} projects={projects} />} />
        <Route path="/projects/:id" element={<ProjectDetail t={t} projects={projects} />} />
        <Route path="*" element={<NotFound t={t} />} />
      </Routes>
    </Layout>
  );
}
