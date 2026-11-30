import { useLanguage } from '../context/useLanguage';
import { LINK_LABELS_EN } from '../data/projects';
import Chapter, { Title } from './Chapter';

export default function ProjectChapter({ project }) {
  const { t, language } = useLanguage();
  const copy = t.projects.list[project.key];
  const stack = (language === 'en' ? project.stack.replaceAll('Base de Datos', 'Database') : project.stack).split(' / ');

  return <Chapter id={project.key} pose={`project:${project.key}`} label={copy.title}>
    <Title lines={[copy.title]} />
    <p className="kind">{copy.type}</p>
    {copy.points
      ? <ul className="points">{copy.points.map(point => <li key={point}>{point}</li>)}</ul>
      : <p className="lead">{copy.desc}</p>}
    <ul className="chips">{stack.map(item => <li key={item}>{item}</li>)}</ul>
    {project.links.length > 0 && <div className="actions">{project.links.map(link => <a className="button" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{language === 'en' ? LINK_LABELS_EN[link.label] || link.label : link.label}</a>)}</div>}
  </Chapter>;
}
