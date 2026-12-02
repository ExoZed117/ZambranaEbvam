import { useLanguage } from '../context/useLanguage';

// Shown once to visitors whose system asks for reduced motion, so a still page is never a mystery.
export default function MotionNotice({ onEnable, onKeep }) {
  const { t } = useLanguage();
  return <aside className="motion-notice" role="region" aria-label={t.motion.title}>
    <p><strong>{t.motion.title}</strong> {t.motion.body}</p>
    <div className="actions">
      <button className="button button-main" type="button" onClick={onEnable}>{t.motion.enable}</button>
      <button className="button" type="button" onClick={onKeep}>{t.motion.keep}</button>
    </div>
  </aside>;
}
