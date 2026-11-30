import { useLanguage } from '../context/useLanguage';

export default function CvButtons() {
  const { t, language } = useLanguage();
  const other = language === 'es' ? 'en' : 'es';
  const file = code => `/cv/Ebvam_Zambrana_CV_${code.toUpperCase()}.pdf`;
  return <>
    <a className="button button-main" href={file(language)} download>{t.about.downloadCV}</a>
    <a className="button" href={file(other)} download hrefLang={other}>{t.about.cvOther}</a>
  </>;
}
