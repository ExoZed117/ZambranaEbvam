import { useLanguage } from '../context/useLanguage';
import Chapter, { Title } from './Chapter';
import ContactLinks from './ContactLinks';

// Closing chapter of every page: the crystal reassembles above the contact actions.
export default function Contact() {
  const { t } = useLanguage();
  return <Chapter id="contacto" pose="end" label={t.home.contactTitle} className="contact">
    <Title lines={[t.home.contactTitle]} />
    <p className="lead">{t.home.contactText}</p>
    <div className="actions"><ContactLinks /></div>
    <footer className="foot">© {new Date().getFullYear()} Ebvam Brandon Zambrana Via. {t.footer.rights}</footer>
  </Chapter>;
}
