import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../context/useLanguage';
import Chapter, { Title } from '../components/Chapter';
import ProjectChapter from '../components/ProjectChapter';
import Contact from '../components/Contact';
import { PROJECTS } from '../data/projects';

const FEATURED = ['shield', 'nursing', 'kaypikani', 'prediletta'].map(key => PROJECTS.find(project => project.key === key));

export default function Home() {
  const { t, language } = useLanguage();
  return <>
    <Chapter id="inicio" pose="cluster" label={t.navbar.home} className="hero">
      <Title as="h1" lines={['Ebvam', 'Zambrana']} />
      <p className="lead">{t.home.lead}</p>
      <div className="actions">
        <Link className="button button-main" to="/proyectos">{t.home.btnPortfolio}</Link>
        <a className="button" href="https://wa.me/59178304012" target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" />{t.home.btnTalk}</a>
        <a className="button" href={`/cv/Ebvam_Zambrana_CV_${language.toUpperCase()}.pdf`} download>{t.home.cvLink}</a>
      </div>
    </Chapter>

    {FEATURED.map((project, i) => <ProjectChapter key={project.key} project={project} pose={`focus${i + 1}`} />)}

    <Chapter id="mas" pose="scatter" label={t.home.btnAbout}>
      <Title lines={[t.home.profileTitle]} />
      <p className="lead">{t.about.bio}</p>
      <div className="actions">
        <Link className="button button-main" to="/sobre-mi">{t.home.btnAbout}</Link>
        <Link className="button" to="/skills">{t.home.allSkills}</Link>
        <Link className="button" to="/proyectos">{t.home.allProjects}</Link>
      </div>
    </Chapter>

    <Contact />
  </>;
}
