import { useRef } from 'react';
import { FiCode, FiServer, FiSmartphone, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { useLanguage } from '../context/useLanguage';
import { useReveal } from '../hooks/useReveal';
import { useScrub } from '../hooks/useScrollFx';
import './About.css';

const serviceIcons = [FiCode, FiServer, FiSmartphone];
const CV = { es: '/cv/Ebvam_Zambrana_CV_ES.pdf', en: '/cv/Ebvam_Zambrana_CV_EN.pdf' };

export default function About() {
  const { t, language } = useLanguage();
  const other = language === 'es' ? 'en' : 'es';
  const portrait = useRef(null);
  const career = useRef(null);
  useReveal();

  // The name slides behind and in front of the cut-out as the portrait crosses the screen.
  useScrub(portrait, (progress, stage) => {
    const shift = progress - 0.35;
    stage.querySelector('.portrait-word-back').style.translate = `${-shift * 22}% 0`;
    stage.querySelector('.portrait-word-front').style.translate = `${shift * 18}% 0`;
    stage.querySelector('img').style.translate = `0 ${shift * 36}px`;
  });

  // Timeline: the line draws itself and each entry lights when the line reaches it.
  useScrub(career, (progress, list) => {
    list.style.setProperty('--drawn', String(progress));
    const reach = progress * list.offsetHeight;
    [...list.children].forEach(item => item.classList.toggle('is-ahead', item.offsetTop > reach));
  }, ['start 0.75', 'end 0.6']);

  return <div className="about-page page-container">
    <header className="page-heading"><h1>{t.about.title}</h1><p>Ebvam Brandon Zambrana Via</p></header>

    <section className="about-intro">
      <div ref={portrait} className="portrait-stage">
        <span className="portrait-word portrait-word-back" aria-hidden="true">EBVAM</span>
        <img src="/media/ebvam-900.webp" srcSet="/media/ebvam-520.webp 520w, /media/ebvam-900.webp 831w" sizes="(max-width: 900px) 90vw, 40vw" width="831" height="1310" alt={t.about.photoAlt} />
        <span className="portrait-word portrait-word-front" aria-hidden="true">ZAMBRANA</span>
      </div>
      <div className="about-summary">
        <p className="about-bio">{t.about.bio}</p>
        <div className="about-languages">
          <h2>{t.about.languagesTitle}</h2>
          <dl>{t.about.languages.map(([name, level]) => <div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}</dl>
        </div>
        <div className="cv-actions">
          <a className="button button-primary" href={CV[language]} download>{t.about.downloadCV}<FiDownload aria-hidden="true" /></a>
          <a className="button button-secondary" href={CV[other]} download hrefLang={other}>{t.about.cvOther}<FiDownload aria-hidden="true" /></a>
        </div>
        <div className="about-links">
          <a className="text-link" href="https://www.linkedin.com/in/zambrana-via-ebvam/" target="_blank" rel="noopener noreferrer">LinkedIn<FiArrowUpRight aria-hidden="true" /></a>
          <a className="text-link" href="https://github.com/ExoZed117" target="_blank" rel="noopener noreferrer">GitHub<FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>

    <section className="specialties">
      <h2 data-reveal="mask"><span>{t.about.areasTitle}</span></h2>
      <div className="services">{Object.values(t.about.services).map((service, index) => {
        const Icon = serviceIcons[index];
        return <article key={service.title} data-reveal="" data-spot="" style={{ '--i': index }}><Icon aria-hidden="true" /><h3>{service.title}</h3><p>{service.desc}</p></article>;
      })}</div>
    </section>

    <section className="career">
      <h2 data-reveal="mask"><span>{t.about.timelineTitle}</span></h2>
      <ol ref={career}>{Object.entries(t.about.timeline).map(([key, item]) => <li key={key}><span className="career-date">{item.date}</span><div><h3>{item.title}</h3><p className="career-place">{item.place}</p><p>{item.desc}</p></div></li>)}</ol>
    </section>
  </div>;
}
