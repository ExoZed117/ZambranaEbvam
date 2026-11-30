import { useEffect, useRef, useState } from 'react';
import { createScene } from './engine';

// The fixed 3D layer. It reads the page's `[data-pose]` sections and turns scroll position into
// a continuous chapter number for the engine (2.5 = halfway between sections 2 and 3).
export default function Stage({ routeKey, paused, onAvailability, railLabel }) {
  const canvas = useRef(null);
  const engine = useRef(null);
  const bar = useRef(null);
  const [chapters, setChapters] = useState([]);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    try {
      engine.current = createScene(canvas.current, { reduced });
    } catch (error) {
      console.error('WebGL scene unavailable', error);
      engine.current = null;
    }
    document.documentElement.classList.toggle('no-webgl', !engine.current);
    onAvailability(Boolean(engine.current) && !reduced);
    const onPointer = event => {
      if (event.pointerType === 'touch') return;
      engine.current?.setPointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      engine.current?.destroy();
      engine.current = null;
    };
  }, [reduced, onAvailability]);

  useEffect(() => { engine.current?.setPaused(paused); }, [paused, reduced]);

  useEffect(() => {
    const main = document.querySelector('main');
    const sections = [...main.querySelectorAll('[data-pose]')];
    engine.current?.setScript(sections.map(section => section.dataset.pose));

    const update = () => {
      const middle = window.scrollY + window.innerHeight / 2;
      const zone = window.innerHeight * 0.32;
      let at = 0;
      for (let i = 0; i < sections.length - 1; i += 1) {
        const distance = middle - (sections[i].getBoundingClientRect().bottom + window.scrollY);
        if (distance >= zone) at = i + 1;
        else {
          if (distance > -zone) at = i + (distance + zone) / (2 * zone);
          break;
        }
      }
      engine.current?.setChapter(at);
      // Text rises the first time its section arrives (or was jumped past) and then stays.
      sections.forEach(section => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.82) section.setAttribute('data-in', '');
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      setActive(Math.round(at));
    };

    const resized = new ResizeObserver(() => {
      setChapters(sections.map(section => ({ id: section.id, label: section.dataset.label })));
      update();
    });
    resized.observe(main);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      resized.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [routeKey, reduced]);

  return <>
    <canvas ref={canvas} className="scene" aria-hidden="true" />
    <div className="scrim" aria-hidden="true" />
    <span ref={bar} className="read-bar" aria-hidden="true" />
    {chapters.length > 1 && <nav className="rail" aria-label={railLabel}>
      {chapters.map((chapter, i) => <a key={chapter.id} href={`#${chapter.id}`} aria-label={chapter.label} aria-current={i === active ? 'true' : undefined} />)}
    </nav>}
  </>;
}
