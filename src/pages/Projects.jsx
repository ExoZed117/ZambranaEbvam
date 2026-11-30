import { useLanguage } from '../context/useLanguage';
import Chapter, { Title } from '../components/Chapter';
import ProjectChapter from '../components/ProjectChapter';
import Contact from '../components/Contact';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  const { t } = useLanguage();
  return <>
    <Chapter id="portada" pose="cluster" label={t.navbar.projects}>
      <Title as="h1" className="page-title" lines={[t.projects.title]} />
      <p className="lead">{t.projects.subtitle}</p>
      <ol className="index">{PROJECTS.map(project => <li key={project.key}><a href={`#${project.key}`}>{t.projects.list[project.key].title}</a></li>)}</ol>
    </Chapter>
    {/* Four shards take turns standing forward. */}
    {PROJECTS.map((project, i) => <ProjectChapter key={project.key} project={project} pose={`focus${(i % 4) + 1}`} />)}
    <Contact />
  </>;
}
