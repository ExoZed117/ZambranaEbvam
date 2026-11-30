import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { scroll } from 'motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/useLanguage';
import { PROJECTS } from '../data/projects';
import ProjectArt from './ProjectArt';

const FEATURED = ['shield', 'nursing', 'prediletta'].map(key => PROJECTS.find(project => project.key === key));

// Scroll scene: cards pin one over another; each covered card sinks back and dims.
export default function ProjectStack() {
  const { t } = useLanguage();
  const list = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = [...list.current.children];
    const stops = items.slice(0, -1).map((item, i) => {
      const card = item.firstElementChild;
      return scroll(progress => {
        // Only sink while the cards are actually pinned (see the media query in Scenes.css).
        const pinned = getComputedStyle(item).position === 'sticky';
        const p = pinned ? progress : 0;
        card.style.scale = String(1 - p * 0.07);
        card.style.setProperty('--dim', String(p * 0.7));
      }, { target: items[i + 1], offset: ['start end', 'start 0.2'] });
    });
    return () => stops.forEach(stop => stop());
  }, []);

  return <ol ref={list} className="project-stack-scene">{FEATURED.map((project, i) => {
    const copy = t.projects.list[project.key];
    return <li key={project.key} style={{ '--n': i }}>
      <Link to="/proyectos" className="stack-card" data-spot="">
        <ProjectArt index={project.art} title={copy.title} />
        <div className="stack-copy">
          <p className="project-type">{copy.type}</p>
          <h3>{copy.title}</h3>
          <p>{copy.desc}</p>
          <p className="stack-tech">{project.stack}</p>
          <span className="text-link">{t.home.allProjects}<FiArrowUpRight aria-hidden="true" /></span>
        </div>
      </Link>
    </li>;
  })}</ol>;
}
