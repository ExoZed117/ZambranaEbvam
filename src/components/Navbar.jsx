import { useState, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiPause, FiPlay } from 'react-icons/fi';
import ContactMenu from './ContactMenu';
import { useLanguage } from '../context/useLanguage';

export default function Navbar({ canPause, paused, onTogglePause }) {
  const { t, language, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const close = () => setOpen(false);
  const es = language === 'es';
  const pauseLabel = paused ? (es ? 'Reanudar movimiento' : 'Resume motion') : (es ? 'Pausar movimiento' : 'Pause motion');

  return <header className="site-header" onKeyDown={event => { if (event.key === 'Escape' && open) { close(); menuButton.current?.focus(); } }}>
    <Link className="wordmark" to="/" onClick={close} aria-label={`${t.navbar.brand}, ${t.navbar.home}`}>ebvam<span aria-hidden="true">.</span></Link>
    <nav id="primary-navigation" className={`primary-navigation ${open ? 'is-open' : ''}`} aria-label={es ? 'Principal' : 'Main'}>
      {[['/', t.navbar.home], ['/proyectos', t.navbar.projects], ['/skills', t.navbar.skills], ['/sobre-mi', t.home.btnAbout]].map(([path, label]) => <NavLink key={path} to={path} end onClick={close}>{label}</NavLink>)}
    </nav>
    <div className="nav-tools">
      <ContactMenu onOpen={close} />
      <button className="language-button" type="button" onClick={toggleLanguage} aria-label={es ? 'Switch to English' : 'Cambiar a español'}><span className={es ? 'selected' : ''}>ES</span><span aria-hidden="true">/</span><span className={es ? '' : 'selected'}>EN</span></button>
      {canPause && <button className="icon-button" type="button" onClick={onTogglePause} aria-label={pauseLabel} title={pauseLabel}>{paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button>}
      <button ref={menuButton} className="icon-button menu-button" type="button" aria-controls="primary-navigation" aria-expanded={open} aria-label={es ? 'Menú de navegación' : 'Navigation menu'} onClick={() => setOpen(value => !value)}>{open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}</button>
    </div>
  </header>;
}
