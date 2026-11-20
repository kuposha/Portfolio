import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import NotFound from './pages/NotFound.jsx';
import { translations } from './i18n.js';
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
  const location = useLocation();
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    });
  }, [location.pathname]);
  return <Layout lang={lang} setLang={setLang} t={t}>
    <Routes>
      <Route path="/" element={<Home t={t} />} />
      <Route path="/projects" element={<Projects t={t} />} />
      <Route path="/projects/:id" element={<ProjectDetail t={t} />} />
      <Route path="*" element={<NotFound t={t} />} />
    </Routes>
  </Layout>;
}
