import { useEffect, useRef, useState } from 'react';
import { FiMessageCircle } from 'react-icons/fi';
import { useLanguage } from '../context/useLanguage';
import ContactLinks from './ContactLinks';

// Header contact panel. Built by hand rather than with the `popover` attribute so it also
// works on older phones (iOS 16 and earlier would show a native popover permanently open).
export default function ContactMenu({ onOpen }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = event => { if (!root.current.contains(event.target)) setOpen(false); };
    const onKey = event => {
      if (event.key !== 'Escape' && event.key !== 'Esc') return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return <div ref={root} className="contact-slot" onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={button} className="talk-button" type="button" aria-expanded={open} aria-controls="contact-menu" onClick={() => { setOpen(value => !value); onOpen?.(); }}>
      <FiMessageCircle aria-hidden="true" /><span>{t.home.btnTalk}</span>
    </button>
    <div id="contact-menu" className={open ? 'is-open' : ''}>
      <p>{t.home.contactText}</p>
      <ContactLinks onPick={() => setOpen(false)} />
    </div>
  </div>;
}
