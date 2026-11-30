import { useLanguage } from '../context/useLanguage';
import Chapter, { Title } from '../components/Chapter';
import CvButtons from '../components/CvButtons';
import Contact from '../components/Contact';

export default function About() {
  const { t } = useLanguage();
  return <>
    <Chapter id="perfil" pose="scatter" label={t.about.title} className="wide">
      <div className="about-head">
        <img className="portrait" src="/media/ebvam-520.webp" srcSet="/media/ebvam-520.webp 520w, /media/ebvam-900.webp 831w" sizes="150px" width="520" height="820" alt={t.about.photoAlt} />
        <Title as="h1" className="page-title" lines={[t.about.title]} />
      </div>
      <p className="lead">{t.about.bio}</p>
      <dl className="languages" aria-label={t.about.languagesTitle}>{t.about.languages.map(([name, level]) => <div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}</dl>
      <div className="actions"><CvButtons /></div>
    </Chapter>

    <Chapter id="areas" pose="focus0" label={t.about.areasTitle}>
      <Title lines={[t.about.areasTitle]} />
      <ul className="points">{Object.values(t.about.services).map(service => <li key={service.title}><h3>{service.title}</h3><p>{service.desc}</p></li>)}</ul>
    </Chapter>

    <Chapter id="trayectoria" pose="scatter" label={t.about.timelineTitle}>
      <Title lines={[t.about.timelineTitle]} />
      <ol className="timeline">{Object.entries(t.about.timeline).map(([key, item]) => <li key={key}>
        <p className="timeline-date">{item.date}</p>
        <h3>{item.title}</h3>
        <p className="timeline-place">{item.place}</p>
        <p>{item.desc}</p>
      </li>)}</ol>
    </Chapter>

    <Contact />
  </>;
}
