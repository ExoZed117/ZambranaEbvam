import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { useLanguage } from '../context/useLanguage';

// Single source for the ways to get in touch (header menu and closing chapter).
export default function ContactLinks({ onPick }) {
  const { t } = useLanguage();
  const links = [
    { label: t.home.whatsapp, url: 'https://wa.me/59178304012', icon: FaWhatsapp, main: true },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/zambrana-via-ebvam/', icon: FaLinkedin },
    { label: 'GitHub', url: 'https://github.com/ExoZed117', icon: FaGithub },
  ];
  return links.map(({ label, url, icon, main }) => {
    const Icon = icon;
    return <a key={url} className={`button ${main ? 'button-main' : ''}`} href={url} target="_blank" rel="noopener noreferrer" onClick={onPick}><Icon aria-hidden="true" />{label}</a>;
  });
}
