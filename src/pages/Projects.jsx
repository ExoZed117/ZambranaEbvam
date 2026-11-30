import './Projects.css';
import { FaGithub, FaDatabase, FaExternalLinkAlt } from 'react-icons/fa';
import { useLanguage } from '../context/useLanguage';
import ProjectArt from '../components/ProjectArt';
import { useReveal } from '../hooks/useReveal';
import { useParallax } from '../hooks/useScrollFx';
import { PROJECTS, LINK_LABELS_EN } from '../data/projects';

const linkIcon = label => {
  if (label === 'Visitar Web' || label === 'Ver demo') return <FaExternalLinkAlt aria-hidden="true" />;
  if (label === 'Backend API') return <FaDatabase aria-hidden="true" />;
  return <FaGithub aria-hidden="true" />;
};

export default function Projects() {
  const { t, language } = useLanguage();
  useReveal();
  useParallax('.project-gallery .cover-content', 44);

  return <div className="projects-page page-container">
    <header className="page-heading"><h1>{t.projects.title}</h1><p>{t.projects.subtitle}</p></header>
    <div className="project-gallery">{PROJECTS.map((project, index) => {
      const copy = t.projects.list[project.key];
      return <article className={`project-entry ${index === 0 ? 'featured-project' : ''}`} key={project.key} data-reveal="wipe" style={{ '--i': index % 3 }}>
        <div className="cover-frame" data-spot=""><ProjectArt index={project.art} title={copy.title} /></div>
        <div className="project-details"><p className="project-type">{copy.type}</p><h2>{copy.title}</h2><p>{copy.desc}</p>
          <p className="project-stack">{language === 'en' ? project.stack.replaceAll('Base de Datos', 'Database') : project.stack}</p>
          <div className="project-links">{project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{linkIcon(link.label)}<span>{language === 'en' ? LINK_LABELS_EN[link.label] || link.label : link.label}</span><FaExternalLinkAlt aria-hidden="true" /></a>)}</div>
        </div>
      </article>;
    })}</div>
  </div>;
}
