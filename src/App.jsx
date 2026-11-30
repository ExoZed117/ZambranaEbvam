import { useCallback, useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Chapter, { Title } from './components/Chapter';
import Stage from './scene/Stage';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Skills from './pages/Skills';
import { LanguageProvider } from './context/LanguageContext';
import { useLanguage } from './context/useLanguage';

function Portfolio() {
  const { pathname } = useLocation();
  const { t, language } = useLanguage();
  const previousPath = useRef(pathname);
  const [canPause, setCanPause] = useState(false);
  const [paused, setPaused] = useState(false);
  const onAvailability = useCallback(value => setCanPause(value), []);

  useEffect(() => {
    const names = { '/': t.navbar.home, '/proyectos': t.navbar.projects, '/skills': t.navbar.skills, '/sobre-mi': t.home.btnAbout };
    document.documentElement.lang = language;
    document.title = `${names[pathname] || '404'} — Ebvam Zambrana`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.home.lead);
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.querySelector('main')?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, language, t]);

  return <>
    <a className="skip-link" href="#main-content">{language === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
    <Navbar canPause={canPause} paused={paused} onTogglePause={() => setPaused(value => !value)} />
    <Stage routeKey={`${pathname}:${language}`} paused={paused} onAvailability={onAvailability} railLabel={language === 'es' ? 'Secciones' : 'Sections'} />
    <main id="main-content" tabIndex={-1}>
      <div key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/sobre-mi" element={<About />} />
          <Route path="*" element={<Chapter id="no-encontrado" pose="cluster" label="404"><Title as="h1" lines={['404']} /><div className="actions"><Link className="button button-main" to="/">{t.navbar.home}</Link></div></Chapter>} />
        </Routes>
      </div>
    </main>
  </>;
}

export default function App() {
  return <LanguageProvider><Portfolio /></LanguageProvider>;
}
