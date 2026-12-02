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
import { useMotion } from './useMotion';
import MotionNotice from './components/MotionNotice';

function Portfolio() {
  const { pathname } = useLocation();
  const { t, language } = useLanguage();
  const previousPath = useRef(pathname);
  const [webgl, setWebgl] = useState(false);
  const [paused, setPaused] = useState(false);
  const onAvailability = useCallback(value => setWebgl(value), []);
  const motion = useMotion();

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
    <Navbar canPause={webgl && !motion.reduced} paused={paused} onTogglePause={() => setPaused(value => !value)}
      motionPref={webgl && motion.osReduced ? { on: motion.optIn, toggle: motion.optIn ? motion.disable : motion.enable } : null} />
    <Stage routeKey={`${pathname}:${language}`} paused={paused} reduced={motion.reduced} onAvailability={onAvailability} railLabel={language === 'es' ? 'Secciones' : 'Sections'} />
    {webgl && motion.osReduced && !motion.asked && <MotionNotice onEnable={motion.enable} onKeep={motion.disable} />}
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
