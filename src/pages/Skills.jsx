import { FaHtml5, FaCss3Alt, FaJs, FaPython, FaPhp, FaReact, FaNodeJs, FaLaravel, FaFigma, FaTrello, FaGithub, FaTerminal, FaDatabase, FaServer } from 'react-icons/fa';
import {
  SiTypescript, SiKotlin, SiFlutter, SiAndroidstudio, SiVite, SiCodeigniter, SiDotnet, SiMiro, SiNotion, SiCanva, SiMysql,
  SiPhpmyadmin, SiOracle, SiMongodb, SiSupabase, SiExpress, SiPostgresql, SiDocker, SiVercel, SiGit,
} from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { useLanguage } from '../context/useLanguage';
import Chapter, { Title } from '../components/Chapter';
import Contact from '../components/Contact';

const GROUPS = {
  languages: [['C#', TbBrandCSharp], ['JavaScript', FaJs], ['TypeScript', SiTypescript], ['Python', FaPython], ['HTML', FaHtml5], ['CSS', FaCss3Alt], ['PHP', FaPhp], ['Kotlin', SiKotlin]],
  frameworks: [['React + Vite', SiVite], ['React Native', FaReact], ['Node.js', FaNodeJs], ['Express', SiExpress], ['ASP.NET Core', SiDotnet], ['Laravel', FaLaravel], ['CodeIgniter 4', SiCodeigniter], ['Flutter', SiFlutter], ['Android Studio', SiAndroidstudio]],
  databases: [['PostgreSQL', SiPostgresql], ['MySQL', SiMysql], ['SQL Server', FaDatabase], ['MongoDB', SiMongodb], ['Supabase', SiSupabase], ['phpMyAdmin', SiPhpmyadmin], ['SQL Plus', FaTerminal], ['Oracle DB', SiOracle]],
  tools: [['Git', SiGit], ['GitHub Desktop', FaGithub], ['Docker', SiDocker], ['Vercel', SiVercel], ['VPS', FaServer], ['Figma', FaFigma], ['Canva', SiCanva], ['Trello', FaTrello], ['Notion', SiNotion], ['Miro', SiMiro]],
};

export default function Skills() {
  const { t, language } = useLanguage();
  return <>
    <Chapter id="portada" pose="cluster" label={t.navbar.skills} className="wide">
      <Title as="h1" className="page-title" lines={[t.skills.title]} />
      <p className="lead">{t.skills.subtitle}</p>
      <p className="kind">{language === 'es' ? 'De la interfaz a la lógica. Las herramientas detrás de mi trabajo.' : 'From interface to logic. The tools behind my work.'}</p>
    </Chapter>
    {Object.entries(GROUPS).map(([key, skills], i) => <Chapter key={key} id={key} pose={`focus${i + 1}`} label={t.skills.categories[key]}>
      <Title lines={[t.skills.categories[key]]} />
      <ul className="skills">{skills.map(([name, icon], n) => {
        const Icon = icon;
        return <li key={name} style={{ '--i': n }}><Icon aria-hidden="true" />{name}</li>;
      })}</ul>
    </Chapter>)}
    <Contact />
  </>;
}
